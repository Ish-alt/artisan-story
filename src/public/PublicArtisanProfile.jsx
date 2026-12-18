import { Link, useParams } from "react-router-dom";
import {
  Leaf,
  MapPin,
  ShieldCheck,
  QrCode,
  Package,
  ArrowLeft,
  User,
  Phone,
} from "lucide-react";
import LanguageSwitcher from "../components/LanguageSwitcher";
import { useLanguage } from "../i18n/LanguageContext";
import {
  getArtisanById,
  getProductsByArtisan,
  getItemsByProduct,
} from "../data/artisanStore";

function PublicArtisanProfile() {
  const { artisanId } = useParams();
  const { t, cat, statusLabel, field } = useLanguage();
  const pap = t.publicArtisanProfile;
  const c = t.common;

  const artisan = getArtisanById(artisanId);
  const products = artisan ? getProductsByArtisan(artisan.id) : [];

  if (!artisan) {
    return (
      <div className="story-shell">
        <header className="story-topbar">
          <Link to="/portal" className="portal-brand">
            <Leaf size={24} color="var(--palette-deep-ocean)" />
            <strong>
              {c.brandTop}
              <span>{c.brandBottom}</span>
            </strong>
          </Link>
          <LanguageSwitcher compact />
        </header>
        <main className="story-not-found">
          <h1>{pap.notFoundTitle}</h1>
          <p>
            {pap.notFoundSub} {artisanId}.
          </p>
          <Link to="/portal" className="primary-button">
            {pap.backToPortal}
          </Link>
        </main>
      </div>
    );
  }

  const artisanDisplayName = field(artisan, "fullName");
  const fallbackStory =
    field(artisan, "personalStory") ||
    (() => {
      const p = products.find((pr) => pr.personalStory || pr.personalStoryAm);
      return p ? field(p, "personalStory") : "";
    })();

  return (
    <div className="story-shell">
      <header className="story-topbar">
        <Link to="/portal" className="portal-brand">
          <Leaf size={24} color="var(--palette-deep-ocean)" />
          <strong>
            {c.brandTop}
            <span>{c.brandBottom}</span>
          </strong>
        </Link>

        <div className="topbar-actions">
          <LanguageSwitcher compact />
          <div className="story-verified-badge">
            <ShieldCheck size={15} />
            <span>
              {artisan.id} · {pap.badgeSuffix}
            </span>
          </div>
        </div>
      </header>

      <main className="story-container">
        <Link to="/portal" className="back-link">
          <ArrowLeft size={15} /> {pap.backToStory}
        </Link>

        <section className="story-artisan-banner" style={{ marginTop: 12 }}>
          <div className="story-artisan-portrait">
            {artisan.profilePhoto ? (
              <img src={artisan.profilePhoto} alt={artisanDisplayName} />
            ) : (
              <User size={40} />
            )}
          </div>

          <div className="story-artisan-copy">
            <div className="pill-row">
              <span className="id-pill">{artisan.id}</span>
              {artisan.craftSpecialization && (
                <span className="cat-pill">
                  {cat(artisan.craftSpecialization)}
                </span>
              )}
              <span
                className={`status ${
                  artisan.status === "Pending" ? "pending" : "registered"
                }`}
              >
                {statusLabel(artisan.status)}
              </span>
            </div>

            <h1 className="story-title" style={{ marginTop: 10 }}>
              {artisanDisplayName}
            </h1>

            <p className="artisan-profile-loc">
              <MapPin size={15} /> {field(artisan, "location")}
              {artisan.contactInfo && (
                <span style={{ marginLeft: 16 }}>
                  <Phone size={14} /> {artisan.contactInfo}
                </span>
              )}
            </p>

            {fallbackStory && <p style={{ marginTop: 14 }}>{fallbackStory}</p>}
          </div>
        </section>

        <section className="story-more-section">
          <div className="card-heading">
            <div>
              <h3>
                {pap.productsHeading} ({products.length})
              </h3>
              <p>{pap.productsSub}</p>
            </div>
          </div>

          {products.length === 0 ? (
            <div className="content-card empty-state-card">
              <p>{pap.noProducts}</p>
            </div>
          ) : (
            <div className="portal-story-cards">
              {products.map((product) => {
                const productItems = getItemsByProduct(product.id);
                const firstItem = productItems[0];
                const productName = field(product, "name");
                return (
                  <div key={product.id} className="portal-story-card">
                    <div className="portal-story-thumb">
                      {product.photos?.[0] ? (
                        <img src={product.photos[0]} alt={productName} />
                      ) : (
                        <Package size={28} />
                      )}
                      <span className="portal-cat-badge">
                        {cat(product.category)}
                      </span>
                    </div>

                    <div className="portal-story-body">
                      <span className="id-pill">{product.id}</span>
                      <h3>{productName}</h3>
                      <p className="portal-story-maker">
                        {field(product, "description")}
                      </p>
                      <p className="portal-story-loc">
                        {productItems.length}{" "}
                        {productItems.length === 1
                          ? pap.taggedSingular
                          : pap.taggedPlural}
                      </p>
                      {firstItem && (
                        <Link
                          to={`/story/${firstItem.id}`}
                          className="primary-button small-btn portal-story-link"
                        >
                          <QrCode size={14} />
                          <span>
                            {pap.viewStory} ({firstItem.id})
                          </span>
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default PublicArtisanProfile;
