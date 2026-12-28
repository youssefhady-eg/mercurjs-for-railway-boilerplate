import { listRegions } from "../data/regions"

export const checkRegion = async (locale: string) => {
  const regionCode = locale?.toLowerCase() === "ar" ? "eg" : locale
  const regions = await listRegions()
  const countries = regions
    ?.map((r) => {
      return r.countries?.map((c) => c.iso_2)
    })
    .flat()

  return countries.includes(regionCode) ? true : false
}
