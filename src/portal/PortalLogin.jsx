import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, LogIn, User, Leaf } from "lucide-react";
import LanguageSwitcher from "../components/LanguageSwitcher";
import { useLanguage } from "../i18n/LanguageContext";
import {
  getArtisans,
  loginPortal,
  loginPortalById,
} from "../data/artisanStore";

function PortalLogin() {
  const navigate = useNavigate();
  const { t, cat, statusLabel, field } = useLanguage();
  const pl = t.portalLogin;
  const c = t.common;
  const artisans = getArtisans();

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [errorCode, setErrorCode] = useState("");

  const resolveError = () => {
    if (errorCode === "missingId") return pl.errMissingId;
    if (errorCode === "notFound") return pl.errNotFound;
    if (errorCode === "badPassword") return pl.errBadPassword;
    return "";
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const res = loginPortal(identifier, password);
    if (!res.ok) {
      setErrorCode(res.errorCode || "notFound");
      return;
    }
    navigate("/portal/dashboard");
  };

  const handleQuickLogin = (artisanId) => {
    loginPortalById(artisanId);
    navigate("/portal/dashboard");
  };

  const errorMessage = resolveError();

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
          <Link to="/portal/register" className="primary-button small-btn">
            {t.portalHome.register}
          </Link>
        </div>
      </header>

      <main className="portal-login-container">
        <Link to="/portal" className="back-link">
          <ArrowLeft size={15} /> {c.backToHome}
        </Link>

        <div className="page-card">
          <div className="page-card-header">
            <p className="eyebrow">{pl.eyebrow}</p>
            <h1>{pl.title}</h1>
            <p className="muted-copy">{pl.subtitle}</p>
          </div>

          {errorMessage && (
            <div className="form-alert error" style={{ marginBottom: 16 }}>
              {errorMessage}
            </div>
          )}

          <form className="story-form" onSubmit={handleSubmit}>
            <div className="form-field">
              <label htmlFor="login-id">{pl.idLabel}</label>
              <input
                id="login-id"
                type="text"
                placeholder={pl.idPlaceholder}
                value={identifier}
                onChange={(e) => {
                  setIdentifier(e.target.value);
                  setErrorCode("");
                }}
              />
            </div>

            <div className="form-field">
              <label htmlFor="login-password">{pl.passwordLabel}</label>
              <input
                id="login-password"
                type="password"
                placeholder={pl.passwordPlaceholder}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setErrorCode("");
                }}
              />
            </div>

            <div
              className="form-actions"
              style={{ justifyContent: "space-between" }}
            >
              <Link to="/portal/register" className="text-button">
                {pl.needAccount}
              </Link>
              <button type="submit" className="primary-button">
                <LogIn size={16} />
                <span>{pl.loginBtn}</span>
              </button>
            </div>
          </form>

          <div className="demo-login-box">
            <p className="eyebrow" style={{ marginBottom: 10 }}>
              {pl.quickSignIn}
            </p>
            <div className="demo-accounts-grid">
              {artisans.map((artisan) => {
                const displayName = field(artisan, "fullName");
                const sub = artisan.craftSpecialization
                  ? cat(artisan.craftSpecialization)
                  : field(artisan, "location");
                return (
                  <button
                    key={artisan.id}
                    type="button"
                    className="demo-account-btn"
                    onClick={() => handleQuickLogin(artisan.id)}
                  >
                    <div className="demo-account-avatar">
                      {artisan.profilePhoto ? (
                        <img src={artisan.profilePhoto} alt={displayName} />
                      ) : (
                        <User size={15} />
                      )}
                    </div>
                    <div>
                      <strong>{displayName}</strong>
                      <span>
                        {artisan.id} · {sub} ({statusLabel(artisan.status)})
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default PortalLogin;
