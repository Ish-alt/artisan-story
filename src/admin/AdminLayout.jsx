import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  BarChart3,
  Users,
  ClipboardCheck,
  UserPlus,
  Leaf,
  Bell,
  ArrowLeftRight,
  RotateCcw,
} from "lucide-react";
import { getRequests, resetDemoData } from "../data/artisanStore";
import LanguageSwitcher from "../components/LanguageSwitcher";
import { useLanguage } from "../i18n/LanguageContext";

function AdminLayout({ breadcrumb, children, onDataReset }) {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const al = t.adminLayout;
  const c = t.common;

  const pendingCount = getRequests().filter(
    (r) => r.status === "Pending"
  ).length;

  const handleResetDemo = () => {
    if (window.confirm(al.resetConfirm)) {
      resetDemoData();
      if (onDataReset) {
        onDataReset();
      } else {
        navigate(0);
      }
    }
  };

  return (
    <div className="app-layout">
      <aside className="sidebar no-print">
        <Link to="/admin" className="brand">
          <div className="brand-icon">
            <Leaf size={23} />
          </div>

          <div>
            <h2>
              {c.brandTop}
              <span>{c.brandBottom}</span>
            </h2>
            <p>{al.subtitle}</p>
          </div>
        </Link>

        <div className="sidebar-section">
          <p className="sidebar-label">{al.sectionLabel}</p>

          <nav className="navigation">
            <NavLink
              to="/admin"
              end
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              <LayoutDashboard size={19} />
              <span>{al.dashboard}</span>
            </NavLink>

            <NavLink
              to="/admin/analytics"
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              <BarChart3 size={19} />
              <span>{al.analysis || "Analysis"}</span>
            </NavLink>

            <NavLink
              to="/admin/artisans"
              className={({ isActive }) => {
                // Keep Artisans active on /admin/artisans/:id, but NOT on /admin/artisans/new
                const path = window.location.pathname;
                const active =
                  isActive && !path.startsWith("/admin/artisans/new");
                return `nav-link ${active ? "active" : ""}`;
              }}
            >
              <Users size={19} />
              <span>{al.artisans}</span>
            </NavLink>

            <NavLink
              to="/admin/approvals"
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              <ClipboardCheck size={19} />
              <span>
                {al.approvals}
                {pendingCount > 0 ? ` (${pendingCount})` : ""}
              </span>
            </NavLink>

            <NavLink
              to="/admin/artisans/new"
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              <UserPlus size={19} />
              <span>{al.addArtisan}</span>
            </NavLink>
          </nav>
        </div>

        <div className="sidebar-bottom">
          <Link to="/portal" className="nav-link">
            <ArrowLeftRight size={19} />
            <span>{al.artisanPortal}</span>
          </Link>

          <button
            type="button"
            onClick={handleResetDemo}
            className="nav-link nav-button"
          >
            <RotateCcw size={18} />
            <span>{al.resetDemo}</span>
          </button>

          <div className="sidebar-profile">
            <div className="profile-avatar">ET</div>
            <div className="profile-info">
              <strong>{al.staffName}</strong>
              <span>{al.workspace}</span>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar no-print">
          <div className="breadcrumb">
            <span>{al.breadcrumbRoot}</span>
            <span>/</span>
            <strong>{breadcrumb || al.dashboard}</strong>
          </div>

          <div className="topbar-actions">
            <LanguageSwitcher compact />

            <Link
              to="/portal"
              className="secondary-button small-btn"
              title={al.artisanPortal}
            >
              <ArrowLeftRight size={14} />
              <span>{al.artisanPortal}</span>
            </Link>

            <Link
              to="/admin/approvals"
              className="icon-button notification-button"
              aria-label={al.approvals}
              title={`${pendingCount}`}
            >
              <Bell size={19} />
              {pendingCount > 0 && <span className="notification-dot" />}
            </Link>

            <div className="topbar-divider" />

            <div className="topbar-user">
              <div className="profile-avatar">ET</div>
              <span>{al.adminLabel}</span>
            </div>
          </div>
        </header>

        <div className="dashboard-content">
          {children}

          <footer className="dashboard-footer no-print">
            <span>{al.footerLeft}</span>
            <span>{al.footerRight}</span>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default AdminLayout;
