export const toHreflang = (code: string): string => {
  const map: Record<string, string> = {
    us: "en-US",
    gb: "en-GB",
    au: "en-AU",
    ca: "en-CA",
    ie: "en-IE",
    pl: "pl-PL",
    de: "de-DE",
    fr: "fr-FR",
    es: "es-ES",
    it: "it-IT",
    nl: "nl-NL",
    se: "sv-SE",
    no: "nb-NO",
    dk: "da-DK",
    cz: "cs-CZ",
    sk: "sk-SK",
    pt: "pt-PT",
    br: "pt-BR",
    at: "de-AT",
    ch: "de-CH",
    cn: "zh-CN",
    jp: "ja-JP",
    kr: "ko-KR",
    tw: "zh-TW",
    hk: "zh-HK",
    sg: "en-SG",
    my: "ms-MY",
    eg: "en-EG",
    ar: "ar-EG",
  }
  return map[code] || code
}

export const buildAlternates = (
  baseUrl: string,
  path: string,
  locale: string
) => {
  const cleanPath = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`
  const en = `${baseUrl}/eg${cleanPath}`
  const ar = `${baseUrl}/ar${cleanPath}`
  const isArabic = locale?.toLowerCase().startsWith("ar")
  const canonical = isArabic ? ar : en
  return {
    canonical,
    languages: {
      "en-EG": en,
      "ar-EG": ar,
      "x-default": en,
    } as Record<string, string>,
  }
}
