import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, CheckCircle2, PackagePlus, Users } from "lucide-react";
import AdminLayout from "./AdminLayout";
import ArtisanRegistrationForm from "../components/ArtisanRegistrationForm";
import ProductRegistrationForm from "../components/ProductRegistrationForm";
import PrintTagModal from "../components/PrintTagModal";
import { createArtisan, createProduct, getArtisans } from "../data/artisanStore";
import { useLanguage } from "../i18n/LanguageContext";

function AddArtisan() {
  const { t, cat, statusLabel, field } = useLanguage();
  const aad = t.adminAddArtisan;
  const c = t.common;

  const [createdArtisan, setCreatedArtisan] = useState(null);
  const [showProductForm, setShowProductForm] = useState(false);
  const [createdResult, setCreatedResult] = useState(null);
  const [showPrintTags, setShowPrintTags] = useState(false);

  const handleRegisterArtisan = (formData) => {
    const artisan = createArtisan(formData, {
      source: "ETTE Admin",
      status: "Approved",
    });
    setCreatedArtisan(artisan);
    setShowProductForm(false);
    setCreatedResult(null);
  };

  const handleRegisterProduct = (formData) => {
    const result = createProduct(
      { ...formData, artisanId: createdArtisan.id },
      formData.quantity
    );
    setCreatedResult(result);
    setShowProductForm(false);
  };

  return (
    <AdminLayout breadcrumb={t.adminLayout.addArtisan}>
      <div className="admin-page-head">
        <Link to="/admin/artisans" className="back-link">
          <ArrowLeft size={15} /> {aad.backToArtisans}
        </Link>
        <p className="eyebrow">{aad.eyebrow}</p>
        <h1>{aad.title}</h1>
        <p className="welcome-description">{aad.subtitle}</p>
      </div>

      {!createdArtisan && (
        <div className="content-card form-card-wide">
          <ArtisanRegistrationForm
            mode="admin"
            onSubmit={handleRegisterArtisan}
          />
        </div>
      )}

      {createdArtisan && (
        <div className="stack-gap">
          <div className="content-card confirmation-banner">
            <div className="confirmation-banner-main">
              <div className="stat-icon olive-icon">
                <CheckCircle2 size={22} />
              </div>
              <div>
                <div className="pill-row">
                  <span className="id-pill">{createdArtisan.id}</span>
                  <span className="status registered">
                    {statusLabel(createdArtisan.status)}
                  </span>
                </div>
                <h3>
                  {field(createdArtisan, "fullName")} {aad.registeredSuccess}
                </h3>
                <p>
                  {createdArtisan.craftSpecialization
                    ? `${cat(createdArtisan.craftSpecialization)} · `
                    : ""}
                  {field(createdArtisan, "location")} · {aad.reference}{" "}
                  {createdArtisan.registrationNumber}
                </p>
              </div>
            </div>

            <div className="banner-actions">
              {!showProductForm && (
                <button
                  type="button"
                  className="primary-button"
                  onClick={() => setShowProductForm(true)}
                >
                  <PackagePlus size={16} />
                  <span>{aad.addProductBtn}</span>
                </button>
              )}

              <Link
                to={`/admin/artisans/${createdArtisan.id}`}
                className="secondary-button"
              >
                <Users size={15} />
                <span>{aad.openArtisanPage}</span>
              </Link>

              <button
                type="button"
                className="ghost-button"
                onClick={() => {
                  setCreatedArtisan(null);
                  setCreatedResult(null);
                  setShowProductForm(false);
                }}
              >
                {aad.addAnother}
              </button>
            </div>
          </div>

          {showProductForm && (
            <div className="content-card form-card-wide">
              <div className="card-heading">
                <div>
                  <h3>
                    {aad.connectTitle} {field(createdArtisan, "fullName")}
                  </h3>
                  <p>{aad.connectSub}</p>
                </div>
              </div>
              <ProductRegistrationForm
                artisans={getArtisans()}
                fixedArtisanId={createdArtisan.id}
                onSubmit={handleRegisterProduct}
                onCancel={() => setShowProductForm(false)}
              />
            </div>
          )}

          {createdResult && (
            <div className="content-card confirmation-banner">
              <div>
                <h3>
                  {aad.created} {createdResult.product.id} ·{" "}
                  {field(createdResult.product, "name")}
                </h3>
                <p className="muted-copy">
                  {aad.generatedPrefix} {createdResult.items.length}{" "}
                  {aad.generatedSuffix}{" "}
                  {createdResult.items.map((i) => i.id).join(", ")}
                </p>
              </div>
              <button
                type="button"
                className="primary-button"
                onClick={() => setShowPrintTags(true)}
              >
                {c.printReadyTags}
              </button>
            </div>
          )}
        </div>
      )}

      {showPrintTags && createdResult && (
        <PrintTagModal
          tags={createdResult.items.map((item) => ({
            item,
            product: createdResult.product,
            artisan: createdArtisan,
          }))}
          onClose={() => setShowPrintTags(false)}
        />
      )}
    </AdminLayout>
  );
}

export default AddArtisan;
