import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  Phone,
  Edit3,
  Printer,
  Package,
  QrCode,
  User,
  ExternalLink,
  PackagePlus,
} from "lucide-react";
import AdminLayout from "./AdminLayout";
import ArtisanRegistrationForm from "../components/ArtisanRegistrationForm";
import ProductRegistrationForm from "../components/ProductRegistrationForm";
import PrintTagModal from "../components/PrintTagModal";
import { useLanguage } from "../i18n/LanguageContext";
import { formatLocalizedDate } from "../i18n/translations";
import {
  getArtisans,
  getArtisanById,
  getProductsByArtisan,
  getItemsByProduct,
  updateArtisan,
  createProduct,
} from "../data/artisanStore";

function ArtisanDetail() {
  const { artisanId } = useParams();
  const { lang, t, cat, statusLabel, field } = useLanguage();
  const aad = t.adminArtisanDetail;
  const c = t.common;

  const [, setVersion] = useState(0);
  const [editingProfile, setEditingProfile] = useState(false);
  const [addingProduct, setAddingProduct] = useState(false);
  const [activeTags, setActiveTags] = useState([]);

  const reload = () => setVersion((v) => v + 1);

  const artisan = getArtisanById(artisanId);
  const products = artisan ? getProductsByArtisan(artisan.id) : [];

  if (!artisan) {
    return (
      <AdminLayout breadcrumb={aad.notFoundTitle}>
        <div className="content-card empty-state-card">
          <h3>{aad.notFoundTitle}</h3>
          <p>
            {aad.notFoundSub} {artisanId}.
          </p>
          <Link to="/admin/artisans" className="primary-button">
            {aad.backToArtisans}
          </Link>
        </div>
      </AdminLayout>
    );
  }

  const totalItems = products.reduce(
    (sum, p) => sum + getItemsByProduct(p.id).length,
    0
  );

  const artisanDisplayName = field(artisan, "fullName");

  const handleSaveProfile = (formData) => {
    updateArtisan(artisan.id, formData);
    setEditingProfile(false);
    reload();
  };

  const handleCreateProduct = (formData) => {
    createProduct({ ...formData, artisanId: artisan.id }, formData.quantity);
    setAddingProduct(false);
    reload();
  };

  const openTagsForProduct = (product) => {
    const productItems = getItemsByProduct(product.id);
    setActiveTags(
      productItems.map((item) => ({ item, product, artisan }))
    );
  };

  const openSingleItemTag = (item, product) => {
    setActiveTags([{ item, product, artisan }]);
  };

  const getStatusClass = (status) => {
    if (status === "Approved") return "registered";
    if (status === "Rejected") return "rejected";
    return "pending";
  };

  const fallbackStory =
    field(artisan, "personalStory") ||
    (() => {
      const p = products.find((pr) => pr.personalStory || pr.personalStoryAm);
      return p ? field(p, "personalStory") : "";
    })();

  return (
    <AdminLayout breadcrumb={artisanDisplayName} onDataReset={reload}>
      <div className="no-print">
        <Link to="/admin/artisans" className="back-link">
          <ArrowLeft size={15} /> {aad.backToArtisans}
        </Link>

        {/* Artisan Full Profile Header */}
        <section className="content-card artisan-detail-hero">
          <div className="artisan-detail-identity">
            <div className="artisan-portrait-xl">
              {artisan.profilePhoto ? (
                <img src={artisan.profilePhoto} alt={artisanDisplayName} />
              ) : (
                <User size={40} />
              )}
            </div>

            <div>
              <div className="pill-row">
                <span className="id-pill">{artisan.id}</span>
                <span className="cat-pill">{artisan.registrationNumber}</span>
                <span className={`status ${getStatusClass(artisan.status)}`}>
                  {statusLabel(artisan.status)}
                </span>
                <span className="source-pill">
                  {statusLabel(artisan.registrationSource)}
                </span>
              </div>

              <h1 className="artisan-detail-name">{artisanDisplayName}</h1>

              <div className="artisan-detail-meta">
                {artisan.craftSpecialization && (
                  <span>
                    <strong>{aad.craft}</strong>{" "}
                    {cat(artisan.craftSpecialization)}
                  </span>
                )}
                <span>
                  <MapPin size={14} /> {field(artisan, "location")}
                </span>
                {artisan.contactInfo && (
                  <span>
                    <Phone size={14} /> {artisan.contactInfo}
                  </span>
                )}
              </div>

              {fallbackStory && (
                <p className="artisan-detail-story">{fallbackStory}</p>
              )}
            </div>
          </div>

          <div className="artisan-detail-actions">
            <div className="detail-mini-stats">
              <div>
                <strong>{products.length}</strong>
                <span>{aad.productsStat}</span>
              </div>
              <div>
                <strong>{totalItems}</strong>
                <span>{aad.itemIdsStat}</span>
              </div>
            </div>

            <div className="banner-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={() => {
                  setAddingProduct(false);
                  setEditingProfile((v) => !v);
                }}
              >
                <Edit3 size={15} />
                <span>
                  {editingProfile ? aad.closeEdit : aad.editArtisan}
                </span>
              </button>

              <button
                type="button"
                className="primary-button"
                onClick={() => {
                  setEditingProfile(false);
                  setAddingProduct((v) => !v);
                }}
              >
                <PackagePlus size={15} />
                <span>{addingProduct ? aad.closeForm : aad.addProduct}</span>
              </button>
            </div>
          </div>
        </section>

        {editingProfile && (
          <div
            className="content-card form-card-wide"
            style={{ marginTop: 20 }}
          >
            <div className="card-heading">
              <div>
                <h3>{aad.editTitle}</h3>
                <p>{aad.editSub}</p>
              </div>
            </div>
            <ArtisanRegistrationForm
              key={`${artisan.id}-${lang}`}
              initialData={artisan}
              mode="edit"
              onSubmit={handleSaveProfile}
              onCancel={() => setEditingProfile(false)}
            />
          </div>
        )}

        {addingProduct && (
          <div
            className="content-card form-card-wide"
            style={{ marginTop: 20 }}
          >
            <div className="card-heading">
              <div>
                <h3>
                  {aad.registerProductFor} {artisanDisplayName}
                </h3>
                <p>{aad.registerProductSub}</p>
              </div>
            </div>
            <ProductRegistrationForm
              artisans={getArtisans()}
              fixedArtisanId={artisan.id}
              onSubmit={handleCreateProduct}
              onCancel={() => setAddingProduct(false)}
            />
          </div>
        )}

        {/* All Products & Every Individual Item ID on One Page */}
        <section className="stack-gap" style={{ marginTop: 22 }}>
          <div className="section-title-row">
            <div>
              <h2>
                {aad.productsHeading} ({products.length})
              </h2>
              <p className="muted-copy">{aad.productsSub}</p>
            </div>
          </div>

          {products.length === 0 ? (
            <div className="content-card empty-state-card">
              <h3>{c.noProductsYet}</h3>
              <p>{aad.noProductsSub}</p>
            </div>
          ) : (
            products.map((product) => {
              const productItems = getItemsByProduct(product.id);
              const productName = field(product, "name");
              return (
                <div key={product.id} className="content-card">
                  <div className="product-group-header">
                    <div className="product-group-info">
                      {product.photos?.[0] ? (
                        <img
                          src={product.photos[0]}
                          alt={productName}
                          className="product-group-thumb"
                        />
                      ) : (
                        <div className="product-thumbnail">
                          <Package size={18} />
                        </div>
                      )}
                      <div>
                        <div className="pill-row">
                          <span className="id-pill">{product.id}</span>
                          <span className="cat-pill">
                            {cat(product.category)}
                          </span>
                          <span className="status registered">
                            {productItems.length}{" "}
                            {productItems.length === 1 ? c.item : c.items}
                          </span>
                        </div>
                        <h3>{productName}</h3>
                        <p>{field(product, "description")}</p>
                        <p className="field-hint" style={{ marginTop: 6 }}>
                          <strong>{aad.materials}</strong>{" "}
                          {field(product, "materials")} ·{" "}
                          <strong>{aad.techniques}</strong>{" "}
                          {field(product, "techniques")}
                        </p>
                      </div>
                    </div>

                    {productItems.length > 0 && (
                      <button
                        type="button"
                        className="primary-button small-btn"
                        onClick={() => openTagsForProduct(product)}
                      >
                        <Printer size={14} />
                        <span>
                          {c.printAll} ({productItems.length})
                        </span>
                      </button>
                    )}
                  </div>

                  <div className="table-wrapper" style={{ marginTop: 18 }}>
                    <table>
                      <thead>
                        <tr>
                          <th>{aad.colItemId}</th>
                          <th>{aad.colProductId}</th>
                          <th>{aad.colRegistered}</th>
                          <th>{aad.colStatus}</th>
                          <th>{aad.colTagStory}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {productItems.map((item) => (
                          <tr key={item.id}>
                            <td>
                              <span className="id-pill item-pill">
                                {item.id}
                              </span>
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
                                    openSingleItemTag(item, product)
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
                                  <span>{c.customerView}</span>
                                </Link>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              );
            })
          )}
        </section>
      </div>

      {activeTags.length > 0 && (
        <PrintTagModal
          tags={activeTags}
          onClose={() => setActiveTags([])}
        />
      )}
    </AdminLayout>
  );
}

export default ArtisanDetail;
