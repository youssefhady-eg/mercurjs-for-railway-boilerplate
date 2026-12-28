import { clx } from "@medusajs/ui"
import { useTranslation } from "react-i18next"

const AUTH_LANGUAGES = [
  { code: "en", label: "English", ltr: true },
  { code: "ar", label: "العربية", ltr: false },
]

export const LanguageSwitcher = ({
  className,
}: {
  className?: string
}) => {
  const { i18n, t } = useTranslation()

  const current = i18n.language?.toLowerCase().startsWith("ar")
    ? "ar"
    : "en"

  const handleChange = async (code: string) => {
    await i18n.changeLanguage(code)
    const ltr = code !== "ar"
    document.documentElement.setAttribute("dir", ltr ? "ltr" : "rtl")
    document.documentElement.setAttribute("lang", code)
  }

  return (
    <div
      className={clx(
        "fixed end-4 top-4 z-50 flex items-center gap-2 rounded-lg border border-ui-border-base bg-ui-bg-base px-2 py-1 shadow-elevation-card-rest",
        className
      )}
    >
      <label htmlFor="auth-language" className="sr-only">
        {t("auth.language")}
      </label>
      <select
        id="auth-language"
        value={current}
        onChange={(event) => handleChange(event.target.value)}
        className="txt-small cursor-pointer bg-transparent text-ui-fg-base outline-none"
      >
        {AUTH_LANGUAGES.map((language) => (
          <option key={language.code} value={language.code}>
            {language.label}
          </option>
        ))}
      </select>
    </div>
  )
}
