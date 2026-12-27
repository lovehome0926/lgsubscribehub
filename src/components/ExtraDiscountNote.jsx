import { useLang } from "../i18n/LanguageProvider"

export default function ExtraDiscountNote({ promo = null, compact = false, tone = "light" }) {
  const { t } = useLang()
  const showStanby = !promo || promo.kind === "stanby"
  const showAir = !promo || promo.kind === "earlywave"
  const dark = tone === "dark"
  const wrap = compact
    ? `mt-2 text-[11px] leading-4 ${dark ? "text-white/85" : "text-lg-ink/80"}`
    : `mt-3 rounded-2xl px-3 py-3 text-xs leading-5 sm:text-sm sm:leading-6 ${
        dark ? "bg-white/10 text-white" : "bg-[#FFF4CC] text-lg-ink ring-1 ring-[#FFB800]/50"
      }`

  return (
    <div className={wrap}>
      <p className={`font-black ${compact ? "text-[12px]" : "text-sm sm:text-base"} ${dark ? "text-[#FFD100]" : "text-[#A50034]"}`}>
        {t("extraDiscount.headline")}
      </p>
      <p className="mt-1">{t("extraDiscount.newCustomers")}</p>
      <p>{t("extraDiscount.existingCustomers")}</p>
      {showStanby ? <p className="mt-1">{t("extraDiscount.stanby")}</p> : null}
      {showAir ? <p className="mt-1">{t("extraDiscount.air")}</p> : null}
    </div>
  )
}
