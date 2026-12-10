import { useEffect, useRef, useState } from "react";
import { Globe, ChevronDown, Check } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import { LANGUAGES, getLanguageMeta } from "../i18n/languages";

function LanguageSwitcher({
  compact = false,
  value,
  onChange,
  align = "right",
}) {
  const { lang, setLang, t } = useLanguage();
  const c = t.common;
  const activeCode = value || lang;
  const activeMeta = getLanguageMeta(activeCode);

  const [open, setOpen] = useState(false);
  const [menuAlign, setMenuAlign] = useState(align);
  const rootRef = useRef(null);

  const handleToggle = () => {
    if (!open && rootRef.current) {
      const rect = rootRef.current.getBoundingClientRect();
      const container = rootRef.current.closest(".modal-sheet");
      const bounds = container
        ? container.getBoundingClientRect()
        : { left: 0, right: window.innerWidth };
      const menuWidth = 240;
      const spaceRight = bounds.right - rect.left;
      const spaceLeft = rect.right - bounds.left;
      if (align === "right" && spaceLeft < menuWidth && spaceRight >= menuWidth) {
        setMenuAlign("left");
      } else if (align === "left" && spaceRight < menuWidth && spaceLeft >= menuWidth) {
        setMenuAlign("right");
      } else {
        setMenuAlign(align);
      }
    }
    setOpen((prev) => !prev);
  };

  useEffect(() => {
    if (!open) return undefined;

    const handlePointerDown = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const handleSelect = (code) => {
    if (onChange) {
      onChange(code);
    } else {
      setLang(code);
    }
    setOpen(false);
  };

  return (
    <div
      ref={rootRef}
      className={`lang-dropdown ${compact ? "compact" : ""} ${
        open ? "is-open" : ""
      }`}
    >
      <button
        type="button"
        className="lang-dropdown-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={c.selectLanguage}
        onClick={handleToggle}
      >
        <Globe size={compact ? 14 : 15} className="lang-dropdown-globe" />
        <span
          className={`lang-dropdown-current ${
            activeMeta.script === "ethiopic" ? "is-ethiopic" : ""
          }`}
        >
          {activeMeta.nativeName}
        </span>
        <ChevronDown
          size={14}
          className={`lang-dropdown-chevron ${open ? "rotated" : ""}`}
        />
      </button>

      {open && (
        <div
          className={`lang-dropdown-menu align-${menuAlign}`}
          role="listbox"
          aria-label={c.availableLanguages}
        >
          {LANGUAGES.map((item) => {
            const selected = item.code === activeCode;
            return (
              <button
                key={item.code}
                type="button"
                role="option"
                aria-selected={selected}
                className={`lang-dropdown-option ${selected ? "selected" : ""}`}
                onClick={() => handleSelect(item.code)}
              >
                <span className="lang-option-text">
                  <strong
                    className={item.script === "ethiopic" ? "is-ethiopic" : ""}
                  >
                    {item.nativeName}
                  </strong>
                  {item.englishName !== item.nativeName && (
                    <small>{item.englishName}</small>
                  )}
                </span>
                <span className="lang-option-right">
                  <span className="lang-option-code">{item.shortCode}</span>
                  {selected && <Check size={14} className="lang-option-check" />}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default LanguageSwitcher;
