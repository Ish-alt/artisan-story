import { Link, useNavigate } from "react-router-dom";
import { PlusSquare, Package, ArrowRight } from "lucide-react";
import PortalLayout from "./PortalLayout";
import { useLanguage } from "../i18n/LanguageContext";
import { formatLocalizedDate } from "../i18n/translations";
import {
  getCurrentPortalArtisan,
  getProductsByArtisan,
  getItemsByProduct,
} from "../data/artisanStore";

function PortalProducts() {
  const navigate = useNavigate();
  const { lang, t, cat, field } = useLanguage();
  const pp = t.portalProducts;
  const c = t.common;

  const artisan = getCurrentPortalArtisan();
  const products = artisan ? getProductsByArtisan(artisan.id) : [];

  return (
    <PortalLayout breadcrumb={t.portalLayout.products}>
      <section className="welcome-section">
        <div>
          <p className="eyebrow">{pp.eyebrow}</p>
          <h1>{pp.title}</h1>
          <p className="welcome-description">{pp.subtitle}</p>
        </div>

        <Link to="/portal/create" className="primary-button">
          <PlusSquare size={17} />
          <span>{pp.createProduct}</span>
        </Link>
      </section>

      <div className="content-card">
        {products.length === 0 ? (
          <div className="empty-state-card">
            <Package size={32} color="var(--color-ocean-muted)" />
            <h3>{pp.emptyTitle}</h3>
            <p>{pp.emptySub}</p>
            <Link to="/portal/create" className="primary-button">
              {pp.emptyCta}
            </Link>
          </div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>{pp.colId}</th>
                  <th>{pp.colName}</th>
                  <th>{pp.colCategory}</th>
                  <th>{pp.colMade}</th>
                  <th>{pp.colCreated}</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => {
                  const productItems = getItemsByProduct(product.id);
                  const prodName = field(product, "name");
                  return (
                    <tr
                      key={product.id}
                      className="clickable-row"
                      onClick={() =>
                        navigate(`/portal/products/${product.id}`)
                      }
                    >
                      <td>
                        <span className="id-pill">{product.id}</span>
                      </td>

                      <td>
                        <div className="product-cell">
                          <div className="product-thumbnail">
                            {product.photos?.[0] ? (
                              <img src={product.photos[0]} alt={prodName} />
                            ) : (
                              <Package size={16} />
                            )}
                          </div>
                          <div>
                            <strong>{prodName}</strong>
                            <span className="truncate-cell">
                              {field(product, "description")}
                            </span>
                          </div>
                        </div>
                      </td>

                      <td>{cat(product.category)}</td>

                      <td>
                        <span className="status registered">
                          {productItems.length}{" "}
                          {productItems.length === 1 ? c.piece : c.pieces}
                        </span>
                      </td>

                      <td>
                        {formatLocalizedDate(product.createdAt, lang)}
                      </td>

                      <td>
                        <span className="text-button">
                          <span>{pp.viewPrint}</span>
                          <ArrowRight size={14} />
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </PortalLayout>
  );
}

export default PortalProducts;
