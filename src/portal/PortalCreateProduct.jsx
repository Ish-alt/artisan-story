import { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Printer, ArrowRight } from "lucide-react";
import PortalLayout from "./PortalLayout";
import ProductRegistrationForm from "../components/ProductRegistrationForm";
import PrintTagModal from "../components/PrintTagModal";
import { useLanguage } from "../i18n/LanguageContext";
import {
  getCurrentPortalArtisan,
  getArtisans,
  createProduct,
} from "../data/artisanStore";

function PortalCreateProduct() {
  const { t, field } = useLanguage();
  const pcp = t.portalCreateProduct;
  const artisan = getCurrentPortalArtisan();
  const [createdResult, setCreatedResult] = useState(null);
  const [showTagsModal, setShowTagsModal] = useState(false);

  const handleSubmit = (formData) => {
    const result = createProduct(
      { ...formData, artisanId: artisan.id },
      formData.quantity
    );
    setCreatedResult(result);
  };

  return (
    <PortalLayout breadcrumb={pcp.breadcrumb}>
      <section className="welcome-section">
        <div>
          <p className="eyebrow">{pcp.eyebrow}</p>
          <h1>{pcp.title}</h1>
          <p className="welcome-description">{pcp.subtitle}</p>
        </div>
      </section>

      {!createdResult ? (
        <div className="content-card form-card-wide">
          <ProductRegistrationForm
            artisans={getArtisans()}
            fixedArtisanId={artisan?.id || ""}
            onSubmit={handleSubmit}
          />
        </div>
      ) : (
        <div className="content-card confirmation-card">
          <div className="confirmation-icon">
            <CheckCircle2 size={36} />
          </div>
          <p className="eyebrow">{pcp.addedEyebrow}</p>
          <h1>{field(createdResult.product, "name")}</h1>
          <p className="muted-copy">
            {pcp.createdProduct} <strong>{createdResult.product.id}</strong>{" "}
            {pcp.withLabel} <strong>{createdResult.items.length}</strong>{" "}
            {pcp.uniqueIds}{" "}
            {createdResult.items.map((i) => i.id).join(", ")}.
          </p>

          <div className="portal-cta-row">
            <button
              type="button"
              className="primary-button portal-cta-btn"
              onClick={() => setShowTagsModal(true)}
            >
              <Printer size={16} />
              <span>{pcp.openPrintTags}</span>
            </button>

            <Link
              to={`/portal/products/${createdResult.product.id}`}
              className="secondary-button portal-cta-btn"
            >
              <span>{pcp.viewDetails}</span>
              <ArrowRight size={16} />
            </Link>

            <button
              type="button"
              className="ghost-button"
              onClick={() => setCreatedResult(null)}
            >
              {pcp.createAnother}
            </button>
          </div>
        </div>
      )}

      {showTagsModal && createdResult && (
        <PrintTagModal
          tags={createdResult.items.map((item) => ({
            item,
            product: createdResult.product,
            artisan,
          }))}
          onClose={() => setShowTagsModal(false)}
        />
      )}
    </PortalLayout>
  );
}

export default PortalCreateProduct;
