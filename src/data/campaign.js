// Product patches only. October prices live in promoConfig.evaluateProductPricing.
import { AS60GLSG0 } from "./as60glsg0.js"
import { FV1450S2W, FX1411R5WR, GXJB18JBQRC } from "./newModels.js"
import { G22FFQAB, GXJB18HBGVR, LX6BDGA, TV2517DV3B } from "./q1Models.js"
import { DIMENSION_FACTS } from "./dimensions.js"
import { applyF2520Name, applyFx1412 } from "./fx1412.js"
export { CAMPAIGN, campaignActive } from "./promoConfig.js"

export const OCTOBER_PROMOS = []
export const MERDEKA_PROMOS = OCTOBER_PROMOS

export const PAUSED_MODELS = ["GC-X24FFC7R", "MH21RRY"]
export const DELISTED_MODELS = [
  "DFC533FV",
  "DFC335HM",
  "F2515NREG",
  "GV-K25FFGER",
  "F2520SNEKR",
  "TV2520SV9KR",
  "TX2522AT9GR",
  "S3-Q12JARPA",
  "S3-Q24K2RPA",
  "S3WF",
  "FV1450S2W",
]

export const EXTRA_PRODUCTS = [FV1450S2W, FX1411R5WR, GXJB18JBQRC, AS60GLSG0, TV2517DV3B, GXJB18HBGVR, LX6BDGA, G22FFQAB]

function withSubscribe(product, subscribe) {
  return {
    ...product,
    specs: product.specs.map((spec, index) =>
      index === 0
        ? {
            ...spec,
            pricing: {
              ...spec.pricing,
              subscribe: { ...spec.pricing.subscribe, ...subscribe },
            },
          }
        : spec,
    ),
  }
}

function patchQ1Normals(product) {
  if (product.model === "GC-J257SQNW") {
    return withSubscribe(product, { 60: { visit: { 6: null, 12: 153, 24: 133 } } })
  }
  if (product.model === "F2515RNTKAR") {
    return withSubscribe(product, {
      60: { combined: 130, visit: { 6: 140, 12: null, 24: null } },
      84: { combined: 110, visit: { 6: 120, 12: null, 24: null } },
    })
  }
  if (product.model === "WT2520NHEGR") {
    return withSubscribe(product, {
      60: { combined: 270, visit: { 6: 280, 12: null, 24: null } },
      84: { combined: 250, visit: { 6: 260, 12: null, 24: null } },
    })
  }
  if (product.model === "WT1410NHB") {
    return withSubscribe(product, {
      60: { combined: 189, visit: { 6: 199, 12: null, 24: null } },
      84: { combined: 169, visit: { 6: 179, 12: null, 24: null } },
    })
  }
  return product
}

function withGallery(product, gallery, detail) {
  if (!gallery?.length) return product
  const hero = gallery[0]
  return {
    ...product,
    colors: product.colors.map((color) => ({
      ...color,
      image: hero,
      gallery,
      variants: Object.fromEntries(
        Object.entries(color.variants || {}).map(([key, variant]) => [
          key,
          { ...variant, image: hero, gallery, detail: detail ?? variant.detail },
        ]),
      ),
    })),
  }
}

function applyDualcoolAiLook(product, donor) {
  if (product.model !== "S3-Q2412GZC" || !donor) return product
  const gallery = donor.colors?.[0]?.gallery || []
  const donorVariant = Object.values(donor.colors?.[0]?.variants || {})[0]
  const detail = {
    tagline: donor.tagline,
    quickFeatures: donor.quickFeatures || [],
    stories: donor.stories || [],
    facts: product.facts || donorVariant?.detail?.facts || [],
  }
  return withGallery(
    {
      ...product,
      name: "LG DUALCOOL AI",
      baseName: "LG DUALCOOL AI",
      shortName: "DUALCOOL AI",
      tagline: donor.tagline || product.tagline,
      quickFeatures: donor.quickFeatures || product.quickFeatures,
      stories: donor.stories || product.stories,
      copyFeaturesFrom: "S3-Q120AGZB",
    },
    gallery,
    detail,
  )
}

function addWd518Colours(product) {
  if (product.model !== "WD518AN") return product
  const donor = product.colors.find((color) => color.model === "WD518AN") ?? product.colors[0]
  const specIds = donor?.specIds?.length ? donor.specIds : product.specs.map((spec) => spec.id)
  const extras = [
    { id: "calming-pink", name: "Calming Pink", hex: "#F3D4D8", image: "/products/wd518an-calming-pink.png" },
    { id: "calming-cream-sky", name: "Calming Cream Sky", hex: "#E4EDF6", image: "/products/wd518an-calming-cream-sky.png" },
  ]
  const colors = [...product.colors]
  for (const extra of extras) {
    if (colors.some((color) => color.id === extra.id)) continue
    const variant = {
      model: "WD518AN",
      image: extra.image,
      gallery: [extra.image],
      url: donor?.variants?.[specIds[0]]?.url ?? null,
      detail: donor?.variants?.[specIds[0]]?.detail,
    }
    colors.push({
      id: extra.id,
      name: extra.name,
      hex: extra.hex,
      image: extra.image,
      gallery: [extra.image],
      model: "WD518AN",
      specIds,
      variants: Object.fromEntries(specIds.map((id) => [id, { ...variant }])),
    })
  }
  return { ...product, colors }
}

const DIMENSION_LABEL = /dimension|尺寸|wxhxd|w x h/i

function factsHaveDimensions(facts) {
  return (facts || []).some((fact) => DIMENSION_LABEL.test(`${fact?.label || ""} ${fact?.value || ""}`))
}

function withDimensionFacts(facts, extra) {
  const current = facts || []
  if (!extra?.length || factsHaveDimensions(current)) return current
  return [...current, ...extra]
}

function applyDimensions(product) {
  const extra = DIMENSION_FACTS[product.model]
  if (!extra) return product
  return {
    ...product,
    facts: withDimensionFacts(product.facts, extra),
    colors: (product.colors || []).map((color) => ({
      ...color,
      variants: Object.fromEntries(
        Object.entries(color.variants || {}).map(([key, variant]) => {
          if (!variant?.detail) return [key, variant]
          return [
            key,
            {
              ...variant,
              detail: {
                ...variant.detail,
                facts: withDimensionFacts(variant.detail.facts, extra),
              },
            },
          ]
        }),
      ),
    })),
  }
}

function applyB257Hero(product) {
  if (product.model !== "GC-B257KLJR") return product
  const hero = "/products/GC-B257KLJR.jpg"
  const current = product.colors?.[0]?.gallery || []
  return withGallery(product, [hero, ...current.filter((src) => src !== hero)])
}

export function patchProducts(products) {
  const f2520 = products.find((item) => item.model === "F2520SNEKR")
  const dualcoolAi = products.find((item) => item.model === "S3-Q120AGZB")
  return products.map((product) => {
    let next = applyDimensions(
      addWd518Colours(applyB257Hero(applyFx1412(applyF2520Name(patchQ1Normals(applyDualcoolAiLook(product, dualcoolAi))), f2520))),
    )
    if (PAUSED_MODELS.includes(product.model) || DELISTED_MODELS.includes(product.model)) next = { ...next, paused: true }
    return next
  })
}
