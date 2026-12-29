import i18n from "i18next"
import LanguageDetector from "i18next-browser-languagedetector"
import { initReactI18next } from "react-i18next"

import { defaultI18nOptions } from "../../../i18n/config"

export const I18n = () => {
  if (i18n.isInitialized) {
    return null
  }

  i18n
    .use(
      new LanguageDetector(null, {
        lookupCookie: "lng",
        lookupLocalStorage: "lng",
        caches: ["cookie", "localStorage"],
      })
    )
    .use(initReactI18next)
    .init(defaultI18nOptions)

  // i18next does not invoke detector.cacheUserLanguage on changeLanguage;
  // persist explicitly so the choice survives a reload.
  i18n.on("languageChanged", (language) => {
    if (!language) return
    try {
      window.localStorage.setItem("lng", language)
    } catch {
      // Storage can be unavailable in private browsing; cookie still persists.
    }
    document.cookie = `lng=${encodeURIComponent(language)}; path=/; max-age=31536000; SameSite=Lax`
  })

  return null
}

export { i18n }
