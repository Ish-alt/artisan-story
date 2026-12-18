import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Leaf,
  MapPin,
  Sparkles,
  Hammer,
  Layers,
  ShieldCheck,
  User,
  QrCode,
  Calendar,
  Package,
} from "lucide-react";
import LanguageSwitcher from "../components/LanguageSwitcher";
import { useLanguage } from "../i18n/LanguageContext";
import { formatLocalizedDate } from "../i18n/translations";
import {
  getStoryContextByItemId,
  getItems,
} from "../data/artisanStore";
import {
  canGoogleTranslate,
  fetchTranslation,
  hasEthiopic,
} from "../utils/amharicTranslate";

function ProductStoryPage() {
  const { itemId } = useParams();
  const { lang, t, cat, statusLabel, field } = useLanguage();
  const sp = t.storyPage;
  const c = t.common;

  const allItems = getItems();
  const resolvedItemId = itemId || allItems[0]?.id || "";
  const context = resolvedItemId
    ? getStoryContextByItemId(resolvedItemId)
    : null;

  const [selectedPhotoIdx, setSelectedPhotoIdx] = useState(0);
  const [autoTranslations, setAutoTranslations] = useState({});

  useEffect(() => {
    let cancelled = false;
    const storyCtx = resolvedItemId
      ? getStoryContextByItemId(resolvedItemId)
      : null;
    if (!storyCtx?.product) return undefined;
    const { product, artisan } = storyCtx;

    const runTranslations = async () => {
      const targetLang = lang;
      const next = {};

      const prodSourceLang =
        product.inputLang && canGoogleTranslate(product.inputLang, targetLang)
          ? product.inputLang
          : hasEthiopic(product.name || "")
          ? "am"
          : "en";

      const prodFields = [
        "name",
        "description",
        "materials",
        "techniques",
        "culturalBackground",
        "personalStory",
        "craftSpecialization",
      ];

      if (canGoogleTranslate(prodSourceLang, targetLang) && prodSourceLang !== targetLang) {
        await Promise.all(
          prodFields.map(async (key) => {
            if (product.translations?.[targetLang]?.[key]) return;
            if (targetLang === "am" && hasEthiopic(product[`${key}Am`] || "")) return;
            const srcVal =
              product.translations?.[prodSourceLang]?.[key] || product[key] || "";
            if (!srcVal) return;
            const res = await fetchTranslation(srcVal, prodSourceLang, targetLang);
            if (res) next[`prod:${product.id}:${key}:${targetLang}`] = res;
          })
        );
      }

      if (artisan) {
        const artSourceLang =
          artisan.inputLang && canGoogleTranslate(artisan.inputLang, targetLang)
            ? artisan.inputLang
            : hasEthiopic(artisan.location || "")
            ? "am"
            : "en";

        if (canGoogleTranslate(artSourceLang, targetLang) && artSourceLang !== targetLang) {
          for (const key of ["location", "personalStory", "craftSpecialization"]) {
            if (artisan.translations?.[targetLang]?.[key]) continue;
            if (targetLang === "am" && hasEthiopic(artisan[`${key}Am`] || "")) continue;
            const srcVal =
              artisan.translations?.[artSourceLang]?.[key] || artisan[key] || "";
            if (!srcVal) continue;
            const res = await fetchTranslation(srcVal, artSourceLang, targetLang);
            if (res) next[`art:${artisan.id}:${key}:${targetLang}`] = res;
          }
        }
      }

      if (!cancelled && Object.keys(next).length > 0) {
        setAutoTranslations((prev) => ({ ...prev, ...next }));
      }
    };

    runTranslations();
    return () => {
      cancelled = true;
    };
  }, [lang, resolvedItemId]);

  if (!context || !context.product) {
    return (
      <div className="story-shell">
        <header className="story-topbar">
          <div className="portal-brand">
            <Leaf size={24} color="var(--palette-deep-ocean)" />
            <strong>
              {c.brandTop}
              <span>{c.brandBottom}</span>
            </strong>
          </div>
          <LanguageSwitcher compact />
        </header>

        <main className="story-not-found">
          <QrCode size={42} color="var(--palette-teal)" />
          <h1>{sp.notFoundTitle}</h1>
          <p>
            {sp.notFoundSub1} <strong>{itemId || "QR"}</strong> {sp.notFoundSub2}
          </p>
          {allItems[0] && (
            <Link
              to={`/story/${allItems[0].id}`}
              className="primary-button"
            >
              {sp.openSample} ({allItems[0].id})
            </Link>
          )}
        </main>
      </div>
    );
  }

  const { item, product, artisan, siblingItems } = context;
  const photos = Array.isArray(product.photos) ? product.photos : [];
  const activePhoto = photos[selectedPhotoIdx] || photos[0] || "";

  const prodText = (key) =>
    autoTranslations[`prod:${product.id}:${key}:${lang}`] ||
    field(product, key);
  const artText = (key) =>
    (artisan && autoTranslations[`art:${artisan.id}:${key}:${lang}`]) ||
    field(artisan, key);

  const productName = prodText("name");
  const artisanDisplayName = artisan ? artText("fullName") : "";
  const artisanLocation = artisan ? artText("location") : "";
  const craftSpec =
    prodText("craftSpecialization") ||
    (artisan ? artText("craftSpecialization") : "");
  const makerStory =
    prodText("personalStory") || (artisan ? artText("personalStory") : "");

  return (
    <div className="story-shell">
      <header className="story-topbar">
        <div className="portal-brand">
          <Leaf size={24} color="var(--palette-deep-ocean)" />
          <strong>
            {c.brandTop}
            <span>{c.brandBottom}</span>
          </strong>
        </div>

        <div className="topbar-actions">
          <LanguageSwitcher compact />
          <div className="story-verified-badge">
            <ShieldCheck size={15} />
            <span>
              {sp.verifiedBadge} · {item.id}
            </span>
          </div>
        </div>
      </header>

      <main className="story-container">
        {/* Product Story Hero */}
        <section className="story-hero-grid">
          <div className="story-gallery">
            <div className="story-main-image">
              {activePhoto ? (
                <img src={activePhoto} alt={productName} />
              ) : (
                <div className="story-image-placeholder">
                  <Package size={44} />
                  <span>{sp.handmadeCraft}</span>
                </div>
              )}
              <span className="story-category-tag">{cat(product.category)}</span>
            </div>

            {photos.length > 1 && (
              <div className="story-thumbs">
                {photos.map((photo, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`story-thumb-btn ${
                      idx === selectedPhotoIdx ? "active" : ""
                    }`}
                    onClick={() => setSelectedPhotoIdx(idx)}
                  >
                    <img src={photo} alt={`${productName} ${idx + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="story-intro-panel">
            <div className="pill-row">
              <span className="id-pill item-pill">
                {sp.itemIdLabel} {item.id}
              </span>
              <span className="id-pill">
                {sp.productIdLabel} {product.id}
              </span>
              <span className="status registered">
                {statusLabel(item.status)}
              </span>
            </div>

            <h1 className="story-title">{productName}</h1>
            <p className="story-lead">{prodText("description")}</p>

            {artisan && (
              <div className="story-maker-card">
                <div className="story-maker-avatar">
                  {artisan.profilePhoto ? (
                    <img src={artisan.profilePhoto} alt={artisanDisplayName} />
                  ) : (
                    <User size={24} />
                  )}
                </div>

                <div className="story-maker-info">
                  <span className="eyebrow" style={{ marginBottom: 4 }}>
                    {sp.handmadeBy}
                  </span>
                  <h3>{artisanDisplayName}</h3>
                  <p>
                    <MapPin size={13} /> {artisanLocation}
                    {craftSpec ? ` · ${craftSpec}` : ""}
                  </p>
                </div>
              </div>
            )}

            <div className="story-item-facts">
              <div>
                <Calendar size={14} />
                <span>
                  {sp.registeredLabel}{" "}
                  {formatLocalizedDate(item.registrationDate, lang, {
                    month: "long",
                  })}
                </span>
              </div>
              <div>
                <QrCode size={14} />
                <span>
                  {sp.individualPiece} {item.id} ({siblingItems.length}{" "}
                  {sp.ofMade})
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Craft Story Details */}
        <section className="story-details-grid">
          <article className="story-card">
            <div className="story-card-icon brown-icon">
              <Layers size={20} />
            </div>
            <h2>{sp.materialsUsed}</h2>
            <p>{prodText("materials")}</p>
          </article>

          <article className="story-card">
            <div className="story-card-icon terracotta-icon">
              <Hammer size={20} />
            </div>
            <h2>{sp.productionTechniques}</h2>
            <p>{prodText("techniques")}</p>
          </article>

          <article className="story-card story-card-wide">
            <div className="story-card-icon olive-icon">
              <Sparkles size={20} />
            </div>
            <h2>{sp.culturalBackground}</h2>
            <p>{prodText("culturalBackground")}</p>
          </article>
        </section>

        {/* Maker Story */}
        {artisan && (
          <section className="story-artisan-banner">
            <div className="story-artisan-portrait">
              {artisan.profilePhoto ? (
                <img src={artisan.profilePhoto} alt={artisanDisplayName} />
              ) : (
                <User size={36} />
              )}
            </div>
            <div className="story-artisan-copy">
              <p className="eyebrow">{sp.meetArtisan}</p>
              <h2>
                {artisanDisplayName} · {artisanLocation}
              </h2>
              <p>{makerStory}</p>
            </div>
          </section>
        )}
      </main>

      <footer className="story-footer">
        <p>{sp.footerLeft}</p>
        <span>
          {sp.itemShort} {item.id} · {sp.productShort} {product.id}
        </span>
      </footer>
    </div>
  );
}

export default ProductStoryPage;
