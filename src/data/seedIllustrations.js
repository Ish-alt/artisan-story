// Local SVG data-URI illustrations for seeded demo artisans and crafts
// Ensures offline/sandbox reliability with zero broken external image URLs.

function toDataUri(svg) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg.trim())}`;
}

export const SEED_AVATARS = {
  selamawit: toDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240">
      <rect width="240" height="240" fill="#f0f9ff"/>
      <circle cx="120" cy="120" r="108" fill="#bae6fd"/>
      <path d="M52 222c8-45 34-66 68-66s60 21 68 66z" fill="#0e7490"/>
      <path d="M88 164c10 14 20 20 32 20s22-6 32-20" fill="none" stroke="#f0f9ff" stroke-width="5" stroke-linecap="round"/>
      <circle cx="120" cy="96" r="42" fill="#6f4733"/>
      <path d="M78 96c0-30 19-49 42-49s42 19 42 49c-10-14-24-21-42-21s-32 7-42 21z" fill="#3a271d"/>
      <circle cx="105" cy="98" r="3.5" fill="#2c1d15"/>
      <circle cx="135" cy="98" r="3.5" fill="#2c1d15"/>
      <path d="M107 115c8 7 18 7 26 0" fill="none" stroke="#3a271d" stroke-width="3.5" stroke-linecap="round"/>
    </svg>
  `),
  kebede: toDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240">
      <rect width="240" height="240" fill="#f0f9ff"/>
      <circle cx="120" cy="120" r="108" fill="#06b6d4"/>
      <path d="M50 222c8-46 35-66 70-66s62 20 70 66z" fill="#082f49"/>
      <rect x="108" y="156" width="24" height="66" fill="#f0f9ff" opacity="0.25"/>
      <circle cx="120" cy="96" r="42" fill="#7d523c"/>
      <path d="M80 86c5-25 22-40 40-40s35 15 40 40c-12-8-26-12-40-12s-28 4-40 12z" fill="#3b2820"/>
      <circle cx="105" cy="98" r="3.5" fill="#2a1b14"/>
      <circle cx="135" cy="98" r="3.5" fill="#2a1b14"/>
      <path d="M106 116c9 6 19 6 28 0" fill="none" stroke="#3b2820" stroke-width="3.5" stroke-linecap="round"/>
    </svg>
  `),
  tigist: toDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240">
      <rect width="240" height="240" fill="#f0f9ff"/>
      <circle cx="120" cy="120" r="108" fill="#bae6fd"/>
      <path d="M52 222c9-45 35-66 68-66s59 21 68 66z" fill="#f0f9ff"/>
      <path d="M58 222c14-35 30-54 62-54s48 19 62 54" fill="none" stroke="#0e7490" stroke-width="6"/>
      <circle cx="120" cy="96" r="42" fill="#784d37"/>
      <path d="M76 102c2-34 20-56 44-56s42 22 44 56c-8-18-24-28-44-28s-36 10-44 28z" fill="#2f1f17"/>
      <circle cx="105" cy="98" r="3.5" fill="#261912"/>
      <circle cx="135" cy="98" r="3.5" fill="#261912"/>
      <path d="M107 115c8 6 18 6 26 0" fill="none" stroke="#2f1f17" stroke-width="3.5" stroke-linecap="round"/>
    </svg>
  `),
};

export const SEED_PRODUCT_PHOTOS = {
  basket: toDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 420">
      <rect width="640" height="420" fill="#f0f9ff"/>
      <ellipse cx="320" cy="340" rx="170" ry="26" fill="#bae6fd"/>
      <path d="M190 190c14 96 64 146 130 146s116-50 130-146z" fill="#0e7490" stroke="#082f49" stroke-width="5"/>
      <path d="M210 190c18-56 60-92 110-92s92 36 110 92z" fill="#bae6fd" stroke="#082f49" stroke-width="5"/>
      <circle cx="320" cy="92" r="14" fill="#0e7490" stroke="#082f49" stroke-width="4"/>
      <path d="M215 230h210M232 268h176M255 304h130" stroke="#082f49" stroke-width="4" stroke-dasharray="14 10"/>
      <path d="M235 190l30-55 30 55 25-55 25 55 30-55 30 55" fill="none" stroke="#082f49" stroke-width="6" stroke-linejoin="round"/>
    </svg>
  `),
  basketDetail: toDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 420">
      <rect width="640" height="420" fill="#f0f9ff"/>
      <g stroke="#082f49" stroke-width="4" fill="none">
        <circle cx="320" cy="210" r="165" fill="#bae6fd"/>
        <circle cx="320" cy="210" r="130" stroke-dasharray="18 10" stroke="#0e7490" stroke-width="10"/>
        <circle cx="320" cy="210" r="92" stroke="#082f49" stroke-width="12" stroke-dasharray="12 12"/>
        <circle cx="320" cy="210" r="54" fill="#0e7490"/>
        <circle cx="320" cy="210" r="22" fill="#f0f9ff"/>
      </g>
    </svg>
  `),
  pottery: toDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 420">
      <rect width="640" height="420" fill="#f0f9ff"/>
      <ellipse cx="320" cy="350" rx="145" ry="22" fill="#bae6fd"/>
      <path d="M294 82h52l-8 56c54 22 86 72 86 126 0 56-44 86-104 86s-104-30-104-86c0-54 32-104 86-126z" fill="#082f49" stroke="#082f49" stroke-width="5"/>
      <path d="M276 82c0-10 20-16 44-16s44 6 44 16" fill="#082f49" stroke="#082f49" stroke-width="4"/>
      <path d="M385 152c44 0 68 32 54 78-10 32-34 50-56 54" fill="none" stroke="#082f49" stroke-width="16" stroke-linecap="round"/>
      <path d="M236 226c28 18 140 18 168 0" fill="none" stroke="#0e7490" stroke-width="5" stroke-dasharray="10 8"/>
    </svg>
  `),
  textile: toDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 420">
      <rect width="640" height="420" fill="#f0f9ff"/>
      <rect x="130" y="75" width="380" height="270" rx="12" fill="#f0f9ff" stroke="#082f49" stroke-width="4"/>
      <rect x="130" y="255" width="380" height="58" fill="#0e7490"/>
      <path d="M130 272h380M130 296h380" stroke="#f0f9ff" stroke-width="4" stroke-dasharray="14 10"/>
      <path d="M150 284l24-18 24 18 24-18 24 18 24-18 24 18 24-18 24 18 24-18 24 18 24-18 24 18 24-18 24 18 20-15" fill="none" stroke="#082f49" stroke-width="5"/>
      <path d="M155 345v26M180 345v26M205 345v26M230 345v26M255 345v26M280 345v26M305 345v26M330 345v26M355 345v26M380 345v26M405 345v26M430 345v26M455 345v26M480 345v26" stroke="#bae6fd" stroke-width="4" stroke-linecap="round"/>
    </svg>
  `),
};
