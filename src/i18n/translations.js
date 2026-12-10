import {
  hasEthiopic,
  translatePhraseOfflineToAmharic,
  transliterateTextToAmharic,
  transliterateTextToTigrigna,
} from "../utils/amharicTranslate";
import { getLanguageMeta } from "./languages";
import { en } from "./locales/en";
import { am } from "./locales/am";
import { ti } from "./locales/ti";
import { om } from "./locales/om";
import { aa } from "./locales/aa";
import { so } from "./locales/so";
import { sw } from "./locales/sw";
import { wal } from "./locales/wal";

const LOCALES = { en, am, ti, om, aa, so, sw, wal };

export const CATEGORY_LABELS = Object.fromEntries(
  Object.entries(LOCALES).map(([code, data]) => [code, data.categories])
);

export const STATUS_LABELS = Object.fromEntries(
  Object.entries(LOCALES).map(([code, data]) => [code, data.statuses])
);

export const HANGTAG_COPY = Object.fromEntries(
  Object.entries(LOCALES).map(([code, data]) => [code, data.hangtag])
);

export const TRANSLATIONS = LOCALES;

export function translateCategory(category, lang = "en") {
  return CATEGORY_LABELS[lang]?.[category] || CATEGORY_LABELS.en[category] || category || "";
}

export function translateStatus(status, lang = "en") {
  return STATUS_LABELS[lang]?.[status] || STATUS_LABELS.en[status] || status || "";
}

const DATE_LOCALE_MAP = {
  en: "en-US",
  am: "am-ET",
  ti: "ti-ET",
  om: "om-ET",
  so: "so-SO",
  sw: "sw-KE",
};

// Clean short Gregorian month abbreviations for languages without browser Intl CLDR data
const CLEAN_LATIN_MONTHS = {
  aa: [
    "Yan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ],
  wal: [
    "Yan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ],
};

export function formatLocalizedDate(iso, lang = "en", options = {}) {
  if (!iso) return "";
  try {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return "";
    const intlLocale = DATE_LOCALE_MAP[lang];
    if (intlLocale) {
      return date.toLocaleDateString(intlLocale, {
        year: "numeric",
        month: "short",
        day: "numeric",
        ...options,
      });
    }
    const months = CLEAN_LATIN_MONTHS[lang] || CLEAN_LATIN_MONTHS.aa;
    const m = months[date.getMonth()];
    const d = date.getDate();
    const y = date.getFullYear();
    return `${m} ${d}, ${y}`;
  } catch {
    return "";
  }
}

export function formatLocalizedDateTime(iso, lang = "en") {
  if (!iso) return "";
  try {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return "";
    const intlLocale = DATE_LOCALE_MAP[lang];
    if (intlLocale) {
      return date.toLocaleString(intlLocale, {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    }
    const months = CLEAN_LATIN_MONTHS[lang] || CLEAN_LATIN_MONTHS.aa;
    const m = months[date.getMonth()];
    const d = date.getDate();
    const hh = String(date.getHours()).padStart(2, "0");
    const mm = String(date.getMinutes()).padStart(2, "0");
    return `${m} ${d}, ${hh}:${mm}`;
  } catch {
    return "";
  }
}

export function formatBilingualChipLabel(tagLang = "en", uiLang = "en") {
  const effectiveTarget = tagLang === "en" ? "am" : tagLang;
  const targetMeta = getLanguageMeta(effectiveTarget);
  const enPrefix = uiLang === "am" ? "እንግሊዝኛ" : uiLang === "ti" ? "እንግሊዝኛ" : "EN";
  return `${enPrefix} + ${targetMeta.nativeName}`;
}

export function pickLocalized(record, field, lang = "en", fallback = "") {
  if (!record) return fallback;

  const translatedVal = record.translations?.[lang]?.[field];
  if (translatedVal) return translatedVal;

  if (lang === "am") {
    const amVal = record[`${field}Am`];
    if (amVal && hasEthiopic(amVal)) return amVal;
    const base = record[field] || fallback;
    if (!base) return "";
    if (hasEthiopic(base)) return base;
    if (
      field === "fullName" ||
      field === "firstName" ||
      field === "lastName" ||
      field === "location"
    ) {
      return transliterateTextToAmharic(base);
    }
    return translatePhraseOfflineToAmharic(base);
  }

  if (lang === "ti") {
    const base = record[field] || fallback;
    if (!base) return "";
    if (hasEthiopic(base)) return base;
    if (
      field === "fullName" ||
      field === "firstName" ||
      field === "lastName" ||
      field === "location"
    ) {
      return transliterateTextToTigrigna(base);
    }
    return base;
  }

  if (lang === "en") {
    const baseVal = record[field] || "";
    if (baseVal && !hasEthiopic(baseVal)) return baseVal;
    return baseVal || record[`${field}Am`] || fallback;
  }

  if (record.inputLang === lang && record[field]) {
    return record[field];
  }

  const baseVal = record[field] || "";
  if (baseVal && !hasEthiopic(baseVal)) return baseVal;
  return baseVal || record[`${field}Am`] || fallback;
}
