import { useState } from "react";
import { Upload, X, User, CheckCircle2 } from "lucide-react";
import { fileToCompressedDataUrl } from "../data/artisanStore";
import { useLanguage } from "../i18n/LanguageContext";

function ArtisanRegistrationForm({
  initialData = null,
  mode = "portal", // "portal" | "admin" | "edit"
  onSubmit,
  onCancel,
  submitLabel,
}) {
  const { lang, t, field } = useLanguage();
  const af = t.artisanForm;
  const common = t.common;

  const [form, setForm] = useState(() => ({
    firstName: initialData ? field(initialData, "firstName") : "",
    lastName: initialData ? field(initialData, "lastName") : "",
    location: initialData ? field(initialData, "location") : "",
    profilePhoto: initialData?.profilePhoto || "",
    contactInfo: initialData?.contactInfo || "",
    password: initialData?.password || "",
  }));

  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (error) setError("");
  };

  const handlePhotoUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const dataUrl = await fileToCompressedDataUrl(file, 520);
      setForm((prev) => ({ ...prev, profilePhoto: dataUrl }));
    } catch (err) {
      setError(err.message || af.errPhoto);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.firstName.trim() || !form.lastName.trim()) {
      setError(af.errName);
      return;
    }
    if (!form.location.trim()) {
      setError(af.errLocation);
      return;
    }
    if (mode === "portal" && !form.password.trim()) {
      setError(af.errPassword);
      return;
    }
    onSubmit({ ...form, inputLang: lang });
  };

  const defaultButtonText =
    mode === "edit"
      ? af.saveEdit
      : mode === "admin"
      ? af.saveAdmin
      : af.savePortal;

  return (
    <form className="story-form artisan-registration-form" onSubmit={handleSubmit}>
      {error && <div className="form-alert error">{error}</div>}

      <div className="form-grid-two">
        <div className="form-field">
          <label htmlFor="artisan-firstname">
            {af.firstName} <span className="required">*</span>
          </label>
          <input
            id="artisan-firstname"
            type="text"
            placeholder={af.firstNamePlaceholder}
            value={form.firstName}
            onChange={(e) => handleChange("firstName", e.target.value)}
          />
        </div>

        <div className="form-field">
          <label htmlFor="artisan-lastname">
            {af.lastName} <span className="required">*</span>
          </label>
          <input
            id="artisan-lastname"
            type="text"
            placeholder={af.lastNamePlaceholder}
            value={form.lastName}
            onChange={(e) => handleChange("lastName", e.target.value)}
          />
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="artisan-location">
          {af.location} <span className="required">*</span>
        </label>
        <input
          id="artisan-location"
          type="text"
          placeholder={af.locationPlaceholder}
          value={form.location}
          onChange={(e) => handleChange("location", e.target.value)}
        />
      </div>

      <div className="form-grid-two">
        <div className="form-field">
          <label htmlFor="artisan-contact">
            {af.contact} <span className="optional">{common.optional}</span>
          </label>
          <input
            id="artisan-contact"
            type="text"
            placeholder={af.contactPlaceholder}
            value={form.contactInfo}
            onChange={(e) => handleChange("contactInfo", e.target.value)}
          />
        </div>

        {mode !== "edit" && (
          <div className="form-field">
            <label htmlFor="artisan-password">
              {af.password}{" "}
              {mode === "portal" ? (
                <span className="required">*</span>
              ) : (
                <span className="optional">{af.passwordOptionalHint}</span>
              )}
            </label>
            <input
              id="artisan-password"
              type="password"
              placeholder={
                mode === "portal"
                  ? af.passwordPortalPlaceholder
                  : af.passwordAdminPlaceholder
              }
              value={form.password}
              onChange={(e) => handleChange("password", e.target.value)}
            />
          </div>
        )}
      </div>

      <div className="form-field">
        <label>
          {af.profilePhoto} <span className="optional">{common.optional}</span>
        </label>
        <div className="photo-upload-row">
          <div className="avatar-preview-box">
            {form.profilePhoto ? (
              <img src={form.profilePhoto} alt={af.profilePhoto} />
            ) : (
              <User size={26} />
            )}
          </div>

          <div className="photo-upload-controls">
            <label className="secondary-button upload-label">
              <Upload size={15} />
              <span>{uploading ? common.loading : common.uploadPhoto}</span>
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                hidden
              />
            </label>

            {form.profilePhoto && (
              <button
                type="button"
                className="ghost-button"
                onClick={() => handleChange("profilePhoto", "")}
              >
                <X size={14} /> {common.remove}
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="form-actions">
        {onCancel && (
          <button
            type="button"
            className="secondary-button"
            onClick={onCancel}
          >
            {common.cancel}
          </button>
        )}
        <button type="submit" className="primary-button" disabled={uploading}>
          <CheckCircle2 size={16} />
          <span>{submitLabel || defaultButtonText}</span>
        </button>
      </div>
    </form>
  );
}

export default ArtisanRegistrationForm;
