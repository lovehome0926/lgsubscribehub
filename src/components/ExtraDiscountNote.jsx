import { useLang } from "../i18n/LanguageProvider"

export default function ExtraDiscountNote({ promo = null, compact = false }) {
  const { t } = useLang()
  const special = promo?.stackedPrice
  const wrap = compact
    ? "mt-2 rounded-xl bg-[#FFF4CC] px-2.5 py-2.5 ring-1 ring-[#FFB800]/50"
    : "mt-3 rounded-2xl bg-[#FFF4CC] px-4 py-4 ring-1 ring-[#FFB800]/50 sm:px-5 sm:py-5"

  return (
    <div className={wrap}>
      <p className={`font-black leading-snug text-[#A50034] ${compact ? "text-[12px]" : "text-[15px] sm:text-base"}`}>
        {t("extraDiscount.headline")}
      </p>
      {special != null ? (
        <p className={`mt-1.5 font-black leading-none tracking-tight text-[#A50034] ${compact ? "text-[26px]" : "text-[40px] sm:text-5xl"}`}>
          {t("extraDiscount.specialPrice", { n: special })}
        </p>
      ) : null}
      <p className={`mt-2.5 font-medium text-lg-ink ${compact ? "text-[11px] leading-4" : "text-[13px] leading-5 sm:text-sm sm:leading-6"}`}>
        {t("extraDiscount.newCustomers")}
      </p>
      <p className={`font-medium text-lg-ink ${compact ? "text-[11px] leading-4" : "text-[13px] leading-5 sm:text-sm sm:leading-6"}`}>
        {t("extraDiscount.existingCustomers")}
      </p>
      <p className={`mt-1.5 text-lg-ink/80 ${compact ? "text-[11px] leading-4" : "text-xs leading-5 sm:text-sm"}`}>
        {t("extraDiscount.duration")}
      </p>
    </div>
  )
}
