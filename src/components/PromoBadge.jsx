import { promoCopy } from "../data/catalog"
import { useLang } from "../i18n/LanguageProvider"

export default function PromoBadge({ promo, size = "card" }) {
  const { t } = useLang()
  const theme = promoCopy(promo, t)
  if (!theme) return null

  if (size === "chip") {
    const percent =
      Number(promo?.percentOff) ||
      (theme.kind === "intro88" ? 88 : theme.kind === "ohsem" || theme.kind === "half12" ? 50 : 0)
    const cashOff =
      Number(promo?.extraOff) ||
      (theme.kind === "earlywave" || theme.kind === "artcool"
        ? 5
        : theme.kind === "rebate20"
          ? 20
          : theme.kind === "rebate15"
            ? 15
            : theme.kind === "rebate10"
              ? 10
              : 0)
    if (percent > 0) {
      return (
        <span className="inline-flex items-end gap-1 rounded-md bg-[#A50034] px-2.5 py-1.5 text-white">
          <span className="text-[24px] font-extrabold leading-none tracking-tight">{percent}%</span>
          <span className="pb-px text-[13px] font-bold leading-none">OFF</span>
        </span>
      )
    }
    if (cashOff > 0) {
      return (
        <span className="inline-flex items-end gap-1 rounded-md bg-[#A50034] px-2.5 py-1.5 text-white">
          <span className="text-[22px] font-extrabold leading-none tracking-tight">RM{cashOff}</span>
          <span className="pb-px text-[13px] font-bold leading-none">OFF</span>
        </span>
      )
    }
    return (
      <span className="inline-flex max-w-full rounded-md bg-[#A50034] px-2.5 py-1.5 text-[13px] font-bold leading-tight text-white">
        {theme.badge}
      </span>
    )
  }

  if (size === "tab") {
    return (
      <span className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-black tracking-wide ${theme.className}`}>
        {theme.badge}
      </span>
    )
  }

  if (size === "banner") {
    return (
      <div className={`flex flex-wrap items-center justify-between gap-3 rounded-[22px] px-5 py-4 ${theme.className}`}>
        <div>
          <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] opacity-80">{theme.kicker}</p>
          <p className="mt-1 text-xl font-black leading-none tracking-tight">{theme.badge}</p>
        </div>
        <p className="text-sm font-semibold">{theme.line}</p>
      </div>
    )
  }

  return (
    <div className={`flex min-h-[58px] items-center justify-between gap-3 rounded-2xl px-3 py-2 ${theme.className}`}>
      <div>
        <p className="text-[9px] font-extrabold uppercase tracking-[0.18em] opacity-80">{theme.kicker}</p>
        <p className="mt-0.5 text-[15px] font-black leading-none tracking-tight">{theme.badge}</p>
      </div>
      <p className="max-w-[46%] text-right text-[11px] font-bold leading-tight">{theme.line}</p>
    </div>
  )
}
