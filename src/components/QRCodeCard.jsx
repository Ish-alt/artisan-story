import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { QRCodeCanvas } from "qrcode.react";
import {
  Download,
  ExternalLink,
  Copy,
  Check,
  MapPin,
} from "lucide-react";
import { getItemPublicUrl } from "../data/artisanStore";
import { PALETTE } from "../data/palette";

function QRCodeCard({ item, product, artisan, compact = false }) {
  const qrWrapperRef = useRef(null);
  const [copied, setCopied] = useState(false);

  const publicUrl = getItemPublicUrl(item.id);
  const storyPath = `/story/${item.id}`;

  const handleDownloadPng = () => {
    const canvas = qrWrapperRef.current?.querySelector("canvas");
    if (!canvas) return;

    // Create a clean labeled PNG tag for printing/demonstration
    const padding = 28;
    const footerHeight = 72;
    const exportCanvas = document.createElement("canvas");
    exportCanvas.width = canvas.width + padding * 2;
    exportCanvas.height = canvas.height + padding * 2 + footerHeight;

    const ctx = exportCanvas.getContext("2d");
    ctx.fillStyle = PALETTE.cloud;
    ctx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);

    ctx.strokeStyle = PALETTE.deepOcean;
    ctx.lineWidth = 2;
    ctx.strokeRect(4, 4, exportCanvas.width - 8, exportCanvas.height - 8);

    ctx.drawImage(canvas, padding, padding);

    ctx.fillStyle = PALETTE.deepOcean;
    ctx.font = "bold 16px Inter, Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(
      `${item.id} · ${product?.id || ""}`,
      exportCanvas.width / 2,
      canvas.height + padding + 28
    );

    ctx.fillStyle = PALETTE.deepOcean;
    ctx.font = "12px Inter, Segoe UI, sans-serif";
    ctx.fillText(
      (product?.name || "Handmade Product").slice(0, 34),
      exportCanvas.width / 2,
      canvas.height + padding + 48
    );

    ctx.fillStyle = PALETTE.teal;
    ctx.font = "bold 10px Inter, Segoe UI, sans-serif";
    ctx.fillText(
      "SCAN FOR ARTISAN STORY",
      exportCanvas.width / 2,
      canvas.height + padding + 66
    );

    const link = document.createElement("a");
    link.download = `${item.id}-${product?.id || "artisan-story"}-qr.png`;
    link.href = exportCanvas.toDataURL("image/png");
    link.click();
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(publicUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  return (
    <div className={`qr-card ${compact ? "qr-card-compact" : ""}`}>
      <div className="qr-card-header">
        <span className="id-pill item-pill">{item.id}</span>
        <span className="status registered">{item.status || "Active"}</span>
      </div>

      <div className="qr-canvas-box" ref={qrWrapperRef}>
        <QRCodeCanvas
          value={publicUrl}
          size={compact ? 136 : 164}
          bgColor={PALETTE.cloud}
          fgColor={PALETTE.deepOcean}
          level="M"
        />
      </div>

      <div className="qr-card-meta">
        <strong title={product?.name}>{product?.name || "Product"}</strong>
        <span className="qr-meta-sub">
          {product?.id} · {artisan?.fullName || "Unknown artisan"}
        </span>
        {artisan?.location && (
          <span className="qr-meta-loc">
            <MapPin size={11} /> {artisan.location}
          </span>
        )}
      </div>

      <div className="qr-card-actions">
        <button
          type="button"
          className="secondary-button small-btn"
          onClick={handleDownloadPng}
          title="Download printable QR label PNG"
        >
          <Download size={13} />
          <span>Download</span>
        </button>

        <button
          type="button"
          className="secondary-button small-btn"
          onClick={handleCopyLink}
          title={publicUrl}
        >
          {copied ? <Check size={13} /> : <Copy size={13} />}
          <span>{copied ? "Copied" : "Copy URL"}</span>
        </button>

        <Link
          to={storyPath}
          className="primary-button small-btn"
          title="Open customer story page"
        >
          <ExternalLink size={13} />
          <span>Open Story</span>
        </Link>
      </div>
    </div>
  );
}

export default QRCodeCard;
