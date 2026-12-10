import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, Printer, QrCode } from "lucide-react";
import AdminLayout from "./AdminLayout";
import QRCodeCard from "../components/QRCodeCard";
import {
  getArtisans,
  getProducts,
  getItems,
  ITEM_STATUSES,
  updateItemStatus,
} from "../data/artisanStore";

function QRCodes() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialProduct = searchParams.get("product") || "";

  const [artisans, setArtisans] = useState(() => getArtisans());
  const [products, setProducts] = useState(() => getProducts());
  const [items, setItems] = useState(() => getItems());
  const [search, setSearch] = useState("");
  const [productFilter, setProductFilter] = useState(initialProduct);

  const reload = () => {
    setArtisans(getArtisans());
    setProducts(getProducts());
    setItems(getItems());
  };

  const handleProductFilter = (val) => {
    setProductFilter(val);
    if (val) {
      setSearchParams({ product: val });
    } else {
      setSearchParams({});
    }
  };

  const handleStatusChange = (itemId, nextStatus) => {
    updateItemStatus(itemId, nextStatus);
    reload();
  };

  const filtered = items.filter((item) => {
    if (productFilter && item.productId !== productFilter) return false;
    const q = search.trim().toLowerCase();
    if (!q) return true;
    const product = products.find((p) => p.id === item.productId);
    const artisan = artisans.find((a) => a.id === item.artisanId);
    return (
      item.id.toLowerCase().includes(q) ||
      item.productId.toLowerCase().includes(q) ||
      (product?.name || "").toLowerCase().includes(q) ||
      (artisan?.fullName || "").toLowerCase().includes(q)
    );
  });

  return (
    <AdminLayout breadcrumb="QR Codes" onDataReset={reload}>
      <section className="welcome-section">
        <div>
          <p className="eyebrow">PHYSICAL ITEM IDENTIFICATION</p>
          <h1>Individual Item QR Codes</h1>
          <p className="welcome-description">
            Every physical item receives a unique Item ID and QR code linked
            directly to its public product story page.
          </p>
        </div>

        <button
          type="button"
          className="secondary-button"
          onClick={() => window.print()}
        >
          <Printer size={16} />
          <span>Print QR label sheet</span>
        </button>
      </section>

      <div className="content-card" style={{ marginBottom: 22 }}>
        <div className="toolbar-row">
          <div className="search-input-wrap">
            <Search size={16} />
            <input
              type="text"
              placeholder="Search Item ID (ITM-001), Product, or Artisan..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            className="filter-select"
            value={productFilter}
            onChange={(e) => handleProductFilter(e.target.value)}
          >
            <option value="">All product types ({products.length})</option>
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.id} · {p.name}
              </option>
            ))}
          </select>

          <span className="result-count">
            <QrCode size={14} /> {filtered.length} physical item
            {filtered.length === 1 ? "" : "s"}
          </span>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="content-card empty-state-card">
          <h3>No matching QR items</h3>
          <p>
            Try clearing your filter or register a new product to generate item
            QR codes.
          </p>
        </div>
      ) : (
        <div className="qr-grid-admin">
          {filtered.map((item) => {
            const product = products.find((p) => p.id === item.productId);
            const artisan = artisans.find(
              (a) => a.id === (product?.artisanId || item.artisanId)
            );
            return (
              <div key={item.id} className="qr-admin-wrapper">
                <QRCodeCard item={item} product={product} artisan={artisan} />
                <div className="qr-status-bar">
                  <label htmlFor={`status-${item.id}`}>Item status:</label>
                  <select
                    id={`status-${item.id}`}
                    value={item.status || "Active"}
                    onChange={(e) =>
                      handleStatusChange(item.id, e.target.value)
                    }
                  >
                    {ITEM_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </AdminLayout>
  );
}

export default QRCodes;
