import { Link } from "react-router-dom";
import {
  Package,
  QrCode,
  ShieldCheck,
  PlusSquare,
  ArrowRight,
  Clock,
} from "lucide-react";
import PortalLayout from "./PortalLayout";
import { useLanguage } from "../i18n/LanguageContext";
import {
  getCurrentPortalArtisan,
  getProductsByArtisan,
  getItemsByArtisan,
  getItemsByProduct,
  getRequests,
} from "../data/artisanStore";

function PortalDashboard() {
  const { t, cat, statusLabel, field } = useLanguage();
  const pd = t.portalDashboard;

  const artisan = getCurrentPortalArtisan();
  const products = artisan ? getProductsByArtisan(artisan.id) : [];
  const items = artisan ? getItemsByArtisan(artisan.id) : [];
  const myRequests = artisan
    ? getRequests().filter((r) => r.artisanId === artisan.id)
    : [];
  const pendingRequests = myRequests.filter(
    (r) => r.status === "Pending"
  ).length;

  const maxProductItems = Math.max(
    1,
    ...products.map((p) => getItemsByProduct(p.id).length)
  );

  return (
    <PortalLayout breadcrumb={t.portalLayout.dashboard}>
      <section className="welcome-section">
        <div>
          <p className="eyebrow">{pd.eyebrow}</p>
          <h1>
            {pd.welcomeBack} {field(artisan, "firstName")} <span>✦</span>
          </h1>
          <p className="welcome-description">{pd.subtitle}</p>
        </div>

        <Link to="/portal/create" className="primary-button">
          <PlusSquare size={17} />
          <span>{pd.addNewProduct}</span>
        </Link>
      </section>

      {artisan?.status === "Pending" && (
        <div className="form-alert pending-banner" style={{ marginBottom: 20 }}>
          <Clock size={16} />
          <span>
            {pd.pendingBanner1}
            {artisan.registrationNumber}
            {pd.pendingBanner2}
          </span>
        </div>
      )}

      <section className="stats-grid">
        <div className="stat-card">
          <div className="stat-top">
            <span>{pd.statProducts}</span>
            <div className="stat-icon terracotta-icon">
              <Package size={20} />
            </div>
          </div>
          <h2>{products.length}</h2>
          <p>{pd.statDesigns}</p>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <span>{pd.statItems}</span>
            <div className="stat-icon olive-icon">
              <QrCode size={20} />
            </div>
          </div>
          <h2>{items.length}</h2>
          <p>{pd.statQrGen}</p>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <span>{pd.statStatus}</span>
            <div className="stat-icon brown-icon">
              <ShieldCheck size={20} />
            </div>
          </div>
          <h2 style={{ fontSize: 22 }}>{statusLabel(artisan?.status)}</h2>
          <p>
            {pendingRequests}{" "}
            {pendingRequests === 1
              ? pd.pendingReqSingular
              : pd.pendingReqPlural}
          </p>
        </div>
      </section>

      <section className="dashboard-grid">
        <div className="content-card">
          <div className="card-heading">
            <div>
              <h3>{pd.breakdownTitle}</h3>
              <p>{pd.breakdownSub}</p>
            </div>
            <Link to="/portal/products" className="text-button">
              {pd.manageProducts} <ArrowRight size={15} />
            </Link>
          </div>

          {products.length === 0 ? (
            <div className="empty-state-card">
              <p>{pd.emptyProducts}</p>
              <Link to="/portal/create" className="primary-button">
                {pd.createFirstProduct}
              </Link>
            </div>
          ) : (
            <div className="breakdown-list">
              {products.map((product) => {
                const count = getItemsByProduct(product.id).length;
                return (
                  <div key={product.id} className="breakdown-row">
                    <div className="breakdown-label-row">
                      <Link
                        to={`/portal/products/${product.id}`}
                        className="text-button"
                        style={{ color: "var(--palette-deep-ocean)", fontSize: 13 }}
                      >
                        <strong>
                          {product.id} · {field(product, "name")}
                        </strong>
                      </Link>
                      <span>
                        {count} {pd.made} ({cat(product.category)})
                      </span>
                    </div>
                    <div className="progress-track">
                      <div
                        className="progress-fill"
                        style={{
                          width: `${Math.max(
                            10,
                            Math.round((count / maxProductItems) * 100)
                          )}%`,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="content-card">
          <div className="card-heading">
            <div>
              <h3>{pd.requestsTitle}</h3>
              <p>{pd.requestsSub}</p>
            </div>
          </div>

          {myRequests.length === 0 ? (
            <p className="muted-copy">{pd.noRequests}</p>
          ) : (
            <div className="activity-list">
              {myRequests.map((req) => (
                <div key={req.id} className="activity-item">
                  <div style={{ width: "100%" }}>
                    <div className="pill-row" style={{ marginBottom: 6 }}>
                      <span className="cat-pill">{statusLabel(req.type)}</span>
                      <span
                        className={`status ${
                          req.status === "Approved"
                            ? "registered"
                            : req.status === "Rejected"
                            ? "rejected"
                            : "pending"
                        }`}
                      >
                        {statusLabel(req.status)}
                      </span>
                    </div>
                    <strong>{field(req, "title")}</strong>
                    {(req.reviewNote || req.reviewNoteAm) && (
                      <p>
                        {pd.notePrefix} {field(req, "reviewNote")}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </PortalLayout>
  );
}

export default PortalDashboard;
