import { createContext, useContext, useEffect, useState } from "react";
import {
  TRANSLATIONS,
  pickLocalized,
  translateCategory,
  translateStatus,
} from "./translations";
import {
  VALID_LANG_CODES,
  getLanguageMeta,
  isEthiopicLang,
} from "./languages";

const LANG_STORAGE_KEY = "artisan-story-lang";

const LanguageContext = createContext({
  lang: "en",
  setLang: () => {},
  toggleLang: () => {},
  t: TRANSLATIONS.en,
  cat: (c) => c,
  statusLabel: (s) => s,
  field: (rec, key, fallback) => rec?.[key] || fallback || "",
});

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      return saved && VALID_LANG_CODES.has(saved) ? saved : "en";
    } catch {
      return "en";
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
    if (typeof document !== "undefined") {
      const meta = getLanguageMeta(lang);
      document.documentElement.lang = lang;
      document.documentElement.dataset.script = isEthiopicLang(lang)
        ? "ethiopic"
        : "latin";
      document.title = meta.docTitle;
    }
  }, [lang]);

  const setLang = (next) => {
    setLangState(VALID_LANG_CODES.has(next) ? next : "en");
  };

  const toggleLang = () => {
    setLangState((prev) => (prev === "am" ? "en" : "am"));
  };

  const value = {
    lang,
    setLang,
    toggleLang,
    t: TRANSLATIONS[lang] || TRANSLATIONS.en,
    cat: (c) => translateCategory(c, lang),
    statusLabel: (s) => translateStatus(s, lang),
    field: (rec, key, fallback = "") => pickLocalized(rec, key, lang, fallback),
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
  return useContext(LanguageContext);
}
