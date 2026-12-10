import { SEED_AVATARS, SEED_PRODUCT_PHOTOS } from "./seedIllustrations.js";
import {
  SEED_ARTISAN_TRANSLATIONS,
  SEED_PRODUCT_TRANSLATIONS,
  SEED_REQUEST_TRANSLATIONS,
  SEED_ACTIVITY_TRANSLATIONS,
  buildActivityEventTranslations,
} from "./seedTranslations.js";

const STORAGE_KEY = "artisan-story-data-v2";
const SESSION_KEY = "artisan-story-portal-session";

export const CRAFT_CATEGORIES = [
  "Basketry",
  "Pottery",
  "Textiles",
  "Woodcarving",
  "Jewelry & Metalwork",
  "Leather Goods",
  "Other",
];

export const ITEM_STATUSES = [
  "Active",
  "Tagged",
  "In Gallery",
  "Sold",
  "Archived",
];

function getBaseOrigin() {
  if (typeof window !== "undefined" && window.location?.origin) {
    return window.location.origin;
  }
  return "http://localhost:5173";
}

export function getItemPublicUrl(itemId) {
  return `${getBaseOrigin()}/story/${encodeURIComponent(itemId)}`;
}

function buildFullName(firstName = "", lastName = "") {
  return `${firstName.trim()} ${lastName.trim()}`.trim();
}

function buildSeedData() {
  const artisans = [
    {
      id: "ART-001",
      registrationNumber: "REG-2026-1001",
      firstName: "Selamawit",
      firstNameAm: "ሰላማዊት",
      lastName: "Tadesse",
      lastNameAm: "ታደሰ",
      fullName: "Selamawit Tadesse",
      fullNameAm: "ሰላማዊት ታደሰ",
      location: "Wolaita Sodo, South Ethiopia",
      locationAm: "ወላይታ ሶዶ፣ ደቡብ ኢትዮጵያ",
      craftSpecialization: "Basketry",
      profilePhoto: SEED_AVATARS.selamawit,
      personalStory:
        "Selamawit learned coiled grass basketry from her grandmother in Wolaita Sodo at age twelve. Working alongside a women's cooperative, she dyes natural reeds using bark, roots, and ochre earth to create geometric motifs that celebrate harvest and hospitality.",
      personalStoryAm:
        "ሰላማዊት በወላይታ ሶዶ በ12 ዓመቷ ከአያቷ የሳር ቅርጫት ሽመናን ተማረች። ከሴቶች የህብረት ስራ ማህበር ጋር በመስራት የተፈጥሮ ቀለሞችን በመጠቀም የምርት እና የእንግዳ ተቀባይነት ምልክቶችን ትሰራለች።",
      contactInfo: "selamawit@artisanstory.et",
      password: "demo",
      status: "Approved",
      registrationSource: "ETTE Admin",
      createdAt: "2026-11-18T09:15:00.000Z",
    },
    {
      id: "ART-002",
      registrationNumber: "REG-2026-1002",
      firstName: "Kebede",
      firstNameAm: "ከበደ",
      lastName: "Bekele",
      lastNameAm: "በቀለ",
      fullName: "Kebede Bekele",
      fullNameAm: "ከበደ በቀለ",
      location: "Gurage Zone, Central Ethiopia",
      locationAm: "ጉራጌ ዞን፣ ማዕከላዊ ኢትዮጵያ",
      craftSpecialization: "Pottery",
      profilePhoto: SEED_AVATARS.kebede,
      personalStory:
        "For over twenty-five years, Kebede has harvested mineral-rich river clay from the Gurage highlands, shaping vessels by hand without a mechanical wheel and burnishing each piece with smooth river stones before open-pit firing.",
      personalStoryAm:
        "ከሃያ አምስት ዓመታት በላይ ከበደ ከጉራጌ ደጋማ ወንዞች ሸክላ በማውጣት ያለ ማሽን በእጅ ቅርጽ ሰጥቶ በለስላሳ የወንዝ ድንጋይ በመወልወል እና በማቃጠል ያዘጋጃል።",
      contactInfo: "kebede@artisanstory.et",
      password: "demo",
      status: "Approved",
      registrationSource: "ETTE Admin",
      createdAt: "2026-11-22T11:40:00.000Z",
    },
    {
      id: "ART-003",
      registrationNumber: "REG-2026-1003",
      firstName: "Tigist",
      firstNameAm: "ትዕግስት",
      lastName: "Haile",
      lastNameAm: "ኃይሌ",
      fullName: "Tigist Haile",
      fullNameAm: "ትዕግስት ኃይሌ",
      location: "Shiro Meda, Addis Ababa",
      locationAm: "ሽሮ ሜዳ፣ አዲስ አበባ",
      craftSpecialization: "Textiles",
      profilePhoto: SEED_AVATARS.tigist,
      personalStory:
        "Tigist weaves fine hand-spun Ethiopian cotton on a traditional pit loom in Shiro Meda. Each tibeb border takes days of rhythmic shuttle work, preserving patterns passed down through three generations of Addis Ababa weavers.",
      personalStoryAm:
        "ትዕግስት በሽሮ ሜዳ በባህላዊ የጉድጓድ መሸመኛ በእጅ የተፈተለ የኢትዮጵያ ጥጥ ትሸምናለች። እያንዳንዱ የጥበብ ጠርዝ ለብዙ ቀናት በትዕግስት የሚሰራ ሲሆን ከሶስት ትውልዶች የመጣ ቅርስ ነው።",
      contactInfo: "tigist@artisanstory.et",
      password: "demo",
      status: "Approved",
      registrationSource: "Artisan Portal",
      createdAt: "2026-12-01T14:20:00.000Z",
    },
    {
      id: "ART-004",
      registrationNumber: "REG-2026-1004",
      firstName: "Dawit",
      firstNameAm: "ዳዊት",
      lastName: "Mekonnen",
      lastNameAm: "መኮንን",
      fullName: "Dawit Mekonnen",
      fullNameAm: "ዳዊት መኮንን",
      location: "Gondar, Amhara Region",
      locationAm: "ጎንደር፣ አማራ ክልል",
      craftSpecialization: "Woodcarving",
      profilePhoto: "",
      personalStory:
        "Dawit carves ceremonial Ethiopian olive-wood bowls, crosses, and coffee trays using chisels forged in his family workshop in Gondar.",
      personalStoryAm:
        "ዳዊት በጎንደር በሚገኘው የቤተሰብ የእጅ ጥበብ ቦታ የተሰሩ መሮዎችን በመጠቀም ባህላዊ የወይራ እንጨት ጎድጓዳ ሳህኖችን፣ መስቀሎችን እና የቡና ትሪዎችን ይቀርጻል።",
      contactInfo: "dawit@artisanstory.et",
      password: "demo",
      status: "Pending",
      registrationSource: "Artisan Portal",
      createdAt: "2026-12-06T10:10:00.000Z",
    },
  ];

  const products = [
    {
      id: "PRD-001",
      name: "Traditional Handmade Basket (Mesob & Agelgil)",
      nameAm: "ባህላዊ የእጅ ስራ ቅርጫት (መሶብ እና አገልግል)",
      category: "Basketry",
      craftSpecialization: "Coiled Highland Grass Basketry",
      craftSpecializationAm: "በእጅ የተጠቀለለ የደጋ ሳር ቅርጫት ስራ",
      description:
        "Hand-coiled ceremonial and household basket woven tightly from highland grasses with naturally dyed geometric bands and a fitted conical lid.",
      descriptionAm:
        "በደጋ ሳር እና በተፈጥሮ ቀለም በተነከሩ የጂኦሜትሪክ ንድፎች በጥንቃቄ በእጅ የተሰራ፣ ክዳን ያለው ባህላዊ የመሶብ እና የአገልግል ቅርጫት።",
      materials:
        "Sun-dried highland sedge grass (sefed), enset fiber cord, and plant-based natural dyes.",
      materialsAm:
        "በፀሐይ የደረቀ የደጋ ሳር (ሰፌድ)፣ የእንሰት ቃጫ እና ከተክሎች የተዘጋጁ የተፈጥሮ ቀለሞች።",
      techniques:
        "Spiral coil stitching bound with split reed strands using a hand-forged awl; takes 9 to 12 days per basket.",
      techniquesAm:
        "በእጅ በተሰራ ወስፌ ሳርን እየጠቀለሉ በመስፋት የሚዘጋጅ ሲሆን አንድ ቅርጫት ከ9 እስከ 12 ቀናት ይወስዳል።",
      culturalBackground:
        "In Ethiopian homes, woven baskets are central to communal dining and hospitality, symbolizing unity, abundance, and shared meals.",
      culturalBackgroundAm:
        "በኢትዮጵያ ቤቶች ውስጥ የሳር ቅርጫቶች የጋራ ማዕድ እና የእንግዳ ተቀባይነት ማዕከል ሲሆኑ አንድነትን እና በረከትን ያመለክታሉ።",
      personalStory:
        "Selamawit learned coiled grass basketry from her grandmother in Wolaita Sodo at age twelve. Working alongside a women's cooperative, she dyes natural reeds using bark, roots, and ochre earth to create geometric motifs that celebrate harvest and hospitality.",
      personalStoryAm:
        "ሰላማዊት በወላይታ ሶዶ በ12 ዓመቷ ከአያቷ የሳር ቅርጫት ሽመናን ተማረች። ከሴቶች የህብረት ስራ ማህበር ጋር በመስራት የተፈጥሮ ቀለሞችን በመጠቀም የምርት እና የእንግዳ ተቀባይነት ምልክቶችን ትሰራለች።",
      photos: [SEED_PRODUCT_PHOTOS.basket, SEED_PRODUCT_PHOTOS.basketDetail],
      artisanId: "ART-001",
      status: "Approved",
      createdAt: "2026-11-20T10:00:00.000Z",
    },
    {
      id: "PRD-002",
      name: "Hand-Burnished Black Clay Jebena",
      nameAm: "በእጅ የተለሰለሰ ጥቁር የሸክላ ጀበና",
      category: "Pottery",
      craftSpecialization: "Hand-Burnished River Clay Pottery",
      craftSpecializationAm: "በእጅ የተለሰለሰ የወንዝ ሸክላ ስራ",
      description:
        "Traditional Ethiopian coffee brewing vessel sculpted by hand with a slender spout, rounded belly, and charcoal-smoked satin finish.",
      descriptionAm:
        "ቀጭን አንገት፣ ክብ ሆድ እና በጭስ የጠቆረ ለስላሳ ገጽታ ያለው፣ በእጅ ተቀርጾ የተሰራ ባህላዊ የኢትዮጵያ የቡና መፍያ ጀበና።",
      materials:
        "Local Gurage red and grey alluvial clay tempered with fine river sand.",
      materialsAm:
        "ከጉራጌ አካባቢ የተገኘ ቀይ እና ግራጫ የወንዝ ሸክላ ከደቃቅ የወንዝ አሸዋ ጋር የተቀላቀለ።",
      techniques:
        "Coil-built by hand, polished with river pebbles, fired over eucalyptus embers, and smoked in dry chaff for a deep matte black luster.",
      techniquesAm:
        "በእጅ ተቀርጾ በወንዝ ጠጠር የሚለሰለስ እና በባህር ዛፍ ፍም ተተኩሶ ጥቁር ገጽታ እንዲይዝ በጭስ የሚታጠን።",
      culturalBackground:
        "The jebena anchors the Ethiopian Buna (coffee) ceremony—a cherished ritual of conversation, respect, and neighborhood connection.",
      culturalBackgroundAm:
        "ጀበና የኢትዮጵያ የቡና ስነ ስርዓት መሰረት ሲሆን የውይይት፣ የክብር እና የጎረቤት ትስስር ምልክት ነው።",
      personalStory:
        "For over twenty-five years, Kebede has harvested mineral-rich river clay from the Gurage highlands, shaping vessels by hand without a mechanical wheel and burnishing each piece with smooth river stones before open-pit firing.",
      personalStoryAm:
        "ከሃያ አምስት ዓመታት በላይ ከበደ ከጉራጌ ደጋማ ወንዞች ሸክላ በማውጣት ያለ ማሽን በእጅ ቅርጽ ሰጥቶ በለስላሳ የወንዝ ድንጋይ በመወልወል እና በማቃጠል ያዘጋጃል።",
      photos: [SEED_PRODUCT_PHOTOS.pottery],
      artisanId: "ART-002",
      status: "Approved",
      createdAt: "2026-11-25T15:10:00.000Z",
    },
    {
      id: "PRD-003",
      name: "Hand-Spun Cotton Netela Scarf",
      nameAm: "በእጅ የተፈተለ የጥጥ ነጠላ",
      category: "Textiles",
      craftSpecialization: "Pit-Loom Tibeb Cotton Weaving",
      craftSpecializationAm: "በጉድጓድ መሸመኛ የጥበብ ጥጥ ሽመና",
      description:
        "Lightweight breathable handloom cotton wrap finished with hand-knotted fringes and an intricate terracotta-and-olive tibeb border.",
      descriptionAm:
        "ቀላል እና አየር የሚያስገባ በእጅ የተሸመነ የጥጥ ነጠላ፤ በእጅ የተቋጠረ ዘርፍ እና ውብ የጥበብ ጠርዝ ያለው።",
      materials:
        "100% locally grown hand-spun Ethiopian cotton and dyed cotton accent threads.",
      materialsAm:
        "100% በሀገር ውስጥ የበቀለ በእጅ የተፈተለ የኢትዮጵያ ጥጥ እና ቀለም የተነከሩ የጥበብ ክሮች።",
      techniques:
        "Double-heddle traditional pit-loom weaving with supplementary weft patterning along the border.",
      techniquesAm:
        "በባህላዊ የጉድጓድ መሸመኛ እና በጥበብ ንድፍ አሰራር በእጅ የሚሸመን።",
      culturalBackground:
        "Worn for holidays, church gatherings, and celebrations across Ethiopia, the netela expresses dignity, grace, and regional heritage.",
      culturalBackgroundAm:
        "በመላው ኢትዮጵያ በበዓላት፣ በቤተክርስቲያን እና በክብረ በዓላት የሚለበሰው ነጠላ ክብርን፣ ውበትን እና ባህላዊ ቅርስን ይገልጻል።",
      personalStory:
        "Tigist weaves fine hand-spun Ethiopian cotton on a traditional pit loom in Shiro Meda. Each tibeb border takes days of rhythmic shuttle work, preserving patterns passed down through three generations of Addis Ababa weavers.",
      personalStoryAm:
        "ትዕግስት በሽሮ ሜዳ በባህላዊ የጉድጓድ መሸመኛ በእጅ የተፈተለ የኢትዮጵያ ጥጥ ትሸምናለች። እያንዳንዱ የጥበብ ጠርዝ ለብዙ ቀናት በትዕግስት የሚሰራ ሲሆን ከሶስት ትውልዶች የመጣ ቅርስ ነው።",
      photos: [SEED_PRODUCT_PHOTOS.textile],
      artisanId: "ART-003",
      status: "Approved",
      createdAt: "2026-12-03T08:30:00.000Z",
    },
  ];

  const items = [
    {
      id: "ITM-001",
      productId: "PRD-001",
      artisanId: "ART-001",
      registrationDate: "2026-11-20T10:05:00.000Z",
      status: "Active",
    },
    {
      id: "ITM-002",
      productId: "PRD-001",
      artisanId: "ART-001",
      registrationDate: "2026-11-20T10:05:00.000Z",
      status: "Tagged",
    },
    {
      id: "ITM-003",
      productId: "PRD-001",
      artisanId: "ART-001",
      registrationDate: "2026-11-20T10:05:00.000Z",
      status: "Active",
    },
    {
      id: "ITM-004",
      productId: "PRD-002",
      artisanId: "ART-002",
      registrationDate: "2026-11-25T15:12:00.000Z",
      status: "Active",
    },
    {
      id: "ITM-005",
      productId: "PRD-002",
      artisanId: "ART-002",
      registrationDate: "2026-11-25T15:12:00.000Z",
      status: "Tagged",
    },
    {
      id: "ITM-006",
      productId: "PRD-003",
      artisanId: "ART-003",
      registrationDate: "2026-12-03T08:35:00.000Z",
      status: "Active",
    },
  ];

  const requests = [
    {
      id: "REQ-001",
      type: "Artisan Registration",
      artisanId: "ART-004",
      title: "New artisan registration: Dawit Mekonnen",
      titleAm: "አዲስ የባለሙያ ምዝገባ፡ ዳዊት መኮንን",
      details:
        "Woodcarving artisan in Gondar, Amhara Region submitted self-registration via Artisan Portal.",
      detailsAm:
        "በጎንደር፣ አማራ ክልል የሚገኝ የእንጨት ቅርጽ ባለሙያ በባለሙያ ፖርታል በኩል የምዝገባ ጥያቄ አቅርቧል።",
      status: "Pending",
      reviewNote: "",
      submittedAt: "2026-12-06T10:10:00.000Z",
    },
    {
      id: "REQ-002",
      type: "Additional Item Tags",
      artisanId: "ART-003",
      productId: "PRD-003",
      quantity: 3,
      title: "Request 3 additional QR item tags for PRD-003",
      titleAm: "ለ PRD-003 ተጨማሪ 3 የQR እቃ መለያዎች ጥያቄ",
      details:
        "Tigist Haile completed 3 new Hand-Spun Cotton Netela Scarves for market tagging.",
      detailsAm:
        "ትዕግስት ኃይሌ ለገበያ መለያ የሚውሉ 3 አዳዲስ በእጅ የተፈተሉ የጥጥ ነጠላዎችን አጠናቃለች።",
      status: "Pending",
      reviewNote: "",
      submittedAt: "2026-12-07T09:15:00.000Z",
    },
    {
      id: "REQ-003",
      type: "Artisan Registration",
      artisanId: "ART-003",
      title: "New artisan registration: Tigist Haile",
      titleAm: "አዲስ የባለሙያ ምዝገባ፡ ትዕግስት ኃይሌ",
      details:
        "Textiles weaver in Shiro Meda, Addis Ababa registered via Artisan Portal.",
      detailsAm:
        "በሽሮ ሜዳ፣ አዲስ አበባ የጨርቃጨርቅ ሸማኔ በባለሙያ ፖርታል ተመዝግባለች።",
      status: "Approved",
      reviewNote: "Verified weaver profile.",
      reviewNoteAm: "የተረጋገጠ የሸማኔ መገለጫ።",
      submittedAt: "2026-12-01T14:20:00.000Z",
      reviewedAt: "2026-12-01T16:00:00.000Z",
    },
  ];

  const activities = [
    {
      id: "ACT-001",
      type: "artisan",
      title: "New registration request",
      titleAm: "አዲስ የምዝገባ ጥያቄ",
      detail: "Dawit Mekonnen (ART-004 · Gondar)",
      detailAm: "ዳዊት መኮንን (ART-004 · ጎንደር)",
      timestamp: "2026-12-06T10:10:00.000Z",
    },
    {
      id: "ACT-002",
      type: "item",
      title: "QR codes generated",
      titleAm: "የQR መለያዎች ተፈጥረዋል",
      detail: "ITM-006 for Hand-Spun Cotton Netela Scarf",
      detailAm: "ITM-006 ለበእጅ የተፈተለ የጥጥ ነጠላ",
      timestamp: "2026-12-03T08:35:00.000Z",
    },
    {
      id: "ACT-003",
      type: "product",
      title: "New product registered",
      titleAm: "አዲስ ምርት ተመዝግቧል",
      detail: "PRD-003 · Hand-Spun Cotton Netela Scarf",
      detailAm: "PRD-003 · በእጅ የተፈተለ የጥጥ ነጠላ",
      timestamp: "2026-12-03T08:30:00.000Z",
    },
  ];

  return {
    artisans: artisans.map((a) => ({
      ...a,
      translations: SEED_ARTISAN_TRANSLATIONS[a.id] || {},
    })),
    products: products.map((p) => ({
      ...p,
      translations: SEED_PRODUCT_TRANSLATIONS[p.id] || {},
    })),
    items,
    requests: requests.map((r) => ({
      ...r,
      translations: SEED_REQUEST_TRANSLATIONS[r.id] || {},
    })),
    activities: activities.map((act) => ({
      ...act,
      translations: SEED_ACTIVITY_TRANSLATIONS[act.id] || {},
    })),
  };
}

function mergeTranslations(seedMap = {}, savedMap = {}) {
  const merged = { ...seedMap };
  for (const [langCode, fields] of Object.entries(savedMap || {})) {
    merged[langCode] = { ...(merged[langCode] || {}), ...(fields || {}) };
  }
  return merged;
}

function nextPrefixedId(records, prefix) {
  let max = 0;
  const regex = new RegExp(`^${prefix}-(\\d+)$`);
  for (const rec of records) {
    const match = typeof rec.id === "string" ? rec.id.match(regex) : null;
    if (match) {
      const num = Number.parseInt(match[1], 10);
      if (num > max) max = num;
    }
  }
  return `${prefix}-${String(max + 1).padStart(3, "0")}`;
}

function nextRegistrationNumber(artisans) {
  let max = 1000;
  for (const a of artisans) {
    const match =
      typeof a.registrationNumber === "string"
        ? a.registrationNumber.match(/(\d+)$/)
        : null;
    if (match) {
      const n = Number.parseInt(match[1], 10);
      if (n > max) max = n;
    }
  }
  return `REG-2026-${max + 1}`;
}

function saveStore(store) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("artisan-story-store-updated"));
  }
  return store;
}

export function getStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      const seed = buildSeedData();
      const seedArtisanMap = new Map(seed.artisans.map((a) => [a.id, a]));
      const seedProductMap = new Map(seed.products.map((p) => [p.id, p]));
      const seedRequestMap = new Map(seed.requests.map((r) => [r.id, r]));
      const seedActivityMap = new Map(seed.activities.map((act) => [act.id, act]));

      const artisans = (Array.isArray(parsed.artisans) ? parsed.artisans : []).map(
        (a) => {
          const s = seedArtisanMap.get(a.id);
          if (!s) return a;
          return {
            ...a,
            firstNameAm: a.firstNameAm || s.firstNameAm,
            lastNameAm: a.lastNameAm || s.lastNameAm,
            fullNameAm: a.fullNameAm || s.fullNameAm,
            locationAm: a.locationAm || s.locationAm,
            personalStoryAm: a.personalStoryAm || s.personalStoryAm,
            translations: mergeTranslations(s.translations, a.translations),
          };
        }
      );

      const products = (Array.isArray(parsed.products) ? parsed.products : []).map(
        (p) => {
          const s = seedProductMap.get(p.id);
          if (!s) return p;
          return {
            ...p,
            nameAm: p.nameAm || s.nameAm,
            descriptionAm: p.descriptionAm || s.descriptionAm,
            materialsAm: p.materialsAm || s.materialsAm,
            techniquesAm: p.techniquesAm || s.techniquesAm,
            culturalBackgroundAm:
              p.culturalBackgroundAm || s.culturalBackgroundAm,
            craftSpecialization: p.craftSpecialization || s.craftSpecialization,
            craftSpecializationAm:
              p.craftSpecializationAm || s.craftSpecializationAm,
            personalStory: p.personalStory || s.personalStory,
            personalStoryAm: p.personalStoryAm || s.personalStoryAm,
            translations: mergeTranslations(s.translations, p.translations),
          };
        }
      );

      const requests = (Array.isArray(parsed.requests) ? parsed.requests : []).map(
        (r) => {
          const s = seedRequestMap.get(r.id);
          if (!s) return r;
          return {
            ...r,
            titleAm: r.titleAm || s.titleAm,
            detailsAm: r.detailsAm || s.detailsAm,
            reviewNoteAm: r.reviewNoteAm || s.reviewNoteAm,
            translations: mergeTranslations(s.translations, r.translations),
          };
        }
      );

      const activities = (
        Array.isArray(parsed.activities) ? parsed.activities : []
      ).map((act) => {
        const s = seedActivityMap.get(act.id);
        if (!s) return act;
        return {
          ...act,
          titleAm: act.titleAm || s.titleAm,
          detailAm: act.detailAm || s.detailAm,
          translations: mergeTranslations(s.translations, act.translations),
        };
      });

      return {
        artisans,
        products,
        items: Array.isArray(parsed.items) ? parsed.items : [],
        requests,
        activities,
      };
    }

    const seeded = buildSeedData();
    saveStore(seeded);
    return seeded;
  } catch (error) {
    console.error("Failed to read artisan-story store:", error);
    const fallback = buildSeedData();
    saveStore(fallback);
    return fallback;
  }
}

export function resetDemoData() {
  const seeded = buildSeedData();
  saveStore(seeded);
  logoutPortal();
  return seeded;
}

function appendActivity(
  store,
  type,
  title,
  detail,
  titleAm = "",
  detailAm = "",
  translations = undefined
) {
  const entry = {
    id: `ACT-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    type,
    title,
    titleAm: titleAm || "",
    detail,
    detailAm: detailAm || "",
    ...(translations ? { translations } : {}),
    timestamp: new Date().toISOString(),
  };
  store.activities = [entry, ...(store.activities || [])].slice(0, 40);
}

/* ---------------- PORTAL AUTH / SESSION ---------------- */

export function getPortalSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function getCurrentPortalArtisan() {
  const session = getPortalSession();
  if (!session?.artisanId) return null;
  return getArtisanById(session.artisanId);
}

export function loginPortalById(artisanId) {
  const artisan = getArtisanById(artisanId);
  if (!artisan) return null;
  localStorage.setItem(SESSION_KEY, JSON.stringify({ artisanId: artisan.id }));
  return artisan;
}

export function loginPortal(identifier, password = "") {
  const q = (identifier || "").trim().toLowerCase();
  if (!q) {
    return {
      ok: false,
      errorCode: "missingId",
      error: "Please enter your Artisan ID, email, or name.",
    };
  }

  const artisan = getArtisans().find(
    (a) =>
      a.id.toLowerCase() === q ||
      (a.registrationNumber || "").toLowerCase() === q ||
      (a.contactInfo || "").toLowerCase() === q ||
      (a.fullName || "").toLowerCase() === q ||
      (a.fullNameAm || "").toLowerCase() === q
  );

  if (!artisan) {
    return {
      ok: false,
      errorCode: "notFound",
      error: "No artisan account matched that ID, contact, or name.",
    };
  }

  if (artisan.password && password && artisan.password !== password) {
    return {
      ok: false,
      errorCode: "badPassword",
      error: "Incorrect password. Try 'demo' for sample accounts.",
    };
  }

  localStorage.setItem(SESSION_KEY, JSON.stringify({ artisanId: artisan.id }));
  return { ok: true, artisan };
}

export function logoutPortal() {
  localStorage.removeItem(SESSION_KEY);
}

/* ---------------- ARTISANS ---------------- */

export function getArtisans() {
  return getStore().artisans;
}

export function getArtisanById(artisanId) {
  return getArtisans().find((a) => a.id === artisanId) || null;
}

export function createArtisan(data, options = {}) {
  const store = getStore();
  const id = nextPrefixedId(store.artisans, "ART");
  const registrationNumber = nextRegistrationNumber(store.artisans);
  const source = options.source || "Artisan Portal";
  const status =
    options.status || (source === "ETTE Admin" ? "Approved" : "Pending");
  const inputLang = data.inputLang || "en";
  const isAm = inputLang === "am";

  const firstName = (data.firstName || "").trim();
  const lastName = (data.lastName || "").trim();
  const fullName =
    buildFullName(firstName, lastName) || (data.fullName || "").trim();
  const location = (data.location || "").trim();
  const craftSpecialization = (data.craftSpecialization || "").trim();
  const personalStory = (data.personalStory || "").trim();

  const artisan = {
    id,
    registrationNumber,
    firstName: firstName || fullName.split(" ")[0] || "",
    firstNameAm: (data.firstNameAm || (isAm ? firstName : "")).trim(),
    lastName: lastName || fullName.split(" ").slice(1).join(" ") || "",
    lastNameAm: (data.lastNameAm || (isAm ? lastName : "")).trim(),
    fullName,
    fullNameAm: (data.fullNameAm || (isAm ? fullName : "")).trim(),
    location,
    locationAm: (data.locationAm || (isAm ? location : "")).trim(),
    craftSpecialization,
    craftSpecializationAm: (
      data.craftSpecializationAm || (isAm ? craftSpecialization : "")
    ).trim(),
    profilePhoto: data.profilePhoto || "",
    personalStory,
    personalStoryAm: (
      data.personalStoryAm || (isAm ? personalStory : "")
    ).trim(),
    translations: {
      [inputLang]: {
        firstName,
        lastName,
        fullName,
        location,
        craftSpecialization,
        personalStory,
      },
    },
    contactInfo: (data.contactInfo || "").trim(),
    password: (data.password || "demo").trim(),
    inputLang,
    status,
    registrationSource: source,
    createdAt: new Date().toISOString(),
  };

  store.artisans = [artisan, ...store.artisans];

  if (status === "Pending") {
    const reqId = nextPrefixedId(store.requests, "REQ");
    const reqTitle = `New artisan registration: ${artisan.fullName}`;
    const reqTitleAm = `አዲስ የባለሙያ ምዝገባ፡ ${artisan.fullNameAm || artisan.fullName}`;
    const reqDetails = `${
      artisan.craftSpecialization
        ? `${artisan.craftSpecialization} artisan`
        : "Artisan"
    } in ${artisan.location} submitted self-registration via Artisan Portal.`;
    const reqDetailsAm = `በ${artisan.locationAm || artisan.location} የሚገኙ ባለሙያ በባለሙያ ፖርታል በኩል የምዝገባ ጥያቄ አቅርበዋል።`;

    store.requests = [
      {
        id: reqId,
        type: "Artisan Registration",
        artisanId: artisan.id,
        title: reqTitle,
        titleAm: reqTitleAm,
        details: reqDetails,
        detailsAm: reqDetailsAm,
        translations: {
          ti: {
            title: `ሓድሽ ምዝገባ በዓል ሞያ፡ ${artisan.fullName}`,
            details: `ኣብ ${artisan.location} ዝርከብ በዓል ሞያ ብፖርታል በዓል ሞያ ሕቶ ምዝገባ ኣቕሪቡ።`,
          },
          om: {
            title: `Galmee ogeessaa haaraa: ${artisan.fullName}`,
            details: `Ogeessi ${artisan.location} irraa karaa Poortaalii Ogeessaa ofiin galmaa'e.`,
          },
          aa: {
            title: `Qusba taamabeynah kutbe: ${artisan.fullName}`,
            details: `${artisan.location} addal yan taamabeyni taamabeynah booxaak isih kutbe essero rubte.`,
          },
          so: {
            title: `Diiwaangelin farsamayaqaan cusub: ${artisan.fullName}`,
            details: `Farsamayaqaan jooga ${artisan.location} ayaa soo gudbiyay codsi is-diiwaangelin ah.`,
          },
          sw: {
            title: `Usajili mpya wa fundi: ${artisan.fullName}`,
            details: `Fundi katika ${artisan.location} amewasilisha ombi la usajili kupitia Lango la Fundi.`,
          },
          wal: {
            title: `Ooratta hiillanchchaa xaafuwaa: ${artisan.fullName}`,
            details: `${artisan.location}ppe hiillanchchay Hiillanchchaa Penggiyaara xaafuwaa oychchaa kiittiis.`,
          },
        },
        status: "Pending",
        reviewNote: "",
        submittedAt: artisan.createdAt,
      },
      ...store.requests,
    ];
  }

  appendActivity(
    store,
    "artisan",
    source === "ETTE Admin"
      ? "Artisan registered by ETTE Admin"
      : "New artisan registration request",
    `${artisan.fullName} (${artisan.id} · ${artisan.location})`,
    source === "ETTE Admin"
      ? "ባለሙያ በETTE አስተዳደር ተመዝግቧል"
      : "አዲስ የባለሙያ ምዝገባ ጥያቄ",
    `${artisan.fullNameAm || artisan.fullName} (${artisan.id} · ${
      artisan.locationAm || artisan.location
    })`,
    buildActivityEventTranslations(
      source === "ETTE Admin" ? "artisanCreatedAdmin" : "artisanCreatedPortal",
      {
        artisanName: artisan.fullName,
        artisanNameAm: artisan.fullNameAm,
        artisanId: artisan.id,
        location: artisan.location,
        locationAm: artisan.locationAm,
      }
    )
  );
  saveStore(store);
  return artisan;
}

export function updateArtisan(artisanId, updates) {
  const store = getStore();
  let updated = null;
  store.artisans = store.artisans.map((artisan) => {
    if (artisan.id !== artisanId) return artisan;
    const inputLang = updates.inputLang || artisan.inputLang || "en";
    const isAm = inputLang === "am";
    const nextFirst =
      updates.firstName !== undefined
        ? updates.firstName.trim()
        : artisan.firstName;
    const nextLast =
      updates.lastName !== undefined
        ? updates.lastName.trim()
        : artisan.lastName;
    const nextFull =
      buildFullName(nextFirst, nextLast) ||
      (updates.fullName ?? artisan.fullName);
    const nextLoc =
      updates.location !== undefined
        ? updates.location.trim()
        : artisan.location;
    const keepBase = inputLang !== "en" && artisan.inputLang !== inputLang;

    updated = {
      ...artisan,
      ...updates,
      firstName:
        keepBase && artisan.firstName ? artisan.firstName : nextFirst,
      lastName: keepBase && artisan.lastName ? artisan.lastName : nextLast,
      fullName: keepBase && artisan.fullName ? artisan.fullName : nextFull,
      location: keepBase && artisan.location ? artisan.location : nextLoc,
      firstNameAm: isAm ? nextFirst : updates.firstNameAm ?? artisan.firstNameAm,
      lastNameAm: isAm ? nextLast : updates.lastNameAm ?? artisan.lastNameAm,
      fullNameAm: isAm ? nextFull : updates.fullNameAm ?? artisan.fullNameAm,
      locationAm: isAm ? nextLoc : updates.locationAm ?? artisan.locationAm,
      translations: {
        ...(artisan.translations || {}),
        [inputLang]: {
          ...(artisan.translations?.[inputLang] || {}),
          firstName: nextFirst,
          lastName: nextLast,
          fullName: nextFull,
          location: nextLoc,
        },
      },
      id: artisan.id,
      updatedAt: new Date().toISOString(),
    };
    return updated;
  });

  if (updated) {
    appendActivity(
      store,
      "artisan",
      "Artisan profile updated",
      `${updated.fullName} (${updated.id})`,
      "የባለሙያ መገለጫ ተዘምኗል",
      `${updated.fullNameAm || updated.fullName} (${updated.id})`,
      buildActivityEventTranslations("artisanUpdated", {
        artisanName: updated.fullName,
        artisanNameAm: updated.fullNameAm,
        artisanId: updated.id,
      })
    );
    saveStore(store);
  }
  return updated;
}

/* ---------------- APPROVAL REQUESTS ---------------- */

export function getRequests() {
  return getStore().requests;
}

export function submitArtisanRequest({
  type,
  artisanId,
  productId = null,
  quantity = null,
  title,
  titleAm = "",
  details,
  detailsAm = "",
  translations = undefined,
}) {
  const store = getStore();
  const id = nextPrefixedId(store.requests, "REQ");
  const req = {
    id,
    type,
    artisanId,
    productId,
    quantity,
    title,
    titleAm,
    details,
    detailsAm,
    ...(translations ? { translations } : {}),
    status: "Pending",
    reviewNote: "",
    submittedAt: new Date().toISOString(),
  };
  store.requests = [req, ...store.requests];
  const activityTranslations = {};
  if (translations) {
    for (const [langCode, vals] of Object.entries(translations)) {
      activityTranslations[langCode] = {
        title: `${type} submitted`,
        detail: vals.title || title,
      };
    }
  }
  appendActivity(
    store,
    "artisan",
    `${type} submitted`,
    title,
    "ጥያቄ ቀርቧል",
    titleAm || title,
    Object.keys(activityTranslations).length > 0 ? activityTranslations : undefined
  );
  saveStore(store);
  return req;
}

export function reviewRequest(requestId, decision, reviewNote = "") {
  // decision: "Approved" | "Rejected"
  const store = getStore();
  const target = store.requests.find((r) => r.id === requestId);
  if (!target) return null;

  const now = new Date().toISOString();
  target.status = decision;
  target.reviewNote = reviewNote;
  target.reviewedAt = now;

  if (target.type === "Artisan Registration") {
    store.artisans = store.artisans.map((a) =>
      a.id === target.artisanId ? { ...a, status: decision, updatedAt: now } : a
    );
  } else if (
    target.type === "Additional Item Tags" &&
    decision === "Approved" &&
    target.productId
  ) {
    const product = store.products.find((p) => p.id === target.productId);
    if (product) {
      const count = Math.max(1, Number.parseInt(target.quantity, 10) || 1);
      const workingItems = [...store.items];
      for (let i = 0; i < count; i += 1) {
        const itemId = nextPrefixedId(workingItems, "ITM");
        workingItems.unshift({
          id: itemId,
          productId: product.id,
          artisanId: product.artisanId,
          registrationDate: now,
          status: "Active",
        });
      }
      store.items = workingItems;
    }
  } else if (target.type === "New Product" && target.productId) {
    store.products = store.products.map((p) =>
      p.id === target.productId ? { ...p, status: decision, updatedAt: now } : p
    );
  }

  const isApproved = decision === "Approved";
  appendActivity(
    store,
    "artisan",
    `Request ${decision.toLowerCase()}`,
    `${target.title}${reviewNote ? ` (${reviewNote})` : ""}`,
    isApproved ? "ጥያቄው ጸድቋል" : "ጥያቄው ውድቅ ተደርጓል",
    `${target.titleAm || target.title}${reviewNote ? ` (${reviewNote})` : ""}`,
    buildActivityEventTranslations("requestReviewed", {
      decision,
      requestTitle: target.title,
      requestTitleAm: target.titleAm,
      reviewNote,
    })
  );
  saveStore(store);
  return target;
}

/* ---------------- PRODUCTS ---------------- */

export function getProducts() {
  return getStore().products;
}

export function getProductById(productId) {
  return getProducts().find((p) => p.id === productId) || null;
}

export function getProductsByArtisan(artisanId) {
  return getProducts().filter((p) => p.artisanId === artisanId);
}

export function createProduct(productData, quantity = 1) {
  const store = getStore();
  const productId = nextPrefixedId(store.products, "PRD");
  const count = Math.max(1, Math.min(100, Number.parseInt(quantity, 10) || 1));
  const inputLang = productData.inputLang || "en";
  const isAm = inputLang === "am";

  const photos = Array.isArray(productData.photos)
    ? productData.photos.filter(Boolean)
    : productData.photo
    ? [productData.photo]
    : [];

  const name = (productData.name || "").trim();
  const craftSpecialization = (productData.craftSpecialization || "").trim();
  const description = (productData.description || "").trim();
  const materials = (productData.materials || "").trim();
  const techniques = (productData.techniques || "").trim();
  const culturalBackground = (productData.culturalBackground || "").trim();
  const personalStory = (productData.personalStory || "").trim();

  const product = {
    id: productId,
    name,
    nameAm: (productData.nameAm || (isAm ? name : "")).trim(),
    category: (productData.category || "Basketry").trim(),
    craftSpecialization,
    craftSpecializationAm: (
      productData.craftSpecializationAm || (isAm ? craftSpecialization : "")
    ).trim(),
    description,
    descriptionAm: (productData.descriptionAm || (isAm ? description : "")).trim(),
    materials,
    materialsAm: (productData.materialsAm || (isAm ? materials : "")).trim(),
    techniques,
    techniquesAm: (productData.techniquesAm || (isAm ? techniques : "")).trim(),
    culturalBackground,
    culturalBackgroundAm: (
      productData.culturalBackgroundAm || (isAm ? culturalBackground : "")
    ).trim(),
    personalStory,
    personalStoryAm: (
      productData.personalStoryAm || (isAm ? personalStory : "")
    ).trim(),
    translations: {
      [inputLang]: {
        name,
        craftSpecialization,
        description,
        materials,
        techniques,
        culturalBackground,
        personalStory,
      },
    },
    inputLang,
    photos,
    artisanId: productData.artisanId,
    status: productData.status || "Approved",
    createdAt: new Date().toISOString(),
  };

  store.products = [product, ...store.products];

  const createdItems = [];
  const workingItems = [...store.items];
  const now = new Date().toISOString();

  for (let i = 0; i < count; i += 1) {
    const itemId = nextPrefixedId(workingItems, "ITM");
    const item = {
      id: itemId,
      productId,
      artisanId: product.artisanId,
      registrationDate: now,
      status: "Active",
    };
    workingItems.unshift(item);
    createdItems.push(item);
  }

  store.items = workingItems;

  appendActivity(
    store,
    "product",
    "New product & QR items created",
    `${product.id} · ${product.name} (${createdItems.length} item${
      createdItems.length === 1 ? "" : "s"
    })`,
    "አዲስ ምርት እና የQR መለያዎች ተፈጥረዋል",
    `${product.id} · ${product.nameAm || product.name} (${createdItems.length} እቃዎች)`,
    buildActivityEventTranslations("productCreated", {
      productId: product.id,
      productName: product.name,
      productNameAm: product.nameAm,
      count: createdItems.length,
    })
  );
  saveStore(store);
  return { product, items: createdItems };
}

export function updateProduct(productId, updates) {
  const store = getStore();
  let updated = null;
  const inputLang = updates.inputLang || "en";
  const isAm = inputLang === "am";
  store.products = store.products.map((p) => {
    if (p.id !== productId) return p;
    const keepBase = inputLang !== "en" && p.inputLang !== inputLang;
    const pickField = (key) => {
      const val = updates[key];
      if (val === undefined) return p[key];
      if (keepBase && p[key]) return p[key];
      return val.trim();
    };
    const pickAmField = (key) => {
      const amKey = `${key}Am`;
      if (isAm && updates[key] !== undefined) return updates[key].trim();
      return updates[amKey] !== undefined ? updates[amKey].trim() : p[amKey];
    };

    const nextLangFields = {};
    for (const key of [
      "name",
      "craftSpecialization",
      "description",
      "materials",
      "techniques",
      "culturalBackground",
      "personalStory",
    ]) {
      if (updates[key] !== undefined) {
        nextLangFields[key] = updates[key].trim();
      }
    }

    updated = {
      ...p,
      ...updates,
      name: pickField("name"),
      nameAm: pickAmField("name"),
      craftSpecialization: pickField("craftSpecialization"),
      craftSpecializationAm: pickAmField("craftSpecialization"),
      description: pickField("description"),
      descriptionAm: pickAmField("description"),
      materials: pickField("materials"),
      materialsAm: pickAmField("materials"),
      techniques: pickField("techniques"),
      techniquesAm: pickAmField("techniques"),
      culturalBackground: pickField("culturalBackground"),
      culturalBackgroundAm: pickAmField("culturalBackground"),
      personalStory: pickField("personalStory"),
      personalStoryAm: pickAmField("personalStory"),
      translations: {
        ...(p.translations || {}),
        [inputLang]: {
          ...(p.translations?.[inputLang] || {}),
          ...nextLangFields,
        },
      },
      id: p.id,
      updatedAt: new Date().toISOString(),
    };
    return updated;
  });

  if (updated) {
    if (updates.artisanId) {
      store.items = store.items.map((item) =>
        item.productId === productId
          ? { ...item, artisanId: updates.artisanId }
          : item
      );
    }
    appendActivity(
      store,
      "product",
      "Product record updated",
      `${updated.id} · ${updated.name}`,
      "የምርት መረጃ ተዘምኗል",
      `${updated.id} · ${updated.nameAm || updated.name}`,
      buildActivityEventTranslations("productUpdated", {
        productId: updated.id,
        productName: updated.name,
        productNameAm: updated.nameAm,
      })
    );
    saveStore(store);
  }
  return updated;
}

/* ---------------- INDIVIDUAL ITEMS ---------------- */

export function getItems() {
  return getStore().items;
}

export function getItemById(itemId) {
  return getItems().find((i) => i.id === itemId) || null;
}

export function getItemsByProduct(productId) {
  return getItems().filter((i) => i.productId === productId);
}

export function getItemsByArtisan(artisanId) {
  return getItems().filter((i) => i.artisanId === artisanId);
}

export function addItemsToProduct(productId, quantity = 1) {
  const store = getStore();
  const product = store.products.find((p) => p.id === productId);
  if (!product) return [];

  const count = Math.max(1, Math.min(100, Number.parseInt(quantity, 10) || 1));
  const workingItems = [...store.items];
  const createdItems = [];
  const now = new Date().toISOString();

  for (let i = 0; i < count; i += 1) {
    const itemId = nextPrefixedId(workingItems, "ITM");
    const item = {
      id: itemId,
      productId: product.id,
      artisanId: product.artisanId,
      registrationDate: now,
      status: "Active",
    };
    workingItems.unshift(item);
    createdItems.push(item);
  }

  store.items = workingItems;
  appendActivity(
    store,
    "item",
    "Additional QR items generated",
    `${createdItems.length} item${
      createdItems.length === 1 ? "" : "s"
    } added to ${product.id}`,
    "ተጨማሪ የQR እቃ መለያዎች ተፈጥረዋል",
    `${createdItems.length} እቃዎች ወደ ${product.id} ተጨምረዋል`,
    buildActivityEventTranslations("itemsAdded", {
      count: createdItems.length,
      productId: product.id,
    })
  );
  saveStore(store);
  return createdItems;
}

export function updateItemStatus(itemId, status) {
  const store = getStore();
  let updated = null;
  store.items = store.items.map((item) => {
    if (item.id !== itemId) return item;
    updated = { ...item, status };
    return updated;
  });
  if (updated) {
    appendActivity(
      store,
      "item",
      `Item ${itemId} status updated`,
      `Marked as ${status}`,
      `የእቃ ${itemId} ሁኔታ ተዘምኗል`,
      `ሁኔታ፡ ${status}`,
      buildActivityEventTranslations("itemStatusUpdated", {
        itemId,
        status,
      })
    );
    saveStore(store);
  }
  return updated;
}

/* ---------------- PUBLIC STORY CONTEXT ---------------- */

export function getStoryContextByItemId(itemId) {
  const store = getStore();
  const item = store.items.find((i) => i.id === itemId) || null;
  if (!item) return null;

  const product = store.products.find((p) => p.id === item.productId) || null;
  const artisan =
    store.artisans.find(
      (a) => a.id === (product?.artisanId || item.artisanId)
    ) || null;

  const siblingItems = store.items.filter(
    (i) => i.productId === item.productId
  );
  const otherProducts = artisan
    ? store.products.filter(
        (p) => p.artisanId === artisan.id && p.id !== item.productId
      )
    : [];

  return { item, product, artisan, siblingItems, otherProducts };
}

export function getActivities() {
  return getStore().activities || [];
}

/* ---------------- IMAGE HELPERS ---------------- */

export function fileToCompressedDataUrl(file, maxDimension = 720) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read image file."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Invalid image format."));
      img.onload = () => {
        const scale = Math.min(
          1,
          maxDimension / Math.max(img.width, img.height)
        );
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.78));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
