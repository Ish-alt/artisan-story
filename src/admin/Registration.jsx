import { useState } from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle2,
  XCircle,
  MapPin,
  UserPlus,
  ExternalLink,
  Clock,
} from "lucide-react";
import AdminLayout from "./AdminLayout";
import {
  getRequests,
  getArtisanById,
  reviewRequest,
} from "../data/artisanStore";
import { useLanguage } from "../i18n/LanguageContext";

function Registration() {
  const { t, cat, statusLabel, field } = useLanguage();
  const ap = t.adminApprovals;

  const [requests, setRequests] = useState(() => getRequests());
  const [filter, setFilter] = useState("Pending"); // Pending | Approved | Rejected | All
  const [notes, setNotes] = useState({});

  const reload = () => setRequests(getRequests());

  const handleDecision = (requestId, decision) => {
    reviewRequest(requestId, decision, notes[requestId] || "");
    reload();
  };

  const pendingCount = requests.filter((r) => r.status === "Pending").length;
  const filtered = requests.filter((r) =>
    filter === "All" ? true : r.status === filter
  );

  const getStatusClass = (status) => {
    if (status === "Approved") return "registered";
    if (status === "Rejected") return "rejected";
    return "pending";
  };

  return (
    <AdminLayout breadcrumb={t.adminLayout.approvals} onDataReset={reload}>
      <section className="welcome-section">
        <div>
          <p className="eyebrow">{ap.eyebrow}</p>
          <h1>{ap.title}</h1>
          <p className="welcome-description">{ap.subtitle}</p>
        </div>

        <Link to="/admin/artisans/new" className="primary-button">
          <UserPlus size={17} />
          <span>{ap.addDirectly}</span>
        </Link>
      </section>

      <div className="content-card">
        <div className="toolbar-row">
          <div className="chip-row">
            {["Pending", "Approved", "Rejected", "All"].map((tab) => (
              <button
                key={tab}
                type="button"
                className={`chip-btn ${filter === tab ? "active" : ""}`}
                onClick={() => setFilter(tab)}
              >
                {statusLabel(tab)}
                {tab === "Pending" ? ` (${pendingCount})` : ""}
              </button>
            ))}
          </div>
          <span className="result-count">
            {filtered.length} {ap.requestsCount}
          </span>
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state-card">
            <Clock size={28} color="var(--color-ocean-muted)" />
            <h3>{ap.emptyTitle}</h3>
            <p>{ap.emptySub}</p>
          </div>
        ) : (
          <div className="registration-cards-list">
            {filtered.map((req) => {
              const artisan = getArtisanById(req.artisanId);
              return (
                <div key={req.id} className="registration-review-card">
                  <div className="reg-review-main">
                    <div className="pill-row">
                      <span className="id-pill">{req.id}</span>
                      <span className="cat-pill">{statusLabel(req.type)}</span>
                      <span className={`status ${getStatusClass(req.status)}`}>
                        {statusLabel(req.status)}
                      </span>
                      {artisan && (
                        <span className="source-pill">{artisan.id}</span>
                      )}
                    </div>

                    <h3>{field(req, "title")}</h3>

                    {artisan && (
                      <p className="reg-meta-line">
                        <span>{field(artisan, "fullName")}</span>
                        {artisan.craftSpecialization
                          ? ` · ${cat(artisan.craftSpecialization)}`
                          : ""}{" "}
                        ·{" "}
                        <span>
                          <MapPin size={12} /> {field(artisan, "location")}
                        </span>
                        {artisan.contactInfo ? ` · ${artisan.contactInfo}` : ""}
                      </p>
                    )}

                    <p className="reg-story-excerpt">{field(req, "details")}</p>

                    {req.status === "Pending" ? (
                      <div className="review-note-row">
                        <input
                          type="text"
                          placeholder={ap.notePlaceholder}
                          value={notes[req.id] || ""}
                          onChange={(e) =>
                            setNotes((prev) => ({
                              ...prev,
                              [req.id]: e.target.value,
                            }))
                          }
                        />
                      </div>
                    ) : (
                      (req.reviewNote || req.reviewNoteAm) && (
                        <p className="field-hint" style={{ marginTop: 8 }}>
                          {ap.reviewedNote} {field(req, "reviewNote")}
                        </p>
                      )
                    )}
                  </div>

                  <div className="reg-review-actions">
                    {req.status === "Pending" && (
                      <>
                        <button
                          type="button"
                          className="primary-button small-btn"
                          onClick={() => handleDecision(req.id, "Approved")}
                        >
                          <CheckCircle2 size={14} />
                          <span>{ap.approve}</span>
                        </button>
                        <button
                          type="button"
                          className="danger-button small-btn"
                          onClick={() => handleDecision(req.id, "Rejected")}
                        >
                          <XCircle size={14} />
                          <span>{ap.reject}</span>
                        </button>
                      </>
                    )}

                    {artisan && (
                      <Link
                        to={`/admin/artisans/${artisan.id}`}
                        className="secondary-button small-btn"
                      >
                        <ExternalLink size={14} />
                        <span>{ap.viewProfile}</span>
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}

export default Registration;
