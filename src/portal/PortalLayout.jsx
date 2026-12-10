import { Link, NavLink, Navigate, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  PlusSquare,
  UserCircle,
  LogOut,
  Leaf,
  User,
} from "lucide-react";
import {
  getCurrentPortalArtisan,
  logoutPortal,
} from "../data/artisanStore";
import LanguageSwitcher from "../components/LanguageSwitcher";
import { useLanguage } from "../i18n/LanguageContext";

function PortalLayout({ breadcrumb, children }) {
  const navigate = useNavigate();
  const { t, cat, statusLabel, field } = useLanguage();
  const pl = t.portalLayout;
  const c = t.common;

  const artisan = getCurrentPortalArtisan();

  if (!artisan) {
    return <Navigate to="/portal/login" replace />;
  }

  const handleLogout = () => {
    logoutPortal();
    navigate("/portal");
  };

  const displayName = field(artisan, "fullName");
  const displayFirst = field(artisan, "firstName");
  const displayLast = field(artisan, "lastName");
  const initials = `${artisan.firstName?.[0] || ""}${
    artisan.lastName?.[0] || ""
  }`.toUpperCase();

  const subtitleInfo = artisan.craftSpecialization
    ? cat(artisan.craftSpecialization)
    : field(artisan, "location");

  return (
    <div className="app-layout">
      <aside className="sidebar no-print">
        <Link to="/portal" className="brand">
          <div className="brand-icon">
            <Leaf size={23} />
          </div>

          <div>
            <h2>
              {c.brandTop}
              <span>{c.brandBottom}</span>
            </h2>
            <p>{pl.subtitle}</p>
          </div>
        </Link>

        <div className="sidebar-section">
          <p className="sidebar-label">{pl.sectionLabel}</p>

          <nav className="navigation">
            <NavLink
              to="/portal/dashboard"
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              <LayoutDashboard size={19} />
              <span>{pl.dashboard}</span>
            </NavLink>

            <NavLink
              to="/portal/products"
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              <Package size={19} />
              <span>{pl.products}</span>
            </NavLink>

            <NavLink
              to="/portal/create"
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              <PlusSquare size={19} />
              <span>{pl.createProduct}</span>
            </NavLink>

            <NavLink
              to="/portal/profile"
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              <UserCircle size={19} />
              <span>{pl.profile}</span>
            </NavLink>
          </nav>
        </div>

        <div className="sidebar-bottom">
          <button
            type="button"
            onClick={handleLogout}
            className="nav-link nav-button"
          >
            <LogOut size={18} />
            <span>{pl.logout}</span>
          </button>

          <div className="sidebar-profile">
            <div className="profile-avatar">
              {artisan.profilePhoto ? (
                <img
                  src={artisan.profilePhoto}
                  alt={displayName}
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: "50%",
                    objectFit: "cover",
                  }}
                />
              ) : (
                initials || <User size={14} />
              )}
            </div>
            <div className="profile-info">
              <strong>
                {displayFirst} {displayLast}
              </strong>
              <span>
                {artisan.id} · {subtitleInfo}
              </span>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar no-print">
          <div className="breadcrumb">
            <span>{pl.breadcrumbRoot}</span>
            <span>/</span>
            <strong>{breadcrumb || pl.dashboard}</strong>
          </div>

          <div className="topbar-actions">
            <LanguageSwitcher compact />

            <span
              className={`status ${
                artisan.status === "Approved"
                  ? "registered"
                  : artisan.status === "Rejected"
                  ? "rejected"
                  : "pending"
              }`}
            >
              {pl.accountLabel} {statusLabel(artisan.status)}
            </span>

            <div className="topbar-divider" />

            <div className="topbar-user">
              <div className="profile-avatar">{initials || "AR"}</div>
              <span>{displayName}</span>
            </div>
          </div>
        </header>

        <div className="dashboard-content">
          {children}

          <footer className="dashboard-footer no-print">
            <span>{pl.footerLeft}</span>
            <span>
              {pl.artisanIdPrefix} {artisan.id}
            </span>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default PortalLayout;
