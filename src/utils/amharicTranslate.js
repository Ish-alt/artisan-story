const KNOWN_LOCATIONS_AM = {
  "addis ababa": "አዲስ አበባ",
  "shiro meda": "ሽሮ ሜዳ",
  "wolaita sodo": "ወላይታ ሶዶ",
  "wolayta sodo": "ወላይታ ሶዶ",
  "south ethiopia": "ደቡብ ኢትዮጵያ",
  "central ethiopia": "ማዕከላዊ ኢትዮጵያ",
  "gurage zone": "ጉራጌ ዞን",
  gurage: "ጉራጌ",
  gondar: "ጎንደር",
  "amhara region": "አማራ ክልል",
  amhara: "አማራ",
  tigray: "ትግራይ",
  oromia: "ኦሮሚያ",
  sidama: "ሲዳማ",
  ethiopia: "ኢትዮጵያ",
  "bahir dar": "ባህር ዳር",
  hawassa: "ሐዋሳ",
  lalibela: "ላሊበላ",
  axum: "አክሱም",
  aksum: "አክሱም",
  harar: "ሐረር",
  mekelle: "መቀሌ",
  jimma: "ጅማ",
  "dire dawa": "ድሬዳዋ",
  adama: "አዳማ",
  nazret: "ናዝሬት",
  arba: "አርባ",
  minch: "ምንጭ",
  dessie: "ደሴ",
  debre: "ደብረ",
  markos: "ማርቆስ",
  berhan: "ብርሃን",
  zeyit: "ዘይት",
  shashamane: "ሻሸመኔ",
  bishoftu: "ቢሾፍቱ",
  nekemte: "ነቀምት",
};

const KNOWN_LOCATIONS_TI = {
  "addis ababa": "ኣዲስ ኣበባ",
  "shiro meda": "ሽሮ ሜዳ",
  "wolaita sodo": "ወላይታ ሶዶ",
  "wolayta sodo": "ወላይታ ሶዶ",
  "south ethiopia": "ደቡብ ኢትዮጵያ",
  "central ethiopia": "ማእከላይ ኢትዮጵያ",
  "gurage zone": "ዞባ ጉራጌ",
  gurage: "ጉራጌ",
  gondar: "ጎንደር",
  "amhara region": "ክልል ኣምሓራ",
  amhara: "ኣምሓራ",
  tigray: "ትግራይ",
  oromia: "ኦሮሚያ",
  sidama: "ሲዳማ",
  ethiopia: "ኢትዮጵያ",
  "bahir dar": "ባሕር ዳር",
  hawassa: "ሃዋሳ",
  lalibela: "ላሊበላ",
  axum: "ኣኽሱም",
  aksum: "ኣኽሱም",
  harar: "ሐረር",
  mekelle: "መቐለ",
  jimma: "ጅማ",
  "dire dawa": "ድሬዳዋ",
  adama: "ኣዳማ",
};

const KNOWN_WORDS_AM = {
  // Craft products & nouns
  basket: "ቅርጫት",
  baskets: "ቅርጫቶች",
  basketry: "የቅርጫት ስራ",
  mesob: "መሶብ",
  agelgil: "አገልግል",
  pottery: "የሸክላ ስራ",
  clay: "ሸክላ",
  jebena: "ጀበና",
  vessel: "ዕቃ",
  pot: "ማሰሮ",
  bowl: "ጎድጓዳ ሳህን",
  tray: "ትሪ",
  cup: "ስኒ",
  coffee: "ቡና",
  ceremony: "ስነ ስርዓት",
  scarf: "ነጠላ",
  netela: "ነጠላ",
  gabi: "ጋቢ",
  shamma: "ሸማ",
  tibeb: "ጥበብ",
  textile: "ጨርቃጨርቅ",
  textiles: "ጨርቃጨርቅ",
  cotton: "ጥጥ",
  wool: "ሱፍ",
  silk: "ሐር",
  fabric: "ጨርቅ",
  cloth: "ጨርቅ",
  cross: "መስቀል",
  jewelry: "ጌጣጌጥ",
  necklace: "የአንገት ሀብል",
  bracelet: "አምባር",
  ring: "ቀለበት",
  earrings: "የጆሮ ጌጥ",
  silver: "ብር",
  gold: "ወርቅ",
  brass: "ነሐስ",
  copper: "መዳብ",
  metal: "ብረት",
  wood: "እንጨት",
  olive: "ወይራ",
  carving: "ቅርጻቅርጽ",
  woodcarving: "የእንጨት ቅርጽ",
  leather: "ቆዳ",
  bag: "ቦርሳ",
  belt: "ቀበቶ",
  grass: "ሳር",
  reed: "ሸምበቆ",
  reeds: "ሸምበቆዎች",
  fiber: "ቃጫ",
  enset: "እንሰት",
  dye: "ቀለም",
  dyes: "ቀለሞች",
  sand: "አሸዋ",
  stone: "ድንጋይ",
  // Adjectives & descriptors
  traditional: "ባህላዊ",
  handmade: "በእጅ የተሰራ",
  handcrafted: "በእጅ የተሰራ",
  "hand-spun": "በእጅ የተፈተለ",
  "hand-coiled": "በእጅ የተጠቀለለ",
  "hand-burnished": "በእጅ የተለሰለሰ",
  "hand-knotted": "በእጅ የተቋጠረ",
  handloom: "በእጅ የተሸመነ",
  woven: "የተሸመነ",
  carved: "የተቀረጸ",
  natural: "ተፈጥሯዊ",
  naturally: "በተፈጥሮ",
  dyed: "በቀለም የተነከረ",
  black: "ጥቁር",
  red: "ቀይ",
  white: "ነጭ",
  green: "አረንጓዴ",
  yellow: "ቢጫ",
  brown: "ቡናማ",
  blue: "ሰማያዊ",
  ethiopian: "የኢትዮጵያ",
  local: "የአካባቢ",
  highland: "የደጋ",
  sun: "ፀሐይ",
  dried: "የደረቀ",
  lightweight: "ቀላል",
  breathable: "አየር የሚያስገባ",
  ceremonial: "ለስነ ስርዓት የሚውል",
  household: "የቤት ውስጥ",
  geometric: "የጂኦሜትሪክ",
  pattern: "ንድፍ",
  patterns: "ንድፎች",
  border: "ጠርዝ",
  lid: "ክዳን",
  finish: "ገጽታ",
  // Connectors
  and: "እና",
  with: "ከ",
  from: "ከ",
  for: "ለ",
  in: "በ",
  of: "የ",
  by: "በ",
  made: "የተሰራ",
  using: "በመጠቀም",
  pure: "ንጹህ",
  organic: "ተፈጥሯዊ",
  fine: "ጥራት ያለው",
  authentic: "ትክክለኛ",
  unique: "ልዩ",
  art: "ጥበብ",
  craft: "የእጅ ጥበብ",
};

const FIDEL_BASE = {
  h: ["ሀ", "ሁ", "ሂ", "ሃ", "ሄ", "ህ", "ሆ"],
  l: ["ለ", "ሉ", "ሊ", "ላ", "ሌ", "ል", "ሎ"],
  m: ["መ", "ሙ", "ሚ", "ማ", "ሜ", "ም", "ሞ"],
  s: ["ሰ", "ሱ", "ሲ", "ሳ", "ሴ", "ስ", "ሶ"],
  r: ["ረ", "ሩ", "ሪ", "ራ", "ሬ", "ር", "ሮ"],
  q: ["ቀ", "ቁ", "ቂ", "ቃ", "ቄ", "ቅ", "ቆ"],
  b: ["በ", "ቡ", "ቢ", "ባ", "ቤ", "ብ", "ቦ"],
  t: ["ተ", "ቱ", "ቲ", "ታ", "ቴ", "ት", "ቶ"],
  ch: ["ቸ", "ቹ", "ቺ", "ቻ", "ቼ", "ች", "ቾ"],
  n: ["ነ", "ኑ", "ኒ", "ና", "ኔ", "ን", "ኖ"],
  gn: ["ኘ", "ኙ", "ኚ", "ኛ", "ኜ", "ኝ", "ኞ"],
  ny: ["ኘ", "ኙ", "ኚ", "ኛ", "ኜ", "ኝ", "ኞ"],
  k: ["ከ", "ኩ", "ኪ", "ካ", "ኬ", "ክ", "ኮ"],
  w: ["ወ", "ዉ", "ዊ", "ዋ", "ዌ", "ው", "ዎ"],
  z: ["ዘ", "ዙ", "ዚ", "ዛ", "ዜ", "ዝ", "ዞ"],
  zh: ["ዠ", "ዡ", "ዢ", "ዣ", "ዤ", "ዥ", "ዦ"],
  y: ["የ", "ዩ", "ዪ", "ያ", "ዬ", "ይ", "ዮ"],
  d: ["ደ", "ዱ", "ዲ", "ዳ", "ዴ", "ድ", "ዶ"],
  j: ["ጀ", "ጁ", "ጂ", "ጃ", "ጄ", "ጅ", "ጆ"],
  g: ["ገ", "ጉ", "ጊ", "ጋ", "ጌ", "ግ", "ጎ"],
  f: ["ፈ", "ፉ", "ፊ", "ፋ", "ፌ", "ፍ", "ፎ"],
  ph: ["ፈ", "ፉ", "ፊ", "ፋ", "ፌ", "ፍ", "ፎ"],
  p: ["ፐ", "ፑ", "ፒ", "ፓ", "ፔ", "ፕ", "ፖ"],
  v: ["ቨ", "ቩ", "ቪ", "ቫ", "ቬ", "ቭ", "ቮ"],
  sh: ["ሸ", "ሹ", "ሺ", "ሻ", "ሼ", "ሽ", "ሾ"],
  ts: ["ጸ", "ጹ", "ጺ", "ጻ", "ጼ", "ጽ", "ጾ"],
  c: ["ከ", "ኩ", "ኪ", "ካ", "ኬ", "ክ", "ኮ"],
  x: ["ክሰ", "ክሱ", "ክሲ", "ክሳ", "ክሴ", "ክስ", "ክሶ"],
};

const VOWEL_INDEX = {
  e: 0,
  u: 1,
  i: 2,
  a: 3,
  ee: 4,
  ie: 4,
  o: 6,
};

const STANDALONE_VOWEL_AM = {
  a: "አ",
  e: "እ",
  i: "ኢ",
  o: "ኦ",
  u: "ኡ",
};

const STANDALONE_VOWEL_TI = {
  a: "ኣ",
  e: "እ",
  i: "ኢ",
  o: "ኦ",
  u: "ኡ",
};

export function hasEthiopic(text = "") {
  return /[\u1200-\u137F]/.test(text);
}

function transliterateWordToEthiopic(word, { locations = KNOWN_LOCATIONS_AM, standalone = STANDALONE_VOWEL_AM } = {}) {
  if (!word) return "";
  if (hasEthiopic(word)) return word;
  if (/^\d+$/.test(word)) return word;

  const lower = word.toLowerCase();
  if (locations[lower]) return locations[lower];

  let out = "";
  let i = 0;

  while (i < lower.length) {
    const ch = lower[i];
    if (!/[a-z]/.test(ch)) {
      out += word[i];
      i += 1;
      continue;
    }

    // Handle vowel + i/y glide (e.g., Haile -> ሃይለ, Wolaita -> ወላይታ)
    if (ch === "i" && i > 0 && /[aeo]/.test(lower[i - 1])) {
      out += "ይ";
      i += 1;
      continue;
    }

    // Standalone vowel
    if (standalone[ch]) {
      out += standalone[ch];
      i += 1;
      continue;
    }

    // Check 2-char consonant digraphs
    let cons = lower.slice(i, i + 2);
    if (FIDEL_BASE[cons]) {
      i += 2;
    } else {
      cons = ch;
      i += 1;
      // Skip duplicate consonant gemination (e.g., Tadesse, Hawassa)
      if (lower[i] === cons) {
        i += 1;
      }
    }

    const table = FIDEL_BASE[cons];
    if (!table) {
      out += cons;
      continue;
    }

    // Check following vowel
    const twoV = lower.slice(i, i + 2);
    if (VOWEL_INDEX[twoV] !== undefined) {
      out += table[VOWEL_INDEX[twoV]];
      i += 2;
    } else if (VOWEL_INDEX[lower[i]] !== undefined) {
      out += table[VOWEL_INDEX[lower[i]]];
      i += 1;
    } else {
      // Bare consonant -> 6th order
      out += table[5];
    }
  }

  return out;
}

export function transliterateTextToAmharic(text = "") {
  return transliterateTextWithMap(text, KNOWN_LOCATIONS_AM, STANDALONE_VOWEL_AM);
}

export function transliterateTextToTigrigna(text = "") {
  return transliterateTextWithMap(text, KNOWN_LOCATIONS_TI, STANDALONE_VOWEL_TI);
}

function transliterateTextWithMap(text = "", locations = KNOWN_LOCATIONS_AM, standalone = STANDALONE_VOWEL_AM) {
  if (!text) return "";
  if (hasEthiopic(text)) return text;

  // Replace known multi-word location names first
  let working = text;
  const sortedLocations = Object.keys(locations).sort(
    (a, b) => b.length - a.length
  );
  for (const key of sortedLocations) {
    const re = new RegExp(`\\b${key}\\b`, "gi");
    working = working.replace(re, locations[key]);
  }

  return working
    .split(/(\s+|[,.;:()\-/]+)/)
    .map((part) => {
      if (!part || /^(\s+|[,.;:()\-/]+)$/.test(part)) {
        return part.replace(/,/g, "፣");
      }
      return transliterateWordToEthiopic(part, { locations, standalone });
    })
    .join("");
}

export function translatePhraseOfflineToAmharic(text = "") {
  if (!text) return "";
  if (hasEthiopic(text)) return text;

  const tokens = text
    .trim()
    .split(/\s+/)
    .map((raw) => {
      const clean = raw.replace(/^[,.;:()]+|[,.;:()]+$/g, "").toLowerCase();
      if (KNOWN_WORDS_AM[clean]) return KNOWN_WORDS_AM[clean];
      if (KNOWN_LOCATIONS_AM[clean]) return KNOWN_LOCATIONS_AM[clean];
      return transliterateWordToEthiopic(clean);
    })
    .filter(Boolean);

  return tokens.join(" ");
}

const GOOGLE_TRANSLATE_LANGS = new Set(["en", "am", "ti", "om", "so", "sw"]);

export function canGoogleTranslate(sourceLang = "en", targetLang = "am") {
  return (
    GOOGLE_TRANSLATE_LANGS.has(sourceLang) &&
    GOOGLE_TRANSLATE_LANGS.has(targetLang)
  );
}

export async function fetchTranslation(text, sourceLang = "en", targetLang = "am") {
  if (!text || !text.trim()) return null;
  if (sourceLang === targetLang) return text;
  if (!canGoogleTranslate(sourceLang, targetLang)) return null;
  if ((targetLang === "am" || targetLang === "ti") && hasEthiopic(text)) {
    return text;
  }

  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sourceLang}&tl=${targetLang}&dt=t&q=${encodeURIComponent(
      text
    )}`;
    const response = await fetch(url);
    if (!response.ok) return null;
    const data = await response.json();
    if (Array.isArray(data?.[0])) {
      const translated = data[0].map((seg) => seg?.[0] || "").join("").trim();
      if (translated) return translated;
    }
  } catch {
    // Offline or blocked; caller falls back cleanly
  }
  return null;
}

export async function fetchAmharicTranslation(text) {
  const translated = await fetchTranslation(text, "en", "am");
  return translated && hasEthiopic(translated) ? translated : null;
}
