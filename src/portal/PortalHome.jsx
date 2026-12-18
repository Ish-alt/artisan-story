import { Link } from "react-router-dom";
import {
  Leaf,
  ArrowRight,
  UserPlus,
  LogIn,
  QrCode,
  ShieldCheck,
  Sparkles,
  BookOpen,
} from "lucide-react";
import LanguageSwitcher from "../components/LanguageSwitcher";
import { useLanguage } from "../i18n/LanguageContext";

function PortalHome() {
  const { t } = useLanguage();
  const h = t.portalHome;
  const c = t.common;

  return (
    <div className="landing-shell">
      <header className="landing-header">
        <Link to="/portal" className="portal-brand">
          <div
            className="brand-icon"
            style={{ width: 38, height: 38 }}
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
          <Link to="/portal/login" className="secondary-button">
            <LogIn size={15} />
            <span>{h.login}</span>
          </Link>
          <Link to="/portal/register" className="primary-button">
            <UserPlus size={15} />
            <span>{h.register}</span>
          </Link>
          <Link to="/admin" className="ghost-button">
            {h.admin}
          </Link>
        </div>
      </header>

      <main className="landing-main">
        <section className="landing-hero">
          <div className="landing-badge">
            <Sparkles size={13} />
            <span>{h.badge}</span>
          </div>

          <h1 className="landing-title">
            {h.heroLine1}
            <br />
            {h.heroLine2}
          </h1>

          <p className="landing-subtitle">{h.heroSub}</p>

          <div className="landing-cta-group">
            <Link to="/portal/register" className="primary-button landing-cta">
              <UserPlus size={17} />
              <span>{h.registerCta}</span>
              <ArrowRight size={16} />
            </Link>

            <Link to="/portal/login" className="secondary-button landing-cta">
              <LogIn size={17} />
              <span>{h.loginCta}</span>
            </Link>
          </div>
        </section>

        <section className="landing-steps-section">
          <div className="landing-section-head">
            <p className="eyebrow">{h.howEyebrow}</p>
            <h2>{h.howTitle}</h2>
          </div>

          <div className="landing-cards-grid">
            <article className="landing-info-card">
              <div className="stat-icon terracotta-icon">
                <UserPlus size={20} />
              </div>
              <span className="step-num">{h.step1Label}</span>
              <h3>{h.step1Title}</h3>
              <p>{h.step1Desc}</p>
            </article>

            <article className="landing-info-card">
              <div className="stat-icon brown-icon">
                <BookOpen size={20} />
              </div>
              <span className="step-num">{h.step2Label}</span>
              <h3>{h.step2Title}</h3>
              <p>{h.step2Desc}</p>
            </article>

            <article className="landing-info-card">
              <div className="stat-icon olive-icon">
                <QrCode size={20} />
              </div>
              <span className="step-num">{h.step3Label}</span>
              <h3>{h.step3Title}</h3>
              <p>{h.step3Desc}</p>
            </article>
          </div>
        </section>

        <section className="landing-value-band">
          <div className="value-band-item">
            <ShieldCheck size={22} color="var(--palette-deep-ocean)" />
            <div>
              <strong>{h.val1Title}</strong>
              <p>{h.val1Desc}</p>
            </div>
          </div>
          <div className="value-band-item">
            <QrCode size={22} color="var(--palette-teal)" />
            <div>
              <strong>{h.val2Title}</strong>
              <p>{h.val2Desc}</p>
            </div>
          </div>
          <div className="value-band-item">
            <Leaf size={22} color="var(--palette-aqua)" />
            <div>
              <strong>{h.val3Title}</strong>
              <p>{h.val3Desc}</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="landing-footer">
        <span>{h.footerLeft}</span>
        <div className="story-footer-links">
          <Link to="/portal/login">{h.footerLogin}</Link>
          <span>·</span>
          <Link to="/portal/register">{h.register}</Link>
          <span>·</span>
          <Link to="/admin">{h.admin}</Link>
        </div>
      </footer>
    </div>
  );
}

export default PortalHome;
