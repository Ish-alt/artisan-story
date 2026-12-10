export const LANGUAGES = [
  {
    code: "en",
    nativeName: "English",
    englishName: "English",
    shortCode: "EN",
    script: "latin",
    googleCode: "en",
    docTitle: "Artisan Story · Ethiopian Craft Heritage",
  },
  {
    code: "am",
    nativeName: "አማርኛ",
    englishName: "Amharic",
    shortCode: "አማ",
    script: "ethiopic",
    googleCode: "am",
    docTitle: "የእጅ ጥበብ ታሪክ · የኢትዮጵያ የእጅ ጥበብ ቅርስ",
  },
  {
    code: "ti",
    nativeName: "ትግርኛ",
    englishName: "Tigrigna",
    shortCode: "ትግ",
    script: "ethiopic",
    googleCode: "ti",
    docTitle: "ታሪኽ ኢደ-ጥበብ · ሓድጊ ኢደ-ጥበብ ኢትዮጵያ",
  },
  {
    code: "om",
    nativeName: "Afaan Oromoo",
    englishName: "Afaan Oromoo",
    shortCode: "OM",
    script: "latin",
    googleCode: "om",
    docTitle: "Seenaa Ogummaa · Hambaalee Ogummaa Itoophiyaa",
  },
  {
    code: "aa",
    nativeName: "Qafaraf",
    englishName: "Afar",
    shortCode: "AA",
    script: "latin",
    googleCode: null,
    docTitle: "Gabaabi Ayda · Itoobbiyah Gabaabi Qadli",
  },
  {
    code: "so",
    nativeName: "Af-Soomaali",
    englishName: "Somali",
    shortCode: "SO",
    script: "latin",
    googleCode: "so",
    docTitle: "Sheekada Farsamada · Dhaxalka Farsamada Gacanta",
  },
  {
    code: "sw",
    nativeName: "Kiswahili",
    englishName: "Swahili",
    shortCode: "SW",
    script: "latin",
    googleCode: "sw",
    docTitle: "Hadithi ya Fundi · Urithi wa Sanaa za Mikono",
  },
  {
    code: "wal",
    nativeName: "Wolayttatto",
    englishName: "Wolaytta",
    shortCode: "WAL",
    script: "latin",
    googleCode: null,
    docTitle: "Kushiyan Oosettida Taarikiyaa · Toophphiyaa Wogaa",
  },
];

export const LANGUAGE_MAP = Object.fromEntries(
  LANGUAGES.map((item) => [item.code, item])
);

export const VALID_LANG_CODES = new Set(LANGUAGES.map((item) => item.code));

export function getLanguageMeta(code) {
  return LANGUAGE_MAP[code] || LANGUAGES[0];
}

export function isEthiopicLang(code) {
  return getLanguageMeta(code).script === "ethiopic";
}
