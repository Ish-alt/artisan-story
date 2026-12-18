import { Link, useLocation } from "react-router-dom";
import { Leaf, Shield, QrCode } from "lucide-react";

function PortalHeader() {
  const { pathname } = useLocation();

  return (
    <header className="portal-header">
      <Link to="/portal" className="portal-brand">
        <Leaf size={26} color="var(--palette-deep-ocean)" />
        <strong>
          artisan<span>story</span>
        </strong>
      </Link>

      <nav className="portal-nav">
        <Link
          to="/portal"
          className={`portal-nav-link ${pathname === "/portal" ? "active" : ""}`}
        >
          Overview
        </Link>
        <Link
          to="/portal/register"
          className={`portal-nav-link ${
            pathname === "/portal/register" ? "active" : ""
          }`}
        >
          Register
        </Link>
        <Link
          to="/portal/status"
          className={`portal-nav-link ${
            pathname === "/portal/status" ? "active" : ""
          }`}
        >
          Artisan Workspace
        </Link>
        <Link
          to="/story/ITM-001"
          className="portal-nav-link"
        >
          <QrCode size={14} />
          <span>Sample Story</span>
        </Link>
        <Link to="/admin" className="portal-admin-pill">
          <Shield size={14} />
          <span>ETTE Admin</span>
        </Link>
      </nav>
    </header>
  );
}

export default PortalHeader;
