import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Search,
  MapPin,
  Phone,
  Edit3,
  PackagePlus,
  QrCode,
  Plus,
  ExternalLink,
  User,
  CheckCircle2,
} from "lucide-react";
import PortalHeader from "./PortalHeader";
import ArtisanRegistrationForm from "../components/ArtisanRegistrationForm";
import ProductRegistrationForm from "../components/ProductRegistrationForm";
import QRCodeCard from "../components/QRCodeCard";
import {
  getArtisans,
  getArtisanById,
  findArtisansByQuery,
  updateArtisan,
  getProductsByArtisan,
  createProduct,
  getItemsByProduct,
  addItemsToProduct,
} from "../data/artisanStore";

function RegistrationStatus() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialId = searchParams.get("id") || "";

  const [artisans, setArtisans] = useState(() => getArtisans());
  const [query, setQuery] = useState(initialId);
  const [selectedArtisanId, setSelectedArtisanId] = useState(
    initialId || artisans[0]?.id || ""
  );
  const [activeTab, setActiveTab] = useState("products"); // "products" | "add-product" | "edit-profile"
  const [notice, setNotice] = useState("");

  const refreshStore = () => {
    setArtisans(getArtisans());
  };

  const selectedArtisan =
    getArtisanById(selectedArtisanId) ||
    (artisans.length > 0 ? artisans[0] : null);

  const artisanProducts = selectedArtisan
    ? getProductsByArtisan(selectedArtisan.id)
    : [];

  const handleLookup = (event) => {
    event.preventDefault();
    const matches = findArtisansByQuery(query);
    if (matches.length > 0) {
      setSelectedArtisanId(matches[0].id);
      setSearchParams({ id: matches[0].id });
      setNotice("");
    } else {
      setNotice(
        `No artisan found matching "${query}". Try an Artisan ID like ART-001, a registration number, or a name.`
      );
    }
  };

  const handleSelectArtisan = (id) => {
    setSelectedArtisanId(id);
    setSearchParams({ id });
    setActiveTab("products");
    setNotice("");
  };

  const handleProfileUpdate = (formData) => {
    if (!selectedArtisan) return;
    updateArtisan(selectedArtisan.id, formData);
    refreshStore();
    setActiveTab("products");
    setNotice("Profile changes saved.");
  };

  const handleCreateProduct = (formData) => {
    const { product, items } = createProduct(
      { ...formData, artisanId: selectedArtisan.id },
      formData.quantity
    );
    refreshStore();
    setActiveTab("products");
    setNotice(
      `Registered ${product.id} (${product.name}) with ${items.length} unique QR item${
        items.length === 1 ? "" : "s"
      }.`
    );
  };

  const handleAddMoreItems = (productId) => {
    const created = addItemsToProduct(productId, 1);
    refreshStore();
    if (created[0]) {
      setNotice(`Generated new individual item ${created[0].id} with QR code.`);
    }
  };

  return (
    <div className="portal-shell">
      <PortalHeader />

      <main className="portal-workspace-container">
        <div className="workspace-header-card">
          <div>
            <p className="eyebrow">ARTISAN PORTAL · WORKSPACE &amp; STATUS</p>
            <h1>Manage your craft profile, products &amp; QR codes</h1>
            <p className="muted-copy">
              Look up your registration by Artisan ID, reference number, or
              name—or pick an artisan profile below to demonstrate Workflow A.
            </p>
          </div>

          <form className="lookup-bar" onSubmit={handleLookup}>
            <div className="search-input-wrap">
              <Search size={16} />
              <input
                type="text"
                placeholder="Search ID (e.g. ART-001), REG-#, or name..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <button type="submit" className="primary-button">
              Find profile
            </button>
          </form>

          <div className="quick-switcher">
            <span>Registered artisans:</span>
            <div className="chip-row">
              {artisans.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  className={`chip-btn ${
                    selectedArtisan?.id === a.id ? "active" : ""
                  }`}
                  onClick={() => handleSelectArtisan(a.id)}
                >
                  {a.id} · {a.fullName}
                </button>
              ))}
            </div>
          </div>
        </div>

        {notice && (
          <div className="form-alert success">
            <CheckCircle2 size={16} />
            <span>{notice}</span>
          </div>
        )}

        {selectedArtisan ? (
          <div className="workspace-grid">
            {/* Artisan Summary Card */}
            <aside className="content-card artisan-summary-card">
              <div className="artisan-summary-top">
                <div className="artisan-portrait-lg">
                  {selectedArtisan.profilePhoto ? (
                    <img
                      src={selectedArtisan.profilePhoto}
                      alt={selectedArtisan.fullName}
                    />
                  ) : (
                    <User size={34} />
                  )}
                </div>

                <div>
                  <div className="pill-row">
                    <span className="id-pill">{selectedArtisan.id}</span>
                    <span
                      className={`status ${
                        selectedArtisan.status === "Pending"
                          ? "pending"
                          : "registered"
                      }`}
                    >
                      {selectedArtisan.status}
                    </span>
                  </div>
                  <h2>{selectedArtisan.fullName}</h2>
                  {selectedArtisan.craftSpecialization && (
                    <p className="craft-tag">
                      {selectedArtisan.craftSpecialization}
                    </p>
                  )}
                </div>
              </div>

              <div className="artisan-meta-list">
                <div>
                  <MapPin size={14} />
                  <span>{selectedArtisan.location}</span>
                </div>
                {selectedArtisan.contactInfo && (
                  <div>
                    <Phone size={14} />
                    <span>{selectedArtisan.contactInfo}</span>
                  </div>
                )}
                <div>
                  <span className="meta-label">Reference:</span>
                  <span>{selectedArtisan.registrationNumber}</span>
                </div>
                <div>
                  <span className="meta-label">Registered via:</span>
                  <span>{selectedArtisan.registrationSource}</span>
                </div>
              </div>

              {(selectedArtisan.personalStory ||
                artisanProducts.find((p) => p.personalStory)?.personalStory) && (
                <div className="artisan-story-preview">
                  <h4>Craft story</h4>
                  <p>
                    {selectedArtisan.personalStory ||
                      artisanProducts.find((p) => p.personalStory)?.personalStory}
                  </p>
                </div>
              )}

              <div className="artisan-sidebar-actions">
                <button
                  type="button"
                  className={
                    activeTab === "edit-profile"
                      ? "primary-button"
                      : "secondary-button"
                  }
                  onClick={() => setActiveTab("edit-profile")}
                >
                  <Edit3 size={15} />
                  <span>Edit profile</span>
                </button>

                <button
                  type="button"
                  className={
                    activeTab === "add-product"
                      ? "primary-button"
                      : "secondary-button"
                  }
                  onClick={() => setActiveTab("add-product")}
                >
                  <PackagePlus size={15} />
                  <span>Register product</span>
                </button>

                <Link
                  to={`/artisan/${selectedArtisan.id}`}
                  className="ghost-button"
                >
                  <ExternalLink size={14} />
                  <span>View public artisan page</span>
                </Link>
              </div>
            </aside>

            {/* Right Main Panel */}
            <section className="workspace-main-panel">
              <div className="workspace-tabs">
                <button
                  type="button"
                  className={`tab-btn ${
                    activeTab === "products" ? "active" : ""
                  }`}
                  onClick={() => setActiveTab("products")}
                >
                  <QrCode size={15} />
                  <span>Products &amp; QR Codes ({artisanProducts.length})</span>
                </button>
                <button
                  type="button"
                  className={`tab-btn ${
                    activeTab === "add-product" ? "active" : ""
                  }`}
                  onClick={() => setActiveTab("add-product")}
                >
                  <PackagePlus size={15} />
                  <span>Register New Product</span>
                </button>
                <button
                  type="button"
                  className={`tab-btn ${
                    activeTab === "edit-profile" ? "active" : ""
                  }`}
                  onClick={() => setActiveTab("edit-profile")}
                >
                  <Edit3 size={15} />
                  <span>Edit Profile</span>
                </button>
              </div>

              {activeTab === "edit-profile" && (
                <div className="content-card">
                  <div className="card-heading">
                    <div>
                      <h3>Update Artisan Profile</h3>
                      <p>Changes update both the portal and public story pages.</p>
                    </div>
                  </div>
                  <ArtisanRegistrationForm
                    key={selectedArtisan.id}
                    initialData={selectedArtisan}
                    mode="edit"
                    onSubmit={handleProfileUpdate}
                    onCancel={() => setActiveTab("products")}
                  />
                </div>
              )}

              {activeTab === "add-product" && (
                <div className="content-card">
                  <div className="card-heading">
                    <div>
                      <h3>Register a Handmade Product</h3>
                      <p>
                        Specify how many physical pieces you made so each gets
                        its own Item ID and QR code.
                      </p>
                    </div>
                  </div>
                  <ProductRegistrationForm
                    artisans={artisans}
                    fixedArtisanId={selectedArtisan.id}
                    onSubmit={handleCreateProduct}
                    onCancel={() => setActiveTab("products")}
                  />
                </div>
              )}

              {activeTab === "products" && (
                <div className="portal-products-list">
                  {artisanProducts.length === 0 ? (
                    <div className="content-card empty-state-card">
                      <h3>No products registered yet</h3>
                      <p>
                        Register your first handmade product to generate unique
                        Item IDs and printable QR codes.
                      </p>
                      <button
                        type="button"
                        className="primary-button"
                        onClick={() => setActiveTab("add-product")}
                      >
                        <PackagePlus size={16} />
                        <span>Register first product</span>
                      </button>
                    </div>
                  ) : (
                    artisanProducts.map((product) => {
                      const productItems = getItemsByProduct(product.id);
                      return (
                        <div key={product.id} className="content-card product-group-card">
                          <div className="product-group-header">
                            <div className="product-group-info">
                              {product.photos?.[0] && (
                                <img
                                  src={product.photos[0]}
                                  alt={product.name}
                                  className="product-group-thumb"
                                />
                              )}
                              <div>
                                <div className="pill-row">
                                  <span className="id-pill">{product.id}</span>
                                  <span className="cat-pill">{product.category}</span>
                                </div>
                                <h3>{product.name}</h3>
                                <p>{product.description}</p>
                              </div>
                            </div>

                            <button
                              type="button"
                              className="secondary-button small-btn"
                              onClick={() => handleAddMoreItems(product.id)}
                            >
                              <Plus size={14} />
                              <span>Add physical item QR</span>
                            </button>
                          </div>

                          <div className="qr-grid">
                            {productItems.map((item) => (
                              <QRCodeCard
                                key={item.id}
                                item={item}
                                product={product}
                                artisan={selectedArtisan}
                                compact
                              />
                            ))}
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              )}
            </section>
          </div>
        ) : (
          <div className="content-card empty-state-card">
            <h3>No artisans found</h3>
            <p>Register an artisan to get started.</p>
            <Link to="/portal/register" className="primary-button">
              Register as an artisan
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}

export default RegistrationStatus;
