// Q1 2027 prices come only from the confirmed brief.
// Normal monthly prices stay on the product. Promo prices are the brief amounts, not recalculated.
// The AS65 + AS30 combo is gone and is not configured here.

const Q1_WIN = { start: "2026-12-17", end: "2027-03-31" }

export const CAMPAIGN = {
  id: "q1-2027",
  name: "LG Subscribe Q1 2027",
  start: Q1_WIN.start,
  end: Q1_WIN.end,
  banner: "Q1 2027 · 17 Dec 2026–31 Mar 2027 · promotional monthly prices on selected plans",
  tag: "17 Dec 2026–31 Mar 2027 · Free delivery, installation & CareShip",
}

function klDay(date = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kuala_Lumpur",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date)
}

export function campaignActive(date = new Date()) {
  const day = klDay(date)
  return day >= CAMPAIGN.start && day <= CAMPAIGN.end
}

export function pricesActive(date = new Date()) {
  return campaignActive(date) || true
}

export const OCT_WINDOW = Q1_WIN
export const Q4_WINDOW = Q1_WIN
export const OCT_MONTHS = [12, 1, 2, 3]
export const Q4_MONTHS = [12, 1, 2, 3]

export const FLAT99_MODELS = []
export const REBATE20_MODELS = []
export const REBATE15_MODELS = []
export const AIR_COMBO_MODELS = []
export const AIR_COMBO_OFF = 0
export const AIR_COMBO_SKU = {}
export const WASHTOWER_RATES = {}
export const REBATE10_MODELS = []
export const HALF12_MODELS = []
export const ARTCOOL_MODELS = []
export const ARTCOOL_OFF = 0
export const WASHTOWER_MODELS = ["WT1410NHB", "WT2520NHEGR"]
export const EXCLUDED_PROMO_MODELS = []

export const DOUBLE_MATCH = {
  gift: "",
  giftModel: "",
  worth: 0,
  limit: 0,
  installDeadline: "",
  models: [],
  introMonths: 0,
  percentOff: 0,
}

// Working mapping only. The leaflet pairs durations but does not name the contract term.
// Flagged for confirmation before publishing.
export const INTRO_MONTHS = {
  water: { 60: 8, 84: 12 },
  air: { 60: 6, 84: 8 },
  "GC-B257KLJR": { 60: 8, 84: 12 },
  WT2520NHEGR: { 60: 6, 84: 8 },
  WT1410NHB: { 60: 6, 84: 8 },
  FX1411R5WR: { 60: 6, 84: 8 },
  "GC-G22FFQAB": { 60: 6 },
}

export const ADDITIONAL_DISCOUNT = {
  additionalDiscountAmount: 10,
  additionalDiscountDuration: null,
  newCustomerMinimumQuantity: 2,
  existingCustomerMinimumQuantity: 1,
  qualifyingProductRules: "confirmed-stacking-models-only",
}

const AC_MODELS = ["S3-Q09JAYPP", "S3-Q12JAYPP", "S3-Q18KAYPA", "S3-Q24KLYPA", "S3-Q120AGZB", "S3-Q2412GZC"]

export const STACKING_MODELS = [...AC_MODELS, "32LX6BDGA"]

const BASIC_TV = {
  promoType: "INTRO_50",
  percentOff: 50,
  introMonths: 9,
  badge: "50% OFF (First 9 Mths)",
  kind: "ohsem",
  note: "Television offer: 50% off for the first 9 months, then the normal monthly price. The additional RM10 discount is not taken from this half-price rate.",
  allowPromotionStacking: false,
  additionalDiscountEligible: false,
}

function row(tenure, care, cycle, promoPrice, normalPrice, extra = {}) {
  return { tenure, care, cycle, promoPrice, normalPrice, ...extra }
}

function intro(model, group, tenure, care, cycle, promoPrice, normalPrice) {
  const months = INTRO_MONTHS[model]?.[tenure] ?? INTRO_MONTHS[group]?.[tenure] ?? 6
  return row(tenure, care, cycle, promoPrice, normalPrice, {
    promoType: "INTRO_88",
    kind: "intro88",
    introMonths: months,
    allowPromotionStacking: false,
  })
}

function full(tenure, care, cycle, promoPrice, normalPrice) {
  return row(tenure, care, cycle, promoPrice, normalPrice, {
    promoType: "FULL_TERM",
    kind: "fullterm",
    introMonths: null,
    flat: true,
    allowPromotionStacking: false,
  })
}

function ac(tenure, cycle, normalPrice, promoPrice, stackedPrice) {
  return row(tenure, "visit", cycle, promoPrice, normalPrice, {
    promoType: "FULL_TERM",
    kind: "earlywave",
    introMonths: null,
    flat: true,
    stackedPrice,
    allowPromotionStacking: true,
    additionalDiscountEligible: true,
    promotionName: "Early Wave",
  })
}

const PLANS = {
  WD516AN: [
    intro("WD516AN", "water", 60, "self", null, 12, 100),
    intro("WD516AN", "water", 60, "visit", 6, 14, 120),
    intro("WD516AN", "water", 60, "combined", null, 13, 110),
    intro("WD516AN", "water", 84, "self", null, 8, 70),
    intro("WD516AN", "water", 84, "visit", 6, 11, 90),
    intro("WD516AN", "water", 84, "combined", null, 10, 80),
  ],
  WD518AN: [
    intro("WD518AN", "water", 60, "self", null, 12, 100),
    intro("WD518AN", "water", 60, "visit", 6, 14, 120),
    intro("WD518AN", "water", 60, "combined", null, 13, 110),
    intro("WD518AN", "water", 84, "self", null, 8, 70),
    intro("WD518AN", "water", 84, "visit", 6, 11, 90),
    intro("WD518AN", "water", 84, "combined", null, 10, 80),
  ],
  WU525BS: [
    intro("WU525BS", "water", 60, "self", null, 17, 140),
    intro("WU525BS", "water", 60, "visit", 6, 19, 160),
    intro("WU525BS", "water", 60, "combined", null, 18, 150),
    intro("WU525BS", "water", 84, "self", null, 13, 110),
    intro("WU525BS", "water", 84, "visit", 6, 16, 130),
    intro("WU525BS", "water", 84, "combined", null, 14, 120),
  ],
  AS10GDBY0: [
    intro("AS10GDBY0", "air", 60, "self", null, 16, 135),
    intro("AS10GDBY0", "air", 60, "visit", 12, 19, 155),
    intro("AS10GDBY0", "air", 84, "self", null, 13, 105),
    intro("AS10GDBY0", "air", 84, "visit", 12, 15, 125),
  ],
  AS65GDBY0: [
    intro("AS65GDBY0", "air", 60, "self", null, 13, 105),
    intro("AS65GDBY0", "air", 60, "visit", 12, 15, 125),
    intro("AS65GDBY0", "air", 84, "self", null, 9, 75),
    intro("AS65GDBY0", "air", 84, "visit", 12, 11, 95),
  ],
  AS55GGSYO: [
    intro("AS55GGSYO", "air", 60, "self", null, 12, 100),
    intro("AS55GGSYO", "air", 60, "visit", 12, 14, 120),
    intro("AS55GGSYO", "air", 84, "self", null, 8, 70),
    intro("AS55GGSYO", "air", 84, "visit", 12, 11, 90),
  ],
  AS30GGW10: [
    intro("AS30GGW10", "air", 60, "self", null, 7, 60),
    intro("AS30GGW10", "air", 60, "visit", 12, 8, 70),
    intro("AS30GGW10", "air", 84, "self", null, 5, 40),
    intro("AS30GGW10", "air", 84, "visit", 12, 6, 50),
  ],
  AS25GCBZO: [
    intro("AS25GCBZO", "air", 60, "self", null, 12, 100),
    intro("AS25GCBZO", "air", 60, "visit", 12, 14, 120),
    intro("AS25GCBZO", "air", 84, "self", null, 8, 70),
    intro("AS25GCBZO", "air", 84, "visit", 12, 11, 90),
  ],
  AS60GHBTO: [
    intro("AS60GHBTO", "air", 60, "self", null, 10, 85),
    intro("AS60GHBTO", "air", 60, "visit", 12, 13, 105),
    intro("AS60GHBTO", "air", 84, "self", null, 7, 55),
    intro("AS60GHBTO", "air", 84, "visit", 12, 9, 75),
  ],
  AS60GLSG0: [
    intro("AS60GLSG0", "air", 60, "self", null, 11, 90),
    intro("AS60GLSG0", "air", 60, "visit", 12, 13, 110),
    intro("AS60GLSG0", "air", 84, "self", null, 7, 60),
    intro("AS60GLSG0", "air", 84, "visit", 12, 10, 80),
  ],
  "GC-J257SQNW": [
    intro("GC-J257SQNW", null, 60, "visit", 12, 18, 153),
    intro("GC-J257SQNW", null, 60, "visit", 24, 16, 133),
  ],
  "GN-F452PQAK": [
    intro("GN-F452PQAK", null, 60, "visit", 12, 12, 100),
    intro("GN-F452PQAK", null, 60, "visit", 24, 10, 80),
  ],
  "GC-B257KLJR": [
    intro("GC-B257KLJR", null, 60, "visit", 12, 15, 125),
    intro("GC-B257KLJR", null, 60, "visit", 24, 13, 105),
    intro("GC-B257KLJR", null, 84, "visit", 12, 13, 105),
    intro("GC-B257KLJR", null, 84, "visit", 24, 10, 85),
  ],
  GXJB18JBQRC: [
    full(60, "visit", 12, 126, 140),
    full(60, "visit", 24, 106, 120),
    full(84, "visit", 12, 106, 120),
    full(84, "visit", 24, 86, 100),
  ],
  GXJB18HBGVR: [
    full(60, "visit", 12, 135, 149),
    full(60, "visit", 24, 115, 129),
    full(84, "visit", 12, 115, 129),
    full(84, "visit", 24, 95, 109),
  ],
  "GC-G22FFQAB": [
    intro("GC-G22FFQAB", null, 60, "visit", 12, 22, 180),
    intro("GC-G22FFQAB", null, 60, "visit", 24, 19, 160),
  ],
  WT2520NHEGR: [
    intro("WT2520NHEGR", null, 60, "visit", 6, 34, 280),
    intro("WT2520NHEGR", null, 60, "combined", null, 32, 270),
    intro("WT2520NHEGR", null, 84, "visit", 6, 31, 260),
    intro("WT2520NHEGR", null, 84, "combined", null, 30, 250),
  ],
  WT1410NHB: [
    intro("WT1410NHB", null, 60, "visit", 6, 24, 199),
    intro("WT1410NHB", null, 60, "combined", null, 23, 189),
    intro("WT1410NHB", null, 84, "visit", 6, 21, 179),
    intro("WT1410NHB", null, 84, "combined", null, 20, 169),
  ],
  FX1411R5WR: [
    intro("FX1411R5WR", null, 60, "visit", 6, 14, 115),
    intro("FX1411R5WR", null, 60, "combined", null, 11, 95),
    intro("FX1411R5WR", null, 84, "visit", 6, 11, 95),
    intro("FX1411R5WR", null, 84, "combined", null, 9, 75),
  ],
  RX10VHP3WR: [
    intro("RX10VHP3WR", null, 60, "visit", 6, 17, 140),
    intro("RX10VHP3WR", null, 60, "combined", null, 16, 130),
  ],
  RX10VHP3KR: [
    intro("RX10VHP3KR", null, 60, "visit", 6, 17, 140),
    intro("RX10VHP3KR", null, 60, "combined", null, 16, 130),
  ],
  F2515RNTKAR: [
    full(60, "visit", 6, 120, 140),
    full(60, "combined", null, 110, 130),
    full(84, "visit", 6, 100, 120),
    full(84, "combined", null, 90, 110),
  ],
  FX1412S5GR: [
    full(60, "visit", 6, 90, 110),
    full(60, "combined", null, 70, 90),
    full(84, "visit", 6, 76, 90),
    full(84, "combined", null, 56, 70),
  ],
  "S3-Q09JAYPP": [ac(60, 6, 100, 95, 85), ac(60, 12, 80, 75, 65)],
  "S3-Q12JAYPP": [ac(60, 6, 110, 105, 95), ac(60, 12, 90, 85, 75)],
  "S3-Q18KAYPA": [ac(60, 6, 130, 125, 115), ac(60, 12, 110, 105, 95)],
  "S3-Q24KLYPA": [ac(60, 6, 140, 135, 125), ac(60, 12, 120, 115, 105)],
  "S3-Q120AGZB": [ac(60, 6, 115, 110, 100), ac(60, 12, 95, 90, 80)],
  "S3-Q2412GZC": [ac(60, 6, 145, 140, 130), ac(60, 12, 125, 120, 110)],
  "32LX6BDGA": [
    row(60, "visit", 24, 119, 129, {
      promoType: "FIXED_MONTHLY",
      kind: "stanby",
      introMonths: null,
      flat: true,
      stackedPrice: 109,
      allowPromotionStacking: true,
      additionalDiscountEligible: true,
      promotionDuration: null,
    }),
  ],
}

const ALIASES = {
  AS55GGSY0: "AS55GGSYO",
  AS25GCBZ0: "AS25GCBZO",
  AS60GHBT0: "AS60GHBTO",
}

export function compactCode(value) {
  return String(value ?? "")
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
}

export function isListedModel(list, product) {
  const codes = codesOf(product)
  if (!codes.length) return false
  return list.some((item) => codes.some((code) => code === compactCode(item) || code.startsWith(compactCode(item))))
}

export function isArtcoolModel() {
  return false
}

export function isWashTower(product) {
  return isListedModel(WASHTOWER_MODELS, product) || /WASHTOWER/i.test(`${product?.name || ""} ${product?.baseName || ""}`)
}

export function isStandaloneLaundry(product) {
  if (!product) return false
  if (isWashTower(product)) return false
  if (/washer dryer/i.test(product.category || "") || /washer dryer/i.test(product.name || "")) return false
  return product.type === "dryer" || product.type === "washer"
}

export function isDoubleMatchModel() {
  return false
}

function codesOf(product, plan) {
  if (plan?.model) return [compactCode(plan.model)].filter(Boolean)
  const codes = new Set()
  const add = (value) => {
    const code = compactCode(value)
    if (code) codes.add(code)
  }
  add(product?.model)
  add(product?.sku)
  for (const color of product?.colors ?? []) {
    add(color.model)
    for (const variant of Object.values(color.variants ?? {})) add(variant.model)
  }
  return [...codes]
}

function planKey(product, plan) {
  const codes = codesOf(product, plan)
  for (const code of codes) {
    for (const [model, key] of Object.entries(ALIASES)) {
      if (code === compactCode(model) || code.startsWith(compactCode(model))) return key
    }
    for (const model of Object.keys(PLANS)) {
      if (code === compactCode(model) || code.startsWith(compactCode(model))) return model
    }
  }
  const model = product?.model
  return ALIASES[model] || model
}

function isTelevision(product) {
  return product?.category === "TVs" || product?.type === "tv"
}

function matchPlan(rows, plan) {
  if (!rows?.length) return null
  if (plan?.tenure == null && !plan?.care) return rows[0]
  return (
    rows.find((item) => {
      if (plan.tenure != null && Number(item.tenure) !== Number(plan.tenure)) return false
      if (plan.care && item.care !== plan.care) return false
      if (item.cycle != null && plan.cycle != null && Number(item.cycle) !== Number(plan.cycle)) return false
      return true
    }) ?? null
  )
}

export function giftForProduct() {
  return null
}

export function evaluateProductPricing(product, plan = {}, date = new Date()) {
  if (!product) return null
  if (isTelevision(product) && product.model !== "32LX6BDGA" && product.category !== "Lifestyle Screens") {
    return BASIC_TV
  }
  if (!campaignActive(date)) return null
  const key = planKey(product, plan)
  const rows = PLANS[key]
  if (!rows) return null
  const matched = matchPlan(rows, plan)
  if (!matched) return null
  const badge =
    matched.kind === "intro88"
      ? `88% OFF (First ${matched.introMonths} Mths)`
      : matched.kind === "earlywave"
        ? "Early Wave RM5 OFF"
        : matched.kind === "stanby"
          ? "RM119/mth"
          : `RM${matched.promoPrice}/mth`
  return {
    ...matched,
    badge,
    note: badge,
    additionalDiscountAmount: ADDITIONAL_DISCOUNT.additionalDiscountAmount,
    additionalDiscountDuration: ADDITIONAL_DISCOUNT.additionalDiscountDuration,
    newCustomerMinimumQuantity: ADDITIONAL_DISCOUNT.newCustomerMinimumQuantity,
    existingCustomerMinimumQuantity: ADDITIONAL_DISCOUNT.existingCustomerMinimumQuantity,
    additionalDiscountEligible: Boolean(matched.additionalDiscountEligible),
    allowPromotionStacking: Boolean(matched.allowPromotionStacking),
  }
}

export function toPromo(product, evaluation = evaluateProductPricing(product), date = new Date()) {
  if (!evaluation || evaluation.kind === "none") return null
  const q1 = campaignActive(date) && evaluation.kind !== "ohsem"
  const base = {
    scope: product?.model || evaluation.promoType,
    kind: evaluation.kind,
    offer: evaluation.promoType,
    badge: evaluation.badge,
    title: evaluation.note || evaluation.badge,
    detail: evaluation.note || evaluation.badge,
    extraOff: evaluation.kind === "earlywave" ? 5 : 0,
    percentOff: evaluation.percentOff ?? 0,
    introMonths: evaluation.introMonths || null,
    promoPrice: evaluation.promoPrice ?? null,
    afterPrice: evaluation.normalPrice ?? null,
    flat: Boolean(evaluation.flat),
    stackedPrice: evaluation.stackedPrice ?? null,
    allowPromotionStacking: Boolean(evaluation.allowPromotionStacking),
    additionalDiscountEligible: Boolean(evaluation.additionalDiscountEligible),
    start: q1 ? Q1_WIN.start : null,
    end: q1 ? Q1_WIN.end : null,
    qualifiesForFreeTV: false,
  }
  if (evaluation.percentOff) return { ...base, type: "intro_percent", introMonths: evaluation.introMonths, percentOff: evaluation.percentOff }
  if (evaluation.promoPrice != null) return { ...base, type: "promo_price" }
  return base
}

export function q1PlanRows() {
  return PLANS
}
