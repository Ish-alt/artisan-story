import { useState } from "react";
import { Upload, X, PackagePlus, Image as ImageIcon } from "lucide-react";
import {
  CRAFT_CATEGORIES,
  fileToCompressedDataUrl,
} from "../data/artisanStore";
import { useLanguage } from "../i18n/LanguageContext";

function ProductRegistrationForm({
  artisans = [],
  fixedArtisanId = "",
  initialData = null,
  isEditing = false,
  onSubmit,
  onCancel,
}) {
  const { lang, t, cat, field } = useLanguage();
  const pf = t.productForm;
  const common = t.common;

  const defaultArtisan =
    fixedArtisanId || initialData?.artisanId || artisans[0]?.id || "";

  const [form, setForm] = useState(() => ({
    artisanId: defaultArtisan,
    name: initialData ? field(initialData, "name") : "",
    category: initialData?.category || "Basketry",
    craftSpecialization: initialData
      ? field(initialData, "craftSpecialization")
      : "",
    description: initialData ? field(initialData, "description") : "",
    materials: initialData ? field(initialData, "materials") : "",
    techniques: initialData ? field(initialData, "techniques") : "",
    culturalBackground: initialData
      ? field(initialData, "culturalBackground")
      : "",
    personalStory: initialData ? field(initialData, "personalStory") : "",
    photos: Array.isArray(initialData?.photos) ? initialData.photos : [],
    quantity: 1,
  }));

  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (error) setError("");
  };

  const handlePhotoUpload = async (event) => {
    const files = Array.from(event.target.files || []);
    if (files.length === 0) return;

    setUploading(true);
    setError("");
    try {
      const converted = await Promise.all(
        files.slice(0, 4).map((f) => fileToCompressedDataUrl(f, 800))
      );
      setForm((prev) => ({
        ...prev,
        photos: [...prev.photos, ...converted].slice(0, 5),
      }));
    } catch (err) {
      setError(err.message || pf.errPhoto);
    } finally {
      setUploading(false);
    }
  };

  const removePhoto = (index) => {
    setForm((prev) => ({
      ...prev,
      photos: prev.photos.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.artisanId) {
      setError(pf.errArtisan);
      return;
    }
    if (!form.name.trim()) {
      setError(pf.errName);
      return;
    }
    if (!form.description.trim()) {
      setError(pf.errDesc);
      return;
    }
    if (!form.materials.trim() || !form.techniques.trim()) {
      setError(pf.errMatTech);
      return;
    }
    if (!form.culturalBackground.trim()) {
      setError(pf.errCultural);
      return;
    }
    if (!form.personalStory.trim()) {
      setError(pf.errStory);
      return;
    }

    onSubmit({ ...form, inputLang: lang });
  };

  const lockedArtisan = fixedArtisanId
    ? artisans.find((a) => a.id === fixedArtisanId)
    : null;

  return (
    <form className="story-form" onSubmit={handleSubmit}>
      {error && <div className="form-alert error">{error}</div>}

      <div className="form-grid-two">
        <div className="form-field">
          <label htmlFor="product-artisan">
            {pf.artisanMaker} <span className="required">*</span>
          </label>
          {fixedArtisanId && lockedArtisan ? (
            <input
              id="product-artisan"
              type="text"
              readOnly
              value={`${field(lockedArtisan, "fullName")} (${lockedArtisan.id})`}
              className="readonly-input"
            />
          ) : (
            <select
              id="product-artisan"
              value={form.artisanId}
              onChange={(e) => handleChange("artisanId", e.target.value)}
            >
              <option value="">{pf.selectArtisan}</option>
              {artisans.map((artisan) => (
                <option key={artisan.id} value={artisan.id}>
                  {field(artisan, "fullName")} ({artisan.id} ·{" "}
                  {field(artisan, "location")})
                </option>
              ))}
            </select>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="product-category">
            {pf.craftCategory} <span className="required">*</span>
          </label>
          <select
            id="product-category"
            value={form.category}
            onChange={(e) => handleChange("category", e.target.value)}
          >
            {CRAFT_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {cat(category)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="product-specialization">
          {pf.craftSpecialization}{" "}
          <span className="optional">{common.optional}</span>
        </label>
        <input
          id="product-specialization"
          type="text"
          list="craft-specialization-options"
          placeholder={pf.craftSpecPlaceholder}
          value={form.craftSpecialization}
          onChange={(e) => handleChange("craftSpecialization", e.target.value)}
        />
        <datalist id="craft-specialization-options">
          {CRAFT_CATEGORIES.map((category) => (
            <option key={category} value={cat(category)} />
          ))}
        </datalist>
      </div>

      <div className={isEditing ? "form-field" : "form-grid-two"}>
        <div className="form-field">
          <label htmlFor="product-name">
            {pf.productName} <span className="required">*</span>
          </label>
          <input
            id="product-name"
            type="text"
            placeholder={pf.productNamePlaceholder}
            value={form.name}
            onChange={(e) => handleChange("name", e.target.value)}
          />
        </div>

        {!isEditing && (
          <div className="form-field">
            <label htmlFor="product-quantity">
              {pf.quantityLabel} <span className="required">*</span>
            </label>
            <input
              id="product-quantity"
              type="number"
              min={1}
              max={50}
              value={form.quantity}
              onChange={(e) =>
                handleChange(
                  "quantity",
                  Math.max(1, Math.min(50, Number(e.target.value) || 1))
                )
              }
            />
            <p className="field-hint">
              {pf.quantityHint1} {form.quantity} {pf.quantityHint2}
            </p>
          </div>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="product-description">
          {pf.description} <span className="required">*</span>
        </label>
        <textarea
          id="product-description"
          rows={3}
          placeholder={pf.descriptionPlaceholder}
          value={form.description}
          onChange={(e) => handleChange("description", e.target.value)}
        />
      </div>

      <div className="form-grid-two">
        <div className="form-field">
          <label htmlFor="product-materials">
            {pf.materials} <span className="required">*</span>
          </label>
          <textarea
            id="product-materials"
            rows={3}
            placeholder={pf.materialsPlaceholder}
            value={form.materials}
            onChange={(e) => handleChange("materials", e.target.value)}
          />
        </div>

        <div className="form-field">
          <label htmlFor="product-techniques">
            {pf.techniques} <span className="required">*</span>
          </label>
          <textarea
            id="product-techniques"
            rows={3}
            placeholder={pf.techniquesPlaceholder}
            value={form.techniques}
            onChange={(e) => handleChange("techniques", e.target.value)}
          />
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="product-cultural">
          {pf.cultural} <span className="required">*</span>
        </label>
        <textarea
          id="product-cultural"
          rows={3}
          placeholder={pf.culturalPlaceholder}
          value={form.culturalBackground}
          onChange={(e) => handleChange("culturalBackground", e.target.value)}
        />
      </div>

      <div className="form-field">
        <label htmlFor="product-personal-story">
          {pf.personalStory} <span className="required">*</span>
        </label>
        <textarea
          id="product-personal-story"
          rows={3}
          placeholder={pf.personalStoryPlaceholder}
          value={form.personalStory}
          onChange={(e) => handleChange("personalStory", e.target.value)}
        />
      </div>

      <div className="form-field">
        <label>
          {pf.photosLabel} <span className="optional">{pf.photosMax}</span>
        </label>
        <div className="multi-photo-area">
          {form.photos.map((photo, index) => (
            <div key={index} className="product-photo-thumb">
              <img src={photo} alt={`${pf.productName} ${index + 1}`} />
              <button
                type="button"
                className="remove-thumb-btn"
                onClick={() => removePhoto(index)}
                aria-label={common.remove}
              >
                <X size={13} />
              </button>
            </div>
          ))}

          {form.photos.length < 5 && (
            <label className="add-photo-tile">
              {uploading ? (
                <span>{common.loading}</span>
              ) : (
                <>
                  <ImageIcon size={20} />
                  <span>
                    <Upload size={12} /> {common.addPhoto}
                  </span>
                </>
              )}
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handlePhotoUpload}
                hidden
              />
            </label>
          )}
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
          <PackagePlus size={16} />
          <span>
            {isEditing
              ? pf.submitEdit
              : `${pf.submitCreatePrefix} ${form.quantity} ${pf.submitCreateSuffix}`}
          </span>
        </button>
      </div>
    </form>
  );
}

export default ProductRegistrationForm;
