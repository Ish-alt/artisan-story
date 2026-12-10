import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, CheckCircle2, ArrowRight, Leaf } from "lucide-react";
import ArtisanRegistrationForm from "../components/ArtisanRegistrationForm";
import LanguageSwitcher from "../components/LanguageSwitcher";
import { useLanguage } from "../i18n/LanguageContext";
import { createArtisan, loginPortalById } from "../data/artisanStore";

function ArtisanRegister() {
  const navigate = useNavigate();
  const { t, statusLabel, field } = useLanguage();
  const pr = t.portalRegister;
  const c = t.common;
  const [createdArtisan, setCreatedArtisan] = useState(null);

  const handleSubmit = (formData) => {
    const artisan = createArtisan(formData, {
      source: "Artisan Portal",
      status: "Pending",
    });
    loginPortalById(artisan.id);
    setCreatedArtisan(artisan);
  };

  return (
    <div className="portal-shell">
      <header className="landing-header">
        <Link to="/portal" className="portal-brand">
          <div
            className="brand-icon"
            style={{ width: 38, height: 38, borderRadius: 11 }}
          >
            <Leaf size={20} />
          </div>
          <strong>
            {c.brandTop}
            <span>{c.brandBottom}</span>
          </strong>
        </Link>
        <div className="landing-header-actions">
          <LanguageSwitcher compact />
          <Link to="/portal/login" className="secondary-button small-btn">
            {pr.alreadyRegistered}
          </Link>
        </div>
      </header>

      <main className="portal-page-container">
        <Link to="/portal" className="back-link">
          <ArrowLeft size={15} /> {c.backToHome}
        </Link>

        {!createdArtisan ? (
          <div className="page-card">
            <div className="page-card-header">
              <p className="eyebrow">{pr.eyebrow}</p>
              <h1>{pr.title}</h1>
              <p className="muted-copy">{pr.subtitle}</p>
            </div>

            <ArtisanRegistrationForm
              mode="portal"
              onSubmit={handleSubmit}
              submitLabel={pr.submitBtn}
            />
          </div>
        ) : (
          <div className="page-card confirmation-card">
            <div className="confirmation-icon">
              <CheckCircle2 size={36} />
            </div>
            <p className="eyebrow">{pr.submittedEyebrow}</p>
            <h1>
              {pr.welcome} {field(createdArtisan, "fullName")}
            </h1>
            <p className="muted-copy">{pr.submittedSub}</p>

            <div className="confirmation-details">
              <div>
                <span>{pr.artisanId}</span>
                <strong>{createdArtisan.id}</strong>
              </div>
              <div>
                <span>{pr.refNumber}</span>
                <strong>{createdArtisan.registrationNumber}</strong>
              </div>
              <div>
                <span>{pr.location}</span>
                <strong>{field(createdArtisan, "location")}</strong>
              </div>
              <div>
                <span>{pr.approvalStatus}</span>
                <strong className="status pending">
                  {statusLabel(createdArtisan.status)}
                </strong>
              </div>
            </div>

            <div className="portal-cta-row">
              <button
                type="button"
                className="primary-button portal-cta-btn"
                onClick={() => navigate("/portal/dashboard")}
              >
                <span>{pr.goDashboard}</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default ArtisanRegister;
