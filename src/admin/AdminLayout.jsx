import { useState } from "react";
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
  Menu,
  X,
} from "lucide-react";
import { getRequests, resetDemoData } from "../data/artisanStore";
import LanguageSwitcher from "../components/LanguageSwitcher";
import { useLanguage } from "../i18n/LanguageContext";

const SIDEBAR_STORAGE_KEY = "artisan-story-admin-sidebar-collapsed";

function AdminLayout({ breadcrumb, children, onDataReset }) {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const al = t.adminLayout;
  const c = t.common;
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => {
    try {
      return localStorage.getItem(SIDEBAR_STORAGE_KEY) === "true";
    } catch {
      return false;
    }
  });

  const pendingCount = getRequests().filter(
    (r) => r.status === "Pending"
  ).length;

  const toggleSidebar = () => {
    const nextCollapsed = !sidebarCollapsed;
    localStorage.setItem(SIDEBAR_STORAGE_KEY, String(nextCollapsed));
    setSidebarCollapsed(nextCollapsed);
  };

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
    <div className={`app-layout ${sidebarCollapsed ? "sidebar-collapsed" : ""}`}>
      <aside className="sidebar no-print">
        <div className="sidebar-header">
          <Link
            to="/admin"
            className="brand"
            title={`${c.brandTop} ${c.brandBottom}`}
          >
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

          <button
            type="button"
            className="sidebar-toggle"
            onClick={toggleSidebar}
            aria-label={
              sidebarCollapsed
                ? al.expandSidebar || "Expand sidebar"
                : al.collapseSidebar || "Collapse sidebar"
            }
            aria-expanded={!sidebarCollapsed}
            aria-controls="admin-navigation"
            title={
              sidebarCollapsed
                ? al.expandSidebar || "Expand sidebar"
                : al.collapseSidebar || "Collapse sidebar"
            }
          >
            {sidebarCollapsed ? <Menu size={21} /> : <X size={20} />}
          </button>
        </div>

        <div className="sidebar-section">
          <p className="sidebar-label">{al.sectionLabel}</p>

          <nav className="navigation" id="admin-navigation">
            <NavLink
              to="/admin"
              end
              aria-label={al.dashboard}
              title={al.dashboard}
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              <LayoutDashboard size={19} />
              <span>{al.dashboard}</span>
            </NavLink>

            <NavLink
              to="/admin/analytics"
              aria-label={al.analysis || "Analysis"}
              title={al.analysis || "Analysis"}
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              <BarChart3 size={19} />
              <span>{al.analysis || "Analysis"}</span>
            </NavLink>

            <NavLink
              to="/admin/artisans"
              aria-label={al.artisans}
              title={al.artisans}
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
              aria-label={al.approvals}
              title={al.approvals}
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
              aria-label={al.addArtisan}
              title={al.addArtisan}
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
          <Link
            to="/portal"
            className="nav-link"
            aria-label={al.artisanPortal}
            title={al.artisanPortal}
          >
            <ArrowLeftRight size={19} />
            <span>{al.artisanPortal}</span>
          </Link>

          <button
            type="button"
            onClick={handleResetDemo}
            className="nav-link nav-button"
            aria-label={al.resetDemo}
            title={al.resetDemo}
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
