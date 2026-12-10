import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  Search,
  Edit3,
  QrCode,
  MapPin,
  Package,
  ExternalLink,
  CheckCircle2,
} from "lucide-react";
import AdminLayout from "./AdminLayout";
import ProductRegistrationForm from "../components/ProductRegistrationForm";
import {
  getArtisans,
  getProducts,
  getItems,
  createProduct,
  updateProduct,
  addItemsToProduct,
} from "../data/artisanStore";

function Products() {
  const [artisans, setArtisans] = useState(() => getArtisans());
  const [products, setProducts] = useState(() => getProducts());
  const [items, setItems] = useState(() => getItems());
  const [search, setSearch] = useState("");
  const [showCreate, setShowCreate] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [bannerMsg, setBannerMsg] = useState("");

  const reload = () => {
    setArtisans(getArtisans());
    setProducts(getProducts());
    setItems(getItems());
  };

  const handleCreate = (formData) => {
    const { product, items: newItems } = createProduct(
      formData,
      formData.quantity
    );
    reload();
    setShowCreate(false);
    setBannerMsg(
      `Created ${product.id} (${product.name}) with ${newItems.length} unique item QR code${
        newItems.length === 1 ? "" : "s"
      }.`
    );
  };

  const handleUpdate = (formData) => {
    updateProduct(editingProduct.id, {
      artisanId: formData.artisanId,
      name: formData.name,
      nameAm: formData.nameAm,
      category: formData.category,
      craftSpecialization: formData.craftSpecialization,
      description: formData.description,
      descriptionAm: formData.descriptionAm,
      materials: formData.materials,
      materialsAm: formData.materialsAm,
      techniques: formData.techniques,
      culturalBackground: formData.culturalBackground,
      personalStory: formData.personalStory,
      photos: formData.photos,
    });
    reload();
    setEditingProduct(null);
    setBannerMsg(`Updated ${editingProduct.id}.`);
  };

  const handleGenerateMore = (product) => {
    const countStr = window.prompt(
      `How many new physical item QR codes to generate for ${product.id} (${product.name})?`,
      "1"
    );
    if (!countStr) return;
    const count = Number.parseInt(countStr, 10);
    if (!Number.isFinite(count) || count < 1) return;
    const created = addItemsToProduct(product.id, count);
    reload();
    setBannerMsg(
      `Generated ${created.length} new physical item${
        created.length === 1 ? "" : "s"
      } (${created.map((i) => i.id).join(", ")}) for ${product.id}.`
    );
  };

  const filtered = products.filter((p) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    const artisan = artisans.find((a) => a.id === p.artisanId);
    return (
      p.id.toLowerCase().includes(q) ||
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      (artisan?.fullName || "").toLowerCase().includes(q)
    );
  });

  return (
    <AdminLayout breadcrumb="Products" onDataReset={reload}>
      <section className="welcome-section">
        <div>
          <p className="eyebrow">WORKFLOW C · PRODUCT &amp; ITEM REGISTRY</p>
          <h1>Handmade Products</h1>
          <p className="welcome-description">
            Each product type (PRD-XXX) connects to its artisan and spawns one
            or more individual physical item records (ITM-XXX) with unique QR
            codes.
          </p>
        </div>

        <button
          type="button"
          className="primary-button"
          onClick={() => {
            setEditingProduct(null);
            setShowCreate((prev) => !prev);
          }}
        >
          <Plus size={18} />
          <span>{showCreate ? "Close form" : "Register new product"}</span>
        </button>
      </section>

      {bannerMsg && (
        <div className="form-alert success" style={{ marginBottom: 18 }}>
          <CheckCircle2 size={16} />
          <span>{bannerMsg}</span>
        </div>
      )}

      {showCreate && (
        <div className="content-card form-card-wide" style={{ marginBottom: 22 }}>
          <div className="card-heading">
            <div>
              <h3>Register New Product Type &amp; Individual Items</h3>
              <p>
                Connect the product to an artisan and specify how many physical
                pieces are being tagged.
              </p>
            </div>
          </div>
          <ProductRegistrationForm
            artisans={artisans}
            onSubmit={handleCreate}
            onCancel={() => setShowCreate(false)}
          />
        </div>
      )}

      {editingProduct && (
        <div className="content-card form-card-wide" style={{ marginBottom: 22 }}>
          <div className="card-heading">
            <div>
              <h3>
                Edit Product · {editingProduct.id} ({editingProduct.name})
              </h3>
              <p>Changes immediately appear on linked customer story pages.</p>
            </div>
          </div>
          <ProductRegistrationForm
            key={editingProduct.id}
            artisans={artisans}
            initialData={editingProduct}
            isEditing
            onSubmit={handleUpdate}
            onCancel={() => setEditingProduct(null)}
          />
        </div>
      )}

      <div className="content-card">
        <div className="toolbar-row">
          <div className="search-input-wrap">
            <Search size={16} />
            <input
              type="text"
              placeholder="Search Product ID, name, category, or artisan..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <span className="result-count">
            {filtered.length} product type{filtered.length === 1 ? "" : "s"}
          </span>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>PRODUCT TYPE</th>
                <th>ARTISAN</th>
                <th>CATEGORY</th>
                <th>PHYSICAL ITEMS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((product) => {
                const artisan = artisans.find(
                  (a) => a.id === product.artisanId
                );
                const childItems = items.filter(
                  (i) => i.productId === product.id
                );
                const firstItem = childItems[0];

                return (
                  <tr key={product.id}>
                    <td>
                      <div className="product-cell">
                        <div className="product-thumbnail">
                          {product.photos?.[0] ? (
                            <img src={product.photos[0]} alt={product.name} />
                          ) : (
                            <Package size={16} />
                          )}
                        </div>
                        <div>
                          <strong>{product.name}</strong>
                          <span>{product.id}</span>
                        </div>
                      </div>
                    </td>

                    <td>
                      <div className="artisan-cell">
                        <strong>{artisan?.fullName || "Unknown"}</strong>
                        <span>
                          <MapPin size={11} /> {artisan?.location || "—"}
                        </span>
                      </div>
                    </td>

                    <td>{product.category}</td>

                    <td>
                      <div className="item-count-cell">
                        <span className="status registered">
                          {childItems.length} item
                          {childItems.length === 1 ? "" : "s"}
                        </span>
                        <span className="item-ids-preview">
                          {childItems
                            .slice(0, 3)
                            .map((i) => i.id)
                            .join(", ")}
                          {childItems.length > 3 ? "…" : ""}
                        </span>
                      </div>
                    </td>

                    <td>
                      <div className="table-actions">
                        <button
                          type="button"
                          className="text-button"
                          onClick={() => {
                            setShowCreate(false);
                            setEditingProduct(product);
                          }}
                        >
                          <Edit3 size={12} /> Edit
                        </button>

                        <button
                          type="button"
                          className="text-button"
                          onClick={() => handleGenerateMore(product)}
                        >
                          <Plus size={12} /> Add Items
                        </button>

                        <Link
                          to={`/admin/qr-codes?product=${encodeURIComponent(
                            product.id
                          )}`}
                          className="text-button"
                        >
                          <QrCode size={12} /> QRs
                        </Link>

                        {firstItem && (
                          <Link
                            to={`/story/${firstItem.id}`}
                            className="text-button"
                          >
                            Story <ExternalLink size={12} />
                          </Link>
                        )}
                      </div>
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

export default Products;
