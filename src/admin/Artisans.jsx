import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Plus,
  Search,
  MapPin,
  User,
  Package,
  ArrowRight,
} from "lucide-react";
import AdminLayout from "./AdminLayout";
import { getArtisans, getProducts, getItems } from "../data/artisanStore";
import { useLanguage } from "../i18n/LanguageContext";

function Artisans() {
  const navigate = useNavigate();
  const { t, cat, statusLabel, field } = useLanguage();
  const aa = t.adminArtisans;
  const c = t.common;

  const [artisans, setArtisans] = useState(() => getArtisans());
  const [products, setProducts] = useState(() => getProducts());
  const [items, setItems] = useState(() => getItems());
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const reload = () => {
    setArtisans(getArtisans());
    setProducts(getProducts());
    setItems(getItems());
  };

  const filtered = artisans.filter((a) => {
    if (statusFilter !== "All" && a.status !== statusFilter) return false;
    const q = search.trim().toLowerCase();
    if (!q) return true;
    const artisanProducts = products
      .filter((p) => p.artisanId === a.id)
      .map((p) => `${p.name || ""} ${p.nameAm || ""}`.toLowerCase())
      .join(" ");
    return (
      a.id.toLowerCase().includes(q) ||
      (a.firstName || "").toLowerCase().includes(q) ||
      (a.firstNameAm || "").toLowerCase().includes(q) ||
      (a.lastName || "").toLowerCase().includes(q) ||
      (a.lastNameAm || "").toLowerCase().includes(q) ||
      (a.fullName || "").toLowerCase().includes(q) ||
      (a.fullNameAm || "").toLowerCase().includes(q) ||
      (a.location || "").toLowerCase().includes(q) ||
      (a.locationAm || "").toLowerCase().includes(q) ||
      (a.craftSpecialization || "").toLowerCase().includes(q) ||
      artisanProducts.includes(q)
    );
  });

  const getStatusClass = (status) => {
    if (status === "Approved") return "registered";
    if (status === "Rejected") return "rejected";
    return "pending";
  };

  return (
    <AdminLayout breadcrumb={t.adminLayout.artisans} onDataReset={reload}>
      <section className="welcome-section">
        <div>
          <p className="eyebrow">{aa.eyebrow}</p>
          <h1>{aa.title}</h1>
          <p className="welcome-description">{aa.subtitle}</p>
        </div>

        <Link to="/admin/artisans/new" className="primary-button">
          <Plus size={18} />
          <span>{aa.addArtisan}</span>
        </Link>
      </section>

      <div className="content-card">
        <div className="toolbar-row">
          <div className="search-input-wrap">
            <Search size={16} />
            <input
              type="text"
              placeholder={aa.searchPlaceholder}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="chip-row">
            {["All", "Approved", "Pending", "Rejected"].map((st) => (
              <button
                key={st}
                type="button"
                className={`chip-btn ${statusFilter === st ? "active" : ""}`}
                onClick={() => setStatusFilter(st)}
              >
                {statusLabel(st)}
              </button>
            ))}
          </div>

          <span className="result-count">
            {filtered.length} {aa.ofLabel} {artisans.length} {aa.artisansLabel}
          </span>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>{aa.colId}</th>
                <th>{aa.colFirst}</th>
                <th>{aa.colLast}</th>
                <th>{aa.colLocation}</th>
                <th>{aa.colProducts}</th>
                <th>{aa.colItems}</th>
                <th>{aa.colStatus}</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((artisan) => {
                const artisanProducts = products.filter(
                  (p) => p.artisanId === artisan.id
                );
                const artisanItems = items.filter(
                  (i) => i.artisanId === artisan.id
                );
                const productNamesPreview =
                  artisanProducts.length > 0
                    ? artisanProducts.map((p) => field(p, "name")).join(", ")
                    : aa.noProducts;

                return (
                  <tr
                    key={artisan.id}
                    className="clickable-row"
                    onClick={() => navigate(`/admin/artisans/${artisan.id}`)}
                  >
                    <td>
                      <div className="product-cell">
                        <div className="product-thumbnail">
                          {artisan.profilePhoto ? (
                            <img
                              src={artisan.profilePhoto}
                              alt={field(artisan, "fullName")}
                            />
                          ) : (
                            <User size={16} />
                          )}
                        </div>
                        <div>
                          <strong>{artisan.id}</strong>
                          <span>{statusLabel(artisan.registrationSource)}</span>
                        </div>
                      </div>
                    </td>

                    <td>
                      <strong className="table-primary-text">
                        {field(artisan, "firstName")}
                      </strong>
                    </td>

                    <td>
                      <strong className="table-primary-text">
                        {field(artisan, "lastName")}
                      </strong>
                    </td>

                    <td>
                      <div className="artisan-cell">
                        <strong>
                          {artisan.craftSpecialization
                            ? cat(artisan.craftSpecialization)
                            : artisanProducts.length > 0
                            ? [
                                ...new Set(
                                  artisanProducts.map((p) => cat(p.category))
                                ),
                              ].join(", ")
                            : c.multiCraft}
                        </strong>
                        <span>
                          <MapPin size={11} /> {field(artisan, "location")}
                        </span>
                      </div>
                    </td>

                    <td>
                      <div className="artisan-cell">
                        <strong>
                          <Package
                            size={12}
                            style={{ verticalAlign: "middle" }}
                          />{" "}
                          {artisanProducts.length}{" "}
                          {artisanProducts.length === 1
                            ? c.product
                            : c.products}
                        </strong>
                        <span
                          className="truncate-cell"
                          title={productNamesPreview}
                        >
                          {productNamesPreview}
                        </span>
                      </div>
                    </td>

                    <td>{artisanItems.length}</td>

                    <td>
                      <span
                        className={`status ${getStatusClass(artisan.status)}`}
                      >
                        {statusLabel(artisan.status)}
                      </span>
                    </td>

                    <td>
                      <span className="text-button">
                        <span>{aa.inspect}</span>
                        <ArrowRight size={14} />
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}

export default Artisans;
