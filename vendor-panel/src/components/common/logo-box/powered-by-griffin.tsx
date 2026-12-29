import { clx } from "@medusajs/ui"
import { useTranslation } from "react-i18next"

/**
 * "Powered by Griffin" attribution using the stacked lockup from the Griffin
 * kit. Theme-aware: the black lockup is used on light backgrounds and the
 * white lockup on dark backgrounds. Intrinsic aspect ratio (760x579) is
 * preserved so the lockup is never squashed or cropped.
 */
const STACKED_ASPECT = 760 / 579

type PoweredByGriffinProps = {
  /** Rendered width in px (capped around 110px in sidebars). */
  width?: number
  /** Optional rendered height in px (computed from width when omitted). */
  height?: number
  className?: string
  alt?: string
}

export const PoweredByGriffin = ({
  width: widthProp,
  height: heightProp,
  className,
  alt,
}: PoweredByGriffinProps) => {
  const { t } = useTranslation()
  const resolvedAlt = alt ?? t("auth.poweredBy")
  const resolvedWidth =
    widthProp ?? (heightProp ? Math.round(heightProp * STACKED_ASPECT) : 104)
  const resolvedHeight = Math.round(resolvedWidth / STACKED_ASPECT)

  return (
    <span
      className={clx("inline-flex items-center justify-center", className)}
      title={resolvedAlt}
    >
      <img
        src="/brand/griffin-powered-by-stacked-black.png"
        alt={resolvedAlt}
        width={resolvedWidth}
        height={resolvedHeight}
        className="block h-auto max-w-[110px] dark:hidden"
        style={{ width: `${resolvedWidth}px` }}
      />
      <img
        src="/brand/griffin-powered-by-stacked-white.png"
        alt={resolvedAlt}
        width={resolvedWidth}
        height={resolvedHeight}
        className="hidden h-auto max-w-[110px] dark:block"
        style={{ width: `${resolvedWidth}px` }}
      />
    </span>
  )
}
