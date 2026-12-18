import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { QRCodeCanvas } from "qrcode.react";
import {
  Printer,
  Download,
  X,
  ExternalLink,
  Scissors,
  Palette,
} from "lucide-react";
import { getItemPublicUrl } from "../data/artisanStore";
import { PALETTE } from "../data/palette";
import LanguageSwitcher from "./LanguageSwitcher";
import { useLanguage } from "../i18n/LanguageContext";
import { getLanguageMeta, isEthiopicLang } from "../i18n/languages";
import {
  HANGTAG_COPY,
  formatBilingualChipLabel,
  translateCategory,
} from "../i18n/translations";
import {
  canGoogleTranslate,
  fetchTranslation,
  hasEthiopic,
  translatePhraseOfflineToAmharic,
  transliterateTextToAmharic,
  transliterateTextToTigrigna,
} from "../utils/amharicTranslate";

const INK_COLOR_OPTIONS = [
  { id: "deep-ocean", label: "Deep Ocean", hex: PALETTE.deepOcean },
  { id: "ocean", label: "Ocean Blue", hex: PALETTE.ocean },
  { id: "teal", label: "Ocean Teal", hex: PALETTE.teal },
  { id: "sky", label: "Clear Sky", hex: PALETTE.sky },
  { id: "aqua", label: "Bright Aqua", hex: PALETTE.aqua },
];

function resolveTagCopy({ product, artisan, lang, autoTranslations }) {
  const prodKey = product?.id || "default";
  const artKey = artisan?.id || "default";
  const cachedProd = autoTranslations.products[prodKey] || {};
  const cachedArt = autoTranslations.artisans[artKey] || {};

  const rawMakerName = artisan
    ? `${artisan.firstName || ""} ${artisan.lastName || ""}`.trim() ||
      artisan.fullName ||
      ""
    : "";
  const rawMakerAm = artisan?.fullNameAm || "";

  const makerNameEn =
    artisan?.translations?.en?.fullName ||
    (rawMakerName && !hasEthiopic(rawMakerName) ? rawMakerName : "") ||
    cachedArt.en?.fullName ||
    rawMakerAm ||
    rawMakerName ||
    "Ethiopian Artisan";

  const makerNameAm =
    artisan?.translations?.am?.fullName ||
    (rawMakerAm && hasEthiopic(rawMakerAm) ? rawMakerAm : "") ||
    (rawMakerName && hasEthiopic(rawMakerName) ? rawMakerName : "") ||
    cachedArt.am?.fullName ||
    transliterateTextToAmharic(makerNameEn);

  const rawProdName = product?.name || "";
  const rawProdNameAm = product?.nameAm || "";
  const productNameEn =
    product?.translations?.en?.name ||
    (rawProdName && !hasEthiopic(rawProdName) ? rawProdName : "") ||
    cachedProd.en?.name ||
    rawProdNameAm ||
    rawProdName ||
    "Handmade Product";
  const productNameAm =
    product?.translations?.am?.name ||
    (rawProdNameAm && hasEthiopic(rawProdNameAm) ? rawProdNameAm : "") ||
    (rawProdName && hasEthiopic(rawProdName) ? rawProdName : "") ||
    cachedProd.am?.name ||
    translatePhraseOfflineToAmharic(productNameEn);

  const rawDesc = product?.description || "";
  const rawDescAm = product?.descriptionAm || "";
  const descEn =
    product?.translations?.en?.description ||
    (rawDesc && !hasEthiopic(rawDesc) ? rawDesc : "") ||
    cachedProd.en?.description ||
    rawDescAm ||
    rawDesc ||
    "";
  const descAm =
    product?.translations?.am?.description ||
    (rawDescAm && hasEthiopic(rawDescAm) ? rawDescAm : "") ||
    (rawDesc && hasEthiopic(rawDesc) ? rawDesc : "") ||
    cachedProd.am?.description ||
    translatePhraseOfflineToAmharic(descEn);

  const rawMat = product?.materials || "";
  const rawMatAm = product?.materialsAm || "";
  const materialsEn =
    product?.translations?.en?.materials ||
    (rawMat && !hasEthiopic(rawMat) ? rawMat : "") ||
    cachedProd.en?.materials ||
    rawMatAm ||
    rawMat ||
    "";
  const materialsAm =
    product?.translations?.am?.materials ||
    (rawMatAm && hasEthiopic(rawMatAm) ? rawMatAm : "") ||
    (rawMat && hasEthiopic(rawMat) ? rawMat : "") ||
    cachedProd.am?.materials ||
    translatePhraseOfflineToAmharic(materialsEn);

  const rawLoc = artisan?.location || "";
  const rawLocAm = artisan?.locationAm || "";
  const originEn = (
    artisan?.translations?.en?.location ||
    (rawLoc && !hasEthiopic(rawLoc) ? rawLoc : "") ||
    cachedArt.en?.location ||
    rawLocAm ||
    rawLoc ||
    "ETHIOPIA"
  ).toUpperCase();
  const originAm =
    artisan?.translations?.am?.location ||
    (rawLocAm && hasEthiopic(rawLocAm) ? rawLocAm : "") ||
    (rawLoc && hasEthiopic(rawLoc) ? rawLoc : "") ||
    cachedArt.am?.location ||
    transliterateTextToAmharic(rawLoc || "Ethiopia");

  let makerTitle = makerNameEn;
  let productTitle = productNameEn;
  let description = descEn;
  let materials = materialsEn;
  let origin = originEn;

  if (lang === "am") {
    makerTitle = makerNameAm;
    productTitle = productNameAm;
    description = descAm;
    materials = materialsAm;
    origin = originAm;
  } else if (lang !== "en") {
    makerTitle =
      artisan?.translations?.[lang]?.fullName ||
      cachedArt[lang]?.fullName ||
      (lang === "ti" ? transliterateTextToTigrigna(makerNameEn) : makerNameEn);
    productTitle =
      product?.translations?.[lang]?.name ||
      cachedProd[lang]?.name ||
      productNameEn;
    description =
      product?.translations?.[lang]?.description ||
      cachedProd[lang]?.description ||
      descEn;
    materials =
      product?.translations?.[lang]?.materials ||
      cachedProd[lang]?.materials ||
      materialsEn;
    origin =
      artisan?.translations?.[lang]?.location ||
      cachedArt[lang]?.location ||
      (lang === "ti" ? transliterateTextToTigrigna(rawLoc || "Ethiopia") : originEn);
  }

  const categoryLabel =
    lang === "en"
      ? (product?.category || "").toUpperCase()
      : translateCategory(product?.category, lang);

  return {
    makerTitle,
    productTitle,
    description,
    materials,
    origin,
    categoryLabel,
  };
}

function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight, maxLines = 3) {
  const words = (text || "").trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return y;

  let line = "";
  let lineCount = 0;
  let currentY = y;

  for (let i = 0; i < words.length; i += 1) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(testLine).width > maxWidth && line) {
      lineCount += 1;
      if (lineCount >= maxLines) {
        ctx.fillText(`${line}…`, x, currentY);
        return currentY + lineHeight;
      }
      ctx.fillText(line, x, currentY);
      line = words[i];
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, x, currentY);
    currentY += lineHeight;
  }
  return currentY;
}

function drawRoundedRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawChamferedCutAndHole(
  ctx,
  x,
  y,
  w,
  h,
  cut,
  inkColor,
  isTransparent,
  holeLabel,
  cutLabel,
  fontFamily
) {
  ctx.save();

  ctx.beginPath();
  ctx.moveTo(x + cut, y);
  ctx.lineTo(x + w - cut, y);
  ctx.lineTo(x + w, y + cut);
  ctx.lineTo(x + w, y + h - 10);
  ctx.quadraticCurveTo(x + w, y + h, x + w - 10, y + h);
  ctx.lineTo(x + 10, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - 10);
  ctx.lineTo(x, y + cut);
  ctx.closePath();

  if (!isTransparent) {
    ctx.fillStyle = PALETTE.cloud;
    ctx.fill();
  }

  ctx.setLineDash([5, 4]);
  ctx.strokeStyle = inkColor;
  ctx.globalAlpha = 0.72;
  ctx.lineWidth = 1.3;
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.globalAlpha = 1;

  ctx.fillStyle = inkColor;
  ctx.globalAlpha = 0.65;
  ctx.font = `600 6px ${fontFamily}`;
  ctx.textAlign = "right";
  ctx.fillText(`✂ ${cutLabel}`, x + w - 10, y + h - 5.5);
  ctx.globalAlpha = 1;

  const cx = x + w / 2;
  const cy = y + 21;
  ctx.beginPath();
  ctx.arc(cx, cy, 7.5, 0, Math.PI * 2);
  ctx.setLineDash([2.5, 2]);
  ctx.strokeStyle = inkColor;
  ctx.lineWidth = 1.1;
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.beginPath();
  ctx.moveTo(cx - 10, cy);
  ctx.lineTo(cx + 10, cy);
  ctx.moveTo(cx, cy - 10);
  ctx.lineTo(cx, cy + 10);
  ctx.globalAlpha = 0.55;
  ctx.lineWidth = 0.85;
  ctx.stroke();
  ctx.globalAlpha = 1;

  ctx.textAlign = "center";
  ctx.font = `600 6px ${fontFamily}`;
  ctx.fillStyle = inkColor;
  ctx.globalAlpha = 0.75;
  ctx.fillText(holeLabel, cx, cy + 15.5);
  ctx.globalAlpha = 1;

  ctx.restore();
}

function BotanicalSprig({ color = PALETTE.deepOcean }) {
  return (
    <svg
      width="28"
      height="22"
      viewBox="0 0 64 50"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M32 45C32 30 35 17 44 6"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M34 31C26 30 20 25 18 18C26 18 32 23 34 31Z"
        fill={color}
      />
      <path
        d="M37 21C44 19 50 14 52 7C45 8 39 13 37 21Z"
        fill={color}
      />
      <path
        d="M35 19C29 14 27 8 29 2C34 6 37 12 35 19Z"
        fill={color}
      />
      <path
        d="M33 37C39 36 45 32 48 26C41 26 36 30 33 37Z"
        fill={color}
      />
      <circle cx="30" cy="25" r="2.2" fill={color} />
      <circle cx="40" cy="26" r="2" fill={color} />
    </svg>
  );
}

function CutAndHoleSvgOverlay({ inkColor, holeLabel, cutLabel, isEthiopic }) {
  const fontFam = isEthiopic
    ? "'Menbere', 'Noto Sans Ethiopic', sans-serif"
    : "Inter, Segoe UI, sans-serif";

  return (
    <svg
      className="tag-cut-svg"
      viewBox="0 0 265 374"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <polygon
        points="26,2 239,2 263,26 263,364 254,372 11,372 2,364 2,26"
        fill="none"
        stroke={inkColor}
        strokeWidth="1.3"
        strokeDasharray="6 4"
        opacity="0.72"
      />
      <circle
        cx="132.5"
        cy="21"
        r="7.5"
        fill="none"
        stroke={inkColor}
        strokeWidth="1.2"
        strokeDasharray="2.5 2"
      />
      <line
        x1="122"
        y1="21"
        x2="143"
        y2="21"
        stroke={inkColor}
        strokeWidth="0.85"
        opacity="0.6"
      />
      <line
        x1="132.5"
        y1="10.5"
        x2="132.5"
        y2="31.5"
        stroke={inkColor}
        strokeWidth="0.85"
        opacity="0.6"
      />
      <text
        x="132.5"
        y="37.5"
        textAnchor="middle"
        fill={inkColor}
        fontSize="6"
        fontWeight="700"
        fontFamily={fontFam}
        opacity="0.76"
      >
        {holeLabel}
      </text>
      <text
        x="253"
        y="366.5"
        textAnchor="end"
        fill={inkColor}
        fontSize="6"
        fontWeight="700"
        fontFamily={fontFam}
        opacity="0.65"
      >
        ✂ {cutLabel}
      </text>
    </svg>
  );
}

function PrintTagModal({ tags = [], onClose }) {
  const { lang: systemLang, t } = useLanguage();
  const pm = t.printModal;
  const c = t.common;

  const containerRef = useRef(null);
  const [surfaceMode, setSurfaceMode] = useState("transparent"); // "transparent" | "kraft"
  const [langOverride, setLangOverride] = useState(null); // null -> follows systemLang
  const langMode = langOverride || systemLang;
  const [showBothLangs, setShowBothLangs] = useState(false);
  const [inkColorId, setInkColorId] = useState("deep-ocean");
  const [autoTranslations, setAutoTranslations] = useState({
    products: {},
    artisans: {},
  });

  useEffect(() => {
    if (!tags || tags.length === 0) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose?.();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [tags, onClose]);

  useEffect(() => {
    let cancelled = false;
    if (!tags || tags.length === 0) return undefined;

    const targets = showBothLangs
      ? Array.from(new Set(["en", langMode === "en" ? "am" : langMode]))
      : [langMode];

    const translateMissing = async () => {
      const seenProducts = new Set();
      const seenArtisans = new Set();

      for (const targetLang of targets) {
        for (const { product, artisan } of tags) {
          if (product?.id && !seenProducts.has(`${product.id}:${targetLang}`)) {
            seenProducts.add(`${product.id}:${targetLang}`);
            const sourceLang =
              product.inputLang && canGoogleTranslate(product.inputLang, targetLang)
                ? product.inputLang
                : hasEthiopic(product.name || "")
                ? "am"
                : "en";

            if (canGoogleTranslate(sourceLang, targetLang) && sourceLang !== targetLang) {
              const needsName = !product.translations?.[targetLang]?.name && !(targetLang === "am" && hasEthiopic(product.nameAm || ""));
              const needsDesc = !product.translations?.[targetLang]?.description && !(targetLang === "am" && hasEthiopic(product.descriptionAm || ""));
              const needsMat = !product.translations?.[targetLang]?.materials && !(targetLang === "am" && hasEthiopic(product.materialsAm || ""));

              const srcName = product.translations?.[sourceLang]?.name || product.name;
              const srcDesc = product.translations?.[sourceLang]?.description || product.description;
              const srcMat = product.translations?.[sourceLang]?.materials || product.materials;

              const [name, description, materials] = await Promise.all([
                needsName && srcName ? fetchTranslation(srcName, sourceLang, targetLang) : null,
                needsDesc && srcDesc ? fetchTranslation(srcDesc, sourceLang, targetLang) : null,
                needsMat && srcMat ? fetchTranslation(srcMat, sourceLang, targetLang) : null,
              ]);
              if (cancelled) return;
              if (name || description || materials) {
                setAutoTranslations((prev) => ({
                  ...prev,
                  products: {
                    ...prev.products,
                    [product.id]: {
                      ...prev.products[product.id],
                      [targetLang]: {
                        ...prev.products[product.id]?.[targetLang],
                        ...(name ? { name } : {}),
                        ...(description ? { description } : {}),
                        ...(materials ? { materials } : {}),
                      },
                    },
                  },
                }));
              }
            }
          }

          if (artisan?.id && !seenArtisans.has(`${artisan.id}:${targetLang}`)) {
            seenArtisans.add(`${artisan.id}:${targetLang}`);
            const sourceLang =
              artisan.inputLang && canGoogleTranslate(artisan.inputLang, targetLang)
                ? artisan.inputLang
                : hasEthiopic(artisan.location || "")
                ? "am"
                : "en";

            if (canGoogleTranslate(sourceLang, targetLang) && sourceLang !== targetLang) {
              const needsLoc = !artisan.translations?.[targetLang]?.location && !(targetLang === "am" && hasEthiopic(artisan.locationAm || ""));
              const srcLoc = artisan.translations?.[sourceLang]?.location || artisan.location;
              const location = needsLoc && srcLoc ? await fetchTranslation(srcLoc, sourceLang, targetLang) : null;
              if (cancelled) return;
              if (location) {
                setAutoTranslations((prev) => ({
                  ...prev,
                  artisans: {
                    ...prev.artisans,
                    [artisan.id]: {
                      ...prev.artisans[artisan.id],
                      [targetLang]: {
                        ...prev.artisans[artisan.id]?.[targetLang],
                        location,
                      },
                    },
                  },
                }));
              }
            }
          }
        }
      }
    };

    translateMissing();
    return () => {
      cancelled = true;
    };
  }, [tags, langMode, showBothLangs]);

  if (!tags || tags.length === 0) return null;

  const isTransparent = surfaceMode === "transparent";
  const activeInk =
    INK_COLOR_OPTIONS.find((c) => c.id === inkColorId) || INK_COLOR_OPTIONS[0];
  const inkHex = activeInk.hex;

  const activeLangs = showBothLangs
    ? Array.from(new Set(["en", langMode === "en" ? "am" : langMode]))
    : [langMode];

  const primaryEntry = tags[0];
  const primaryResolved = resolveTagCopy({
    product: primaryEntry.product,
    artisan: primaryEntry.artisan,
    lang: langMode,
    autoTranslations,
  });

  const renderHangtagPair = ({ item, product, artisan }, lang, pairDomIdx) => {
    const ht = HANGTAG_COPY[lang] || HANGTAG_COPY.en;
    const langMeta = getLanguageMeta(lang);
    const isEthiopic = isEthiopicLang(lang);
    const publicUrl = getItemPublicUrl(item.id);
    const data = resolveTagCopy({
      product,
      artisan,
      lang,
      autoTranslations,
    });

    const isLongMakerName = data.makerTitle.length > 16;

    return (
      <div
        key={`${item.id}-${lang}`}
        className="hangtag-pair-wrapper"
        data-pair-index={pairDomIdx}
      >
        <div className="hangtag-lang-badge no-print">
          <span>
            {langMeta.nativeName} · <strong>{data.makerTitle}</strong> · {item.id}
          </span>
          <span className="hangtag-size-pill">99mm (⅓ A4)</span>
        </div>

        <div className="hangtag-pair">
          {/* Back Side: Product Details, Description Box, Materials & QR */}
          <div
            className={`kraft-tag ${
              isTransparent ? "transparent-surface" : "kraft-surface"
            } ${isEthiopic ? "lang-ethiopic lang-am" : "lang-latin lang-en"}`}
            style={{ color: inkHex }}
          >
            <CutAndHoleSvgOverlay
              inkColor={inkHex}
              holeLabel={ht.holeGuide}
              cutLabel={ht.cutGuide}
              isEthiopic={isEthiopic}
            />

            <div className="kraft-tag-content kraft-back-content">
              <div className="kraft-field-block">
                <span className="kraft-label">{ht.productHeading}</span>
                <p className="kraft-value-serif">{data.productTitle}</p>
              </div>

              <div
                className="kraft-desc-box"
                style={{ borderColor: `${inkHex}44` }}
              >
                <span className="kraft-label">{ht.descHeading}</span>
                <p className="kraft-value-desc">{data.description}</p>
              </div>

              <div className="kraft-field-block">
                <span className="kraft-label">{ht.materialsHeading}</span>
                <p className="kraft-value-small">{data.materials}</p>
              </div>

              <p className="kraft-origin-line">
                {ht.originPrefix} {data.origin}
              </p>

              <div className="kraft-qr-wrap">
                <QRCodeCanvas
                  value={publicUrl}
                  size={76}
                  bgColor={isTransparent ? "transparent" : PALETTE.cloud}
                  fgColor={inkHex}
                  level="M"
                />
              </div>

              <p className="kraft-scan-caption">{ht.scanCaption}</p>

              <p
                className="kraft-id-strip"
                style={{ borderTopColor: `${inkHex}38` }}
              >
                {ht.itemLabel}: {item.id} &nbsp;|&nbsp; {ht.prodLabel}:{" "}
                {product?.id}
              </p>
            </div>
          </div>

          {/* Front Side: Artisan Name as Tag Title & Brand Identity */}
          <div
            className={`kraft-tag ${
              isTransparent ? "transparent-surface" : "kraft-surface"
            } ${isEthiopic ? "lang-ethiopic lang-am" : "lang-latin lang-en"}`}
            style={{ color: inkHex }}
          >
            <CutAndHoleSvgOverlay
              inkColor={inkHex}
              holeLabel={ht.holeGuide}
              cutLabel={ht.cutGuide}
              isEthiopic={isEthiopic}
            />

            <div className="kraft-tag-content kraft-front-content">
              <div className="kraft-emblem-row">
                <span>{ht.estLeft}</span>
                <BotanicalSprig color={inkHex} />
                <span>{ht.estRight}</span>
              </div>

              <p className="kraft-brand-eyebrow">{ht.brandLabel}</p>

              <h3
                className={`kraft-wordmark ${
                  isLongMakerName ? "kraft-wordmark-compact" : ""
                }`}
              >
                {data.makerTitle}
              </h3>

              <p className="kraft-submark">
                {ht.subLine1}
                <br />
                {ht.subLine2}
              </p>

              <div className="kraft-front-divider" />

              <p className="kraft-maker-line">{data.productTitle}</p>

              <div className="kraft-front-footer">
                <span>
                  {ht.authPrefix} &nbsp;|&nbsp; {ht.itemLabel}: {item.id}
                </span>
                <span>
                  {ht.prodLabel}: {product?.id} · {data.categoryLabel}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="hangtag-pair-toolbar no-print">
          <span>
            <strong>{data.makerTitle}</strong> · {item.id} (
            {langMeta.nativeName}) · {product?.id}
          </span>
          <div className="table-actions">
            <button
              type="button"
              className="secondary-button small-btn"
              onClick={() =>
                handleDownloadPairPng(pairDomIdx, item, product, artisan, lang)
              }
            >
              <Download size={13} />
              <span>
                {pm.downloadPrefix} {langMeta.nativeName} PNG
              </span>
            </button>
            <Link to={`/story/${item.id}`} className="primary-button small-btn">
              <ExternalLink size={13} />
              <span>{pm.openCustomerView}</span>
            </Link>
          </div>
        </div>
      </div>
    );
  };

  const handleDownloadPairPng = async (
    pairDomIdx,
    item,
    product,
    artisan,
    lang
  ) => {
    const pairEl = containerRef.current?.querySelector(
      `[data-pair-index="${pairDomIdx}"]`
    );
    const qrCanvas = pairEl?.querySelector("canvas");
    if (!qrCanvas) return;

    if (typeof document !== "undefined" && document.fonts?.ready) {
      try {
        await document.fonts.ready;
      } catch {
        // Ignore font wait failure
      }
    }

    const ht = HANGTAG_COPY[lang] || HANGTAG_COPY.en;
    const isEthiopic = isEthiopicLang(lang);
    const bodyFont = isEthiopic
      ? "'Menbere', 'Noto Sans Ethiopic', sans-serif"
      : "Inter, Segoe UI, sans-serif";
    const displayFont = isEthiopic
      ? "'Menbere', 'Noto Sans Ethiopic', sans-serif"
      : "Georgia, serif";

    const data = resolveTagCopy({
      product,
      artisan,
      lang,
      autoTranslations,
    });

    const scale = 3; // 300-DPI-ready export for 99mm (1/3 A4) height
    const tagW = 265;
    const tagH = 374;
    const gap = 22;
    const pad = 16;
    const width = pad * 2 + tagW * 2 + gap;
    const height = pad * 2 + tagH;

    const canvas = document.createElement("canvas");
    canvas.width = width * scale;
    canvas.height = height * scale;
    const ctx = canvas.getContext("2d");
    ctx.scale(scale, scale);

    if (!isTransparent) {
      ctx.fillStyle = PALETTE.cloud;
      ctx.fillRect(0, 0, width, height);
    }

    const backX = pad;
    const frontX = pad + tagW + gap;
    const tagY = pad;

    drawChamferedCutAndHole(
      ctx,
      backX,
      tagY,
      tagW,
      tagH,
      26,
      inkHex,
      isTransparent,
      ht.holeGuide,
      ht.cutGuide,
      bodyFont
    );
    drawChamferedCutAndHole(
      ctx,
      frontX,
      tagY,
      tagW,
      tagH,
      26,
      inkHex,
      isTransparent,
      ht.holeGuide,
      ht.cutGuide,
      bodyFont
    );

    // ---- BACK TAG (LEFT) ----
    const backCx = backX + tagW / 2;
    ctx.textAlign = "center";

    ctx.fillStyle = inkHex;
    ctx.font = `700 6.5px ${bodyFont}`;
    ctx.fillText(ht.productHeading, backCx, tagY + 54);
    ctx.font = `600 9px ${displayFont}`;
    let nextY = wrapCanvasText(
      ctx,
      data.productTitle,
      backCx,
      tagY + 66,
      tagW - 36,
      11.5,
      2
    );

    const descBoxX = backX + 14;
    const descBoxY = nextY + 3;
    const descBoxW = tagW - 28;
    const descBoxH = 54;

    ctx.save();
    drawRoundedRectPath(ctx, descBoxX, descBoxY, descBoxW, descBoxH, 5);
    ctx.fillStyle = inkHex;
    ctx.globalAlpha = 0.04;
    ctx.fill();
    ctx.globalAlpha = 0.28;
    ctx.strokeStyle = inkHex;
    ctx.lineWidth = 0.85;
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = inkHex;
    ctx.font = `700 6.5px ${bodyFont}`;
    ctx.fillText(ht.descHeading, backCx, descBoxY + 11);
    ctx.font = `400 8px ${bodyFont}`;
    wrapCanvasText(
      ctx,
      data.description,
      backCx,
      descBoxY + 22,
      descBoxW - 14,
      10.5,
      3
    );

    nextY = descBoxY + descBoxH + 11;

    ctx.font = `700 6.5px ${bodyFont}`;
    ctx.fillText(ht.materialsHeading, backCx, nextY);
    ctx.font = `400 7.5px ${bodyFont}`;
    nextY = wrapCanvasText(
      ctx,
      data.materials,
      backCx,
      nextY + 11,
      tagW - 34,
      10,
      2
    );

    ctx.font = `700 7px ${bodyFont}`;
    ctx.fillText(
      `${ht.originPrefix} ${data.origin}`,
      backCx,
      Math.min(tagY + 225, Math.max(tagY + 210, nextY + 6))
    );

    const qrSize = 78;
    const qrY = tagY + 236;
    ctx.drawImage(qrCanvas, backCx - qrSize / 2, qrY, qrSize, qrSize);

    ctx.font = `${isEthiopic ? "400" : "italic"} 8px ${displayFont}`;
    ctx.fillText(ht.scanCaption, backCx, qrY + qrSize + 13);

    ctx.save();
    ctx.strokeStyle = inkHex;
    ctx.globalAlpha = 0.24;
    ctx.lineWidth = 0.75;
    ctx.beginPath();
    ctx.moveTo(backX + 16, tagY + tagH - 28);
    ctx.lineTo(backX + tagW - 16, tagY + tagH - 28);
    ctx.stroke();
    ctx.restore();

    ctx.font = `700 7px ${bodyFont}`;
    ctx.fillText(
      `${ht.itemLabel}: ${item.id}  |  ${ht.prodLabel}: ${product?.id || ""}`,
      backCx,
      tagY + tagH - 16
    );

    // ---- FRONT TAG (RIGHT): Artisan Name as Title ----
    const frontCx = frontX + tagW / 2;
    ctx.fillStyle = inkHex;

    ctx.font = `700 7px ${bodyFont}`;
    ctx.fillText(ht.estLeft, frontCx - 36, tagY + 102);
    ctx.fillText(ht.estRight, frontCx + 36, tagY + 102);

    ctx.save();
    ctx.strokeStyle = inkHex;
    ctx.fillStyle = inkHex;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(frontCx, tagY + 107);
    ctx.quadraticCurveTo(frontCx + 3, tagY + 90, frontCx + 9, tagY + 80);
    ctx.stroke();
    const drawLeaf = (lx, ly, rx, ry, rot) => {
      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate(rot);
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };
    drawLeaf(frontCx - 6, tagY + 97, 5.5, 2.8, 0.45);
    drawLeaf(frontCx + 7.5, tagY + 90, 5.5, 2.6, -0.55);
    drawLeaf(frontCx - 2, tagY + 84, 5, 2.4, 1.15);
    drawLeaf(frontCx + 6.5, tagY + 100, 4.5, 2.2, -0.35);
    ctx.restore();

    ctx.font = `700 7px ${bodyFont}`;
    ctx.fillText(ht.brandLabel, frontCx, tagY + 132);

    const titleFontSize = data.makerTitle.length > 16 ? 14 : 17;
    ctx.font = `600 ${titleFontSize}px ${displayFont}`;
    const afterTitleY = wrapCanvasText(
      ctx,
      data.makerTitle,
      frontCx,
      tagY + 160,
      tagW - 36,
      titleFontSize + 4,
      2
    );

    ctx.font = `600 7.5px ${bodyFont}`;
    ctx.fillText(ht.subLine1, frontCx, Math.max(tagY + 202, afterTitleY + 10));
    ctx.fillText(ht.subLine2, frontCx, Math.max(tagY + 214, afterTitleY + 22));

    ctx.save();
    ctx.strokeStyle = inkHex;
    ctx.globalAlpha = 0.25;
    ctx.lineWidth = 0.75;
    ctx.beginPath();
    ctx.moveTo(frontX + 32, tagY + 266);
    ctx.lineTo(frontX + tagW - 32, tagY + 266);
    ctx.stroke();
    ctx.restore();

    ctx.font = `600 8.5px ${displayFont}`;
    wrapCanvasText(
      ctx,
      data.productTitle,
      frontCx,
      tagY + 286,
      tagW - 38,
      11.5,
      2
    );

    ctx.font = `700 6.8px ${bodyFont}`;
    ctx.fillText(
      `${ht.authPrefix} | ${ht.itemLabel}: ${item.id}`,
      frontCx,
      tagY + tagH - 40
    );
    ctx.fillText(
      `${ht.prodLabel}: ${product?.id || ""} · ${data.categoryLabel}`,
      frontCx,
      tagY + tagH - 27
    );

    const link = document.createElement("a");
    link.download = `${item.id}-${product?.id || "tag"}-${lang}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  let pairCounter = 0;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          onClose?.();
        }
      }}
    >
      <div className="modal-sheet kraft-modal-sheet">
        <button
          type="button"
          className="modal-close-btn no-print"
          onClick={onClose}
          aria-label={c.close}
          title={c.close}
        >
          <X size={18} />
        </button>

        <div className="modal-header no-print">
          <div>
            <p className="eyebrow" style={{ marginBottom: 4 }}>
              {pm.eyebrow}
            </p>
            <h2>
              {tags.length === 1
                ? `${primaryResolved.makerTitle} · ${pm.tagWord} ${tags[0].item.id}`
                : `${tags.length} ${pm.multiTitle}`}
            </h2>
            <p className="field-hint" style={{ marginTop: 4 }}>
              <Scissors size={12} style={{ verticalAlign: "middle" }} />{" "}
              {pm.guideHint}
            </p>
          </div>

          <div className="modal-header-actions" style={{ flexWrap: "wrap" }}>
            {/* Hangtag Language Dropdown + Bilingual Chip */}
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
              <LanguageSwitcher
                compact
                align="left"
                value={langMode}
                onChange={(code) => {
                  setShowBothLangs(false);
                  setLangOverride(code);
                }}
              />
              <button
                type="button"
                className={`chip-btn small-chip ${showBothLangs ? "active" : ""}`}
                onClick={() => setShowBothLangs((prev) => !prev)}
                title={formatBilingualChipLabel(langMode, systemLang)}
              >
                {formatBilingualChipLabel(langMode, systemLang)}
              </button>
            </div>

            <div className="chip-row">
              <button
                type="button"
                className={`chip-btn ${isTransparent ? "active" : ""}`}
                onClick={() => setSurfaceMode("transparent")}
              >
                {pm.transparentBg}
              </button>
              <button
                type="button"
                className={`chip-btn ${!isTransparent ? "active" : ""}`}
                onClick={() => setSurfaceMode("kraft")}
              >
                {pm.kraftPreview}
              </button>
            </div>

            <button
              type="button"
              className="primary-button"
              onClick={() => window.print()}
            >
              <Printer size={15} />
              <span>{c.print}</span>
            </button>
          </div>
        </div>

        {/* Content / Font Color Alternatives (6 Ink Options) */}
        <div className="tag-color-bar no-print">
          <span className="tag-color-bar-label">
            <Palette size={14} />
            <span>{pm.inkColorLabel}</span>
          </span>
          <div className="ink-swatch-row">
            {INK_COLOR_OPTIONS.map((option) => (
              <button
                key={option.id}
                type="button"
                className={`ink-swatch-btn ${
                  inkColorId === option.id ? "active" : ""
                }`}
                onClick={() => setInkColorId(option.id)}
                title={`${pm.colors?.[option.id] || option.label} (${option.hex})`}
              >
                <span
                  className="ink-swatch-dot"
                  style={{ backgroundColor: option.hex }}
                />
                <span>{pm.colors?.[option.id] || option.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div
          id="print-tag-area"
          className="hangtag-pairs-list"
          ref={containerRef}
        >
          {tags.flatMap((tagEntry) =>
            activeLangs.map((lang) => {
              const currentIdx = pairCounter;
              pairCounter += 1;
              return renderHangtagPair(tagEntry, lang, currentIdx);
            })
          )}
        </div>
      </div>
    </div>
  );
}

export default PrintTagModal;
