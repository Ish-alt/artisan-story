import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import PortalLayout from "./PortalLayout";
import ArtisanRegistrationForm from "../components/ArtisanRegistrationForm";
import { useLanguage } from "../i18n/LanguageContext";
import {
  getCurrentPortalArtisan,
  updateArtisan,
} from "../data/artisanStore";

function PortalProfile() {
  const { lang, t, statusLabel, field } = useLanguage();
  const pp = t.portalProfile;

  const [artisan, setArtisan] = useState(() => getCurrentPortalArtisan());
  const [saved, setSaved] = useState(false);

  const handleSave = (formData) => {
    if (!artisan) return;
    const updated = updateArtisan(artisan.id, formData);
    setArtisan(updated);
    setSaved(true);
  };

  return (
    <PortalLayout breadcrumb={t.portalLayout.profile}>
      <section className="welcome-section">
        <div>
          <p className="eyebrow">{pp.eyebrow}</p>
          <h1>{pp.title}</h1>
          <p className="welcome-description">{pp.subtitle}</p>
        </div>
      </section>

      {saved && (
        <div className="form-alert success" style={{ marginBottom: 18 }}>
          <CheckCircle2 size={16} />
          <span>{pp.savedNotice}</span>
        </div>
      )}

      {artisan && (
        <div className="content-card form-card-wide">
          <div className="card-heading">
            <div>
              <h3>
                {field(artisan, "fullName")} · {artisan.id}
              </h3>
              <p>
                {t.adminArtisanDetail.reference} {artisan.registrationNumber} ·{" "}
                {pp.registeredVia} {statusLabel(artisan.registrationSource)}
              </p>
            </div>
            <span
              className={`status ${
                artisan.status === "Approved"
                  ? "registered"
                  : artisan.status === "Rejected"
                  ? "rejected"
                  : "pending"
              }`}
            >
              {statusLabel(artisan.status)}
            </span>
          </div>

          <ArtisanRegistrationForm
            key={`${artisan.id}-${lang}`}
            initialData={artisan}
            mode="edit"
            onSubmit={handleSave}
          />
        </div>
      )}
    </PortalLayout>
  );
}

export default PortalProfile;
