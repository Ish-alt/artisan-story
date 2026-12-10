import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Printer,
  QrCode,
  ExternalLink,
  Package,
  Plus,
  CheckCircle2,
} from "lucide-react";
import PortalLayout from "./PortalLayout";
import PrintTagModal from "../components/PrintTagModal";
import { useLanguage } from "../i18n/LanguageContext";
import { formatLocalizedDate } from "../i18n/translations";
import {
  getCurrentPortalArtisan,
  getProductById,
  getItemsByProduct,
  submitArtisanRequest,
} from "../data/artisanStore";

function PortalProductDetail() {
  const { productId } = useParams();
  const { lang, t, cat, statusLabel, field } = useLanguage();
  const ppd = t.portalProductDetail;
  const c = t.common;

  const artisan = getCurrentPortalArtisan();
  const product = getProductById(productId);

  const [activeTags, setActiveTags] = useState([]);
  const [extraQty, setExtraQty] = useState(1);
  const [submittedQty, setSubmittedQty] = useState(null);

  if (!product || !artisan || product.artisanId !== artisan.id) {
    return (
      <PortalLayout breadcrumb={ppd.notFoundTitle}>
        <div className="content-card empty-state-card">
          <h3>{ppd.notFoundTitle}</h3>
          <p>{ppd.notFoundSub}</p>
          <Link to="/portal/products" className="primary-button">
            {ppd.backToTable}
          </Link>
        </div>
      </PortalLayout>
    );
  }

  const productItems = getItemsByProduct(product.id);
  const productName = field(product, "name");

  const handleRequestMoreTags = (event) => {
    event.preventDefault();
    submitArtisanRequest({
      type: "Additional Item Tags",
      artisanId: artisan.id,
      productId: product.id,
      quantity: extraQty,
      title: `Request ${extraQty} additional QR tag${
        extraQty === 1 ? "" : "s"
      } for ${product.id}`,
      titleAm: `ለ ${product.id} ተጨማሪ ${extraQty} የQR መለያ(ዎች) ጥያቄ`,
      details: `${artisan.fullName} requested ${extraQty} new physical item tag(s) for ${product.name}.`,
      detailsAm: `${artisan.fullNameAm || artisan.fullName} ለ ${
        product.nameAm || product.name
      } ${extraQty} ተጨማሪ የእቃ መለያ(ዎች) ጠይቀዋል።`,
      translations: {
        ti: {
          title: `ን ${product.id} ተወሳኺ ${extraQty} መለለዪ QR ሕቶ`,
          details: `${artisan.translations?.ti?.fullName || artisan.fullName} ን ${
            product.translations?.ti?.name || product.name
          } ${extraQty} ተወሳኺ መለለዪ ኣቕሓ ሓቲቶም።`,
        },
        om: {
          title: `Gaaffii mallattoo QR dabalataa ${extraQty} ${product.id} tiif`,
          details: `${artisan.fullName} oomisha ${
            product.translations?.om?.name || product.name
          } tiif mallattoo dabalataa ${extraQty} gaafatan.`,
        },
        aa: {
          title: `${product.id} fanah ${extraQty} ossotinah QR astah essero`,
          details: `${artisan.fullName} ${
            product.translations?.aa?.name || product.name
          } fanah ${extraQty} ossotinah asta essere.`,
        },
        so: {
          title: `Codsi ${extraQty} calaamadood oo QR dheeraad ah ee ${product.id}`,
          details: `${artisan.fullName} wuxuu codsaday ${extraQty} calaamadood oo cusub ee ${
            product.translations?.so?.name || product.name
          }.`,
        },
        sw: {
          title: `Ombi la lebo ${extraQty} za ziada za QR kwa ${product.id}`,
          details: `${artisan.fullName} ameomba lebo ${extraQty} mpya za vipande kwa ${
            product.translations?.sw?.name || product.name
          }.`,
        },
        wal: {
          title: `${product.id}ssi gujjida ${extraQty} QR mallaatuwaa oychchaa`,
          details: `${artisan.fullName} ${
            product.translations?.wal?.name || product.name
          }ssi ${extraQty} gujjida miishshaa mallaatuwaa oychchiis.`,
        },
      },
    });
    setSubmittedQty(extraQty);
  };

  return (
    <PortalLayout breadcrumb={product.id}>
      <div className="no-print">
        <Link to="/portal/products" className="back-link">
          <ArrowLeft size={15} /> {ppd.backToTable}
        </Link>

        {submittedQty !== null && (
          <div className="form-alert success" style={{ marginBottom: 16 }}>
            <CheckCircle2 size={16} />
            <span>
              {ppd.submittedReqPrefix} {submittedQty} {ppd.submittedReqSuffix}
            </span>
          </div>
        )}

        <section className="content-card">
          <div className="product-group-header">
            <div className="product-group-info" style={{ maxWidth: 760 }}>
              {product.photos?.[0] ? (
                <img
                  src={product.photos[0]}
                  alt={productName}
                  className="product-group-thumb"
                  style={{ width: 108, height: 108 }}
                />
              ) : (
                <div
                  className="product-thumbnail"
                  style={{ width: 96, height: 96 }}
                >
                  <Package size={28} />
                </div>
              )}

              <div>
                <div className="pill-row">
                  <span className="id-pill">{product.id}</span>
                  <span className="cat-pill">{cat(product.category)}</span>
                  <span className="status registered">
                    {productItems.length}{" "}
                    {productItems.length === 1 ? c.piece : c.pieces}{" "}
                    {ppd.madeSuffix}
                  </span>
                </div>

                <h1 className="product-detail-title">{productName}</h1>
                <p style={{ marginTop: 6 }}>{field(product, "description")}</p>
              </div>
            </div>

            {productItems.length > 0 && (
              <button
                type="button"
                className="primary-button"
                onClick={() =>
                  setActiveTags(
                    productItems.map((item) => ({ item, product, artisan }))
                  )
                }
              >
                <Printer size={16} />
                <span>
                  {c.printAll} ({productItems.length})
                </span>
              </button>
            )}
          </div>

          <div className="product-meta-grid">
            {(product.craftSpecialization || product.craftSpecializationAm) && (
              <div>
                <span>{ppd.craftSpecialization}</span>
                <p>{field(product, "craftSpecialization")}</p>
              </div>
            )}
            <div>
              <span>{ppd.materials}</span>
              <p>{field(product, "materials")}</p>
            </div>
            <div>
              <span>{ppd.techniques}</span>
              <p>{field(product, "techniques")}</p>
            </div>
            <div>
              <span>{ppd.cultural}</span>
              <p>{field(product, "culturalBackground")}</p>
            </div>
            {(product.personalStory ||
              product.personalStoryAm ||
              artisan?.personalStory ||
              artisan?.personalStoryAm) && (
              <div>
                <span>{ppd.personalStory}</span>
                <p>
                  {field(product, "personalStory") ||
                    field(artisan, "personalStory")}
                </p>
              </div>
            )}
          </div>
        </section>

        <section className="content-card" style={{ marginTop: 20 }}>
          <div className="card-heading">
            <div>
              <h3>
                {ppd.itemsHeading} ({productItems.length} {ppd.madeSuffix})
              </h3>
              <p>{ppd.itemsSub}</p>
            </div>

            <form
              className="inline-tag-request"
              onSubmit={handleRequestMoreTags}
            >
              <input
                type="number"
                min={1}
                max={30}
                value={extraQty}
                onChange={(e) =>
                  setExtraQty(Math.max(1, Number(e.target.value) || 1))
                }
              />
              <button type="submit" className="secondary-button small-btn">
                <Plus size={14} />
                <span>{ppd.requestMore}</span>
              </button>
            </form>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>{ppd.colItemId}</th>
                  <th>{ppd.colProductId}</th>
                  <th>{ppd.colCreated}</th>
                  <th>{ppd.colStatus}</th>
                  <th>{ppd.colActions}</th>
                </tr>
              </thead>
              <tbody>
                {productItems.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <span className="id-pill item-pill">{item.id}</span>
                    </td>
                    <td>{product.id}</td>
                    <td>
                      {formatLocalizedDate(item.registrationDate, lang)}
                    </td>
                    <td>
                      <span className="status registered">
                        {statusLabel(item.status)}
                      </span>
                    </td>
                    <td>
                      <div className="table-actions">
                        <button
                          type="button"
                          className="primary-button small-btn"
                          onClick={() =>
                            setActiveTags([{ item, product, artisan }])
                          }
                        >
                          <QrCode size={13} />
                          <span>{c.printReadyTag}</span>
                        </button>
                        <Link
                          to={`/story/${item.id}`}
                          className="secondary-button small-btn"
                        >
                          <ExternalLink size={13} />
                          <span>{c.customerStory}</span>
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {activeTags.length > 0 && (
        <PrintTagModal
          tags={activeTags}
          onClose={() => setActiveTags([])}
        />
      )}
    </PortalLayout>
  );
}

export default PortalProductDetail;
