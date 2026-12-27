const TV_BASE = "https://www.lg.com/content/dam/channel/wcms/my/images/washers/tv2517dv3b_apbreml_eaml_my_c"
const tvGallery = [
  `${TV_BASE}/gallery/D-1.jpg`,
  `${TV_BASE}/gallery/MZ-01.jpg`,
  `${TV_BASE}/gallery/MZ-02.jpg`,
  `${TV_BASE}/gallery/MZ-03.jpg`,
  `${TV_BASE}/gallery/MZ-04.jpg`,
  `${TV_BASE}/gallery/MZ-05.jpg`,
  `${TV_BASE}/gallery/MZ-06.jpg`,
  `${TV_BASE}/gallery/MZ-07.jpg`,
]

const LX_BASE = "https://www.lg.com/content/dam/channel/wcms/my/32lx6bdga"
const lxGallery = [
  `${LX_BASE}/gallery/basic/lg-movable-screen-lx6-2026-32-gallery-basic.jpg`,
  `${LX_BASE}/gallery/zoom/lg-movable-screen-lx6-2026-32-zoom-01-product-front-main.jpg`,
  `${LX_BASE}/gallery/zoom/lg-movable-screen-lx6-2026-32-zoom-03-32inch.jpg`,
  `${LX_BASE}/gallery/zoom/lg-movable-screen-lx6-2026-32-zoom-04-roll-n-carry.jpg`,
  `${LX_BASE}/gallery/zoom/lg-movable-screen-lx6-2026-32-zoom-14-lifestyle-1.jpg`,
  `${LX_BASE}/gallery/zoom/lg-movable-screen-lx6-2026-32-zoom-15-lifestyle-2.jpg`,
]

function productRecord({ id, type, sku, name, shortName, model, category, specId, specLabel, colorName, hex, gallery, detail, pricing, url, hasCare }) {
  const image = gallery[0] || ""
  return {
    id,
    type,
    sku,
    name,
    baseName: name,
    shortName,
    model,
    isNew: true,
    tagline: detail.tagline,
    category,
    waters: [],
    hasCare,
    specLabel: "Specification",
    colors: [
      {
        id: "default",
        name: colorName,
        hex,
        image,
        gallery,
        model,
        specIds: [specId],
        variants: {
          [specId]: { model, image, gallery, url, detail },
        },
      },
    ],
    specs: [
      {
        id: specId,
        label: specLabel,
        available: true,
        waters: [],
        pricing: { outright: null, subscribe: pricing },
      },
    ],
    copyFeaturesFrom: null,
    quickFeatures: detail.quickFeatures,
    stories: detail.stories,
    facts: detail.facts,
  }
}

const tvDetail = {
  tagline: "17kg top load washer with AI Direct Drive™ and TurboDrum.",
  quickFeatures: [
    { title: "AI Wash", copy: "AI Wash adjusts the washing motion for the load." },
    { title: "TurboDrum", copy: "The pulsator and tub spin in opposite directions to move water through the load." },
    { title: "Bigger capacity", copy: "The official LG Malaysia page lists this model as a 17kg top load washer." },
    { title: "Wide lint filter", copy: "A larger lint filter helps keep the tub and clothes cleaner." },
    { title: "Scent+", copy: "Scent+ helps fabric stay fresher for longer." },
  ],
  stories: [
    {
      title: "AI Direct Drive™",
      copy: "The washer adjusts motion for the weight and fabric type of the load.",
      poster: tvGallery[1],
      video: null,
    },
    {
      title: "TurboDrum",
      copy: "Opposite spin of the pulsator and tub creates water currents through the wash.",
      poster: tvGallery[2],
      video: null,
    },
  ],
  facts: [
    { label: "Type", value: "Top Load Washer" },
    { label: "CAPACITY - Max Wash Capacity(kg)", value: "17" },
    { label: "Model", value: "TV2517DV3B" },
    { label: "FEATURES - AI Wash", value: "Yes" },
    { label: "FEATURES - TurboDrum", value: "Yes" },
    { label: "FEATURES - Scent+", value: "Yes" },
  ],
}

export const TV2517DV3B = productRecord({
  id: "top-load-washer-tv2517dv3b",
  type: "washer",
  sku: "TV2517DV3B",
  name: "17kg Top Load Washer with AI Direct Drive™ and Turbo Drum",
  shortName: "17kg Top Load Washer",
  model: "TV2517DV3B",
  category: "Washers",
  specId: "17kg",
  specLabel: "17kg",
  colorName: "Colour to be confirmed",
  hex: "#F4F4F4",
  gallery: tvGallery,
  detail: tvDetail,
  url: "https://www.lg.com/my/lg-subscribe/washer-dryers/tv2517dv3b/",
  hasCare: true,
  pricing: {
    60: { combined: 85, visit: { 6: 95, 12: null, 24: null } },
    84: { combined: 65, visit: { 6: 75, 12: null, 24: null } },
  },
})

const fridgeDetail = {
  tagline: "LG Multi-Door VN5 Good+ with a glass door and an auto ice maker.",
  quickFeatures: [
    { title: "Glass Door", copy: "GXJB18HBGVR is the VN5 Good+ model with a glass door exterior." },
    { title: "Auto Ice Maker", copy: "This model includes an auto ice maker." },
  ],
  stories: [],
  facts: [
    { label: "Product Type", value: "Multi Door" },
    { label: "Series", value: "LG Multi-Door VN5 Good+" },
    { label: "Model", value: "GXJB18HBGVR.ABMRLMZ" },
    { label: "Glass Door", value: "Yes" },
    { label: "Auto Ice Maker", value: "Yes" },
    { label: "DIMENSIONS & WEIGHT - Product Dimension (WxHxD, mm)", value: "835 x 1860 x 696" },
  ],
}

export const GXJB18HBGVR = productRecord({
  id: "multi-door-gxjb18hbgvr",
  type: "fridge",
  sku: "GXJB18HBGVR",
  name: "LG Multi-Door VN5 Good+",
  shortName: "VN5 Good+",
  model: "GXJB18HBGVR",
  category: "Refrigerators",
  specId: "good-plus",
  specLabel: "VN5 Good+",
  colorName: "Glass Door",
  hex: "#1A1A1A",
  gallery: [],
  detail: fridgeDetail,
  url: null,
  hasCare: true,
  pricing: {
    60: { visit: { 6: null, 12: 149, 24: 129 } },
    84: { visit: { 6: null, 12: 129, 24: 109 } },
  },
})

const lxDetail = {
  tagline: "32-inch LG StanbyME 2 Max movable screen with 4K UHD.",
  quickFeatures: [
    { title: "32-inch screen", copy: "The StanbyME 2 Max uses a 32-inch screen." },
    { title: "4K UHD", copy: "4K Ultra HD resolution, 3,840 x 2,160, with AI Super Upscaling." },
    { title: "Movable screen", copy: "Roll, hang, or carry the screen, and use it like a tablet." },
    { title: "webOS 26", copy: "The screen runs webOS 26 and supports LG ThinQ." },
    { title: "Built-in battery", copy: "LG lists up to over 4 hours of wireless use in Eco or Low Power Mode." },
  ],
  stories: [
    {
      title: "Go bigger. Go anywhere.",
      copy: "The 32-inch screen can move on its stand, hang, or be carried.",
      poster: `${LX_BASE}/feature/lg-movable-screen-lx6-2026-feature-03-go-bigger-go-anywhere-go-max-d.jpg`,
      video: null,
    },
    {
      title: "Mood Maker",
      copy: "Mood Maker themes include Clock, Poster, Window, Relaxing and Music Turntable.",
      poster: `${LX_BASE}/feature/lg-movable-screen-lx6-2026-feature-06-mood-maker-d.jpg`,
      video: null,
    },
  ],
  facts: [
    { label: "Display Type", value: "4K UHD" },
    { label: "Display Resolution", value: "4K Ultra HD (3,840 x 2,160)" },
    { label: "Refresh Rate", value: "60Hz Native" },
    { label: "Picture Processor", value: "Alpha 8 AI Processor 4K Gen3" },
    { label: "Operating System", value: "webOS 26" },
    { label: "Screen size", value: "32 inch" },
    { label: "TV Dimensions without Stand (WxHxD, mm)", value: "724 x 421 x 28.5" },
    { label: "TV Dimensions with Stand (WxHxD, mm)", value: "724 x 1308 x 420" },
    { label: "TV Weight without Stand (kg)", value: "5.6" },
    { label: "TV Weight with Stand (kg)", value: "20.3" },
    { label: "Battery", value: "Built-in, up to over 4 hours in Eco/Low Power Mode" },
    { label: "HDMI Input", value: "1 (supports eARC)" },
    { label: "USB Input", value: "4" },
    { label: "Wi-Fi", value: "Wi-Fi 6E" },
    { label: "Bluetooth", value: "v 5.3" },
    { label: "Warranty", value: "5 Years" },
    { label: "Maintenance benefit", value: "On-site battery replacement by a technician every 2 years" },
  ],
}

export const LX6BDGA = productRecord({
  id: "stanbyme-32lx6bdga",
  type: "tv",
  sku: "32LX6BDGA",
  name: "32 inch LG StanbyME 2 Max LX6 Movable Screen",
  shortName: "StanbyME 2 Max",
  model: "32LX6BDGA",
  category: "Lifestyle Screens",
  specId: "32",
  specLabel: "32 inch",
  colorName: "StanbyME 2 Max",
  hex: "#111111",
  gallery: lxGallery,
  detail: lxDetail,
  url: "https://www.lg.com/my/lifestyle-screens/StanbyME/32lx6bdga/",
  hasCare: false,
  pricing: {
    60: { none: 129 },
  },
})
