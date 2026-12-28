"use client"

import {
  Listbox,
  ListboxButton,
  ListboxOption,
  ListboxOptions,
  Transition,
} from "@headlessui/react"
import { Fragment, useEffect, useMemo, useState } from "react"
import ReactCountryFlag from "react-country-flag"

import { useParams, usePathname, useRouter } from "next/navigation"
import { HttpTypes } from "@medusajs/types"

import { updateRegionWithValidation } from "@/lib/data/cart"
import { Label } from "@medusajs/ui"
import { toast } from "@/lib/helpers/toast"
import {
  formatStorefrontString,
  getStorefrontStrings,
  isArabicLocale,
} from "@/lib/storefront-i18n"

type CountryOption = {
  country: string
  region: string
  label: string
}

type CountrySelectProps = {
  regions: HttpTypes.StoreRegion[]
  locale?: string
}

const CountrySelect = ({ regions, locale }: CountrySelectProps) => {
  const params = useParams()
  const activeLocale =
    locale || (typeof params?.locale === "string" ? params.locale : undefined)
  const countryCode = isArabicLocale(activeLocale)
    ? "eg"
    : typeof params?.locale === "string"
    ? params.locale
    : "eg"
  const router = useRouter()
  const pathname = usePathname() || "/"
  const currentPath = pathname.replace(/^\/(ar|eg)(?=\/|$)/, "") || "/"
  const strings = getStorefrontStrings(activeLocale)

  const options = useMemo(() => {
    return regions
      ?.map((r) => {
        return r.countries?.map((c) => ({
          country: c.iso_2,
          region: r.id,
          label: c.display_name,
        }))
      })
      .flat()
      .sort((a, b) => (a?.label ?? "").localeCompare(b?.label ?? ""))
  }, [regions])

  const [current, setCurrent] = useState<
    | { country: string | undefined; region: string; label: string | undefined }
    | undefined
  >(() => options?.find((o) => o?.country === countryCode))

  useEffect(() => {
    if (countryCode) {
      const option = options?.find((o) => o?.country === countryCode)
      setCurrent(option)
    }
  }, [options, countryCode])

  const handleChange = async (option: CountryOption) => {
    try {
      const result = await updateRegionWithValidation(option.country, currentPath)

      if (result.removedItems.length > 0) {
        const itemsList = result.removedItems.join(", ")
        const count = result.removedItems.length
        toast.info({
          title: strings.country.cartUpdated,
          description: `${itemsList} ${formatStorefrontString(
            count === 1 ? strings.country.itemIs : strings.country.itemAre,
            {}
          )} ${strings.country.notAvailableIn} ${option.label} ${formatStorefrontString(
            count === 1 ? strings.country.itemWas : strings.country.itemWere,
            {}
          )} ${strings.country.removedFromCart}`,
        })
      }

      // Navigate to new region
      router.push(result.newPath)
      router.refresh()
    } catch (error: any) {
      toast.error({
        title: strings.country.errorSwitchingRegion,
        description:
          error?.message || strings.country.failedUpdateRegion,
      })
    }
  }

  return (
    <div className="md:flex gap-2 items-center justify-end relative">
      <Label className="label-md hidden md:block">
        {strings.header.shippingTo}
      </Label>
      <div>
        <Listbox
          onChange={handleChange}
          defaultValue={
            countryCode
              ? options?.find((o) => o?.country === countryCode)
              : undefined
          }
        >
          <ListboxButton className="relative w-16 flex justify-between items-center h-10 bg-component-secondary text-start cursor-default focus:outline-none border rounded-lg focus-visible:ring-2 focus-visible:ring-opacity-75 focus-visible:ring-white focus-visible:ring-offset-gray-300 focus-visible:ring-offset-2 focus-visible:border-gray-300 text-base-regular">
            <div className="txt-compact-small flex items-start mx-auto">
              {current && (
                <span className="txt-compact-small flex items-center gap-x-2">
                  {/* @ts-ignore */}
                  <ReactCountryFlag
                    alt={`${current.country?.toUpperCase()} flag`}
                    svg
                    style={{
                      width: "16px",
                      height: "16px",
                    }}
                    countryCode={current.country ?? ""}
                  />
                  {current.country?.toUpperCase()}
                </span>
              )}
            </div>
          </ListboxButton>
          <div className="flex relative w-16">
            <Transition
              as={Fragment}
              leave="transition ease-in duration-150"
              leaveFrom="opacity-100"
              leaveTo="opacity-0"
            >
              <ListboxOptions className="no-scrollbar absolute z-20 overflow-auto text-small-regular bg-white border rounded-lg border-top-0 max-h-60 focus:outline-none sm:text-sm end-0">
                {options?.map((o, index) => {
                  return (
                    <ListboxOption
                      key={index}
                      value={o}
                      className="cursor-pointer select-none relative w-16 hover:bg-gray-50 py-2 border-b"
                    >
                      <span className="flex items-center gap-x-2 px-2">
                        {/* @ts-ignore */}
                        <ReactCountryFlag
                          svg
                          style={{
                            width: "16px",
                            height: "16px",
                          }}
                          countryCode={o?.country ?? ""}
                        />{" "}
                        {o?.country?.toUpperCase()}
                      </span>
                    </ListboxOption>
                  )
                })}
              </ListboxOptions>
            </Transition>
          </div>
        </Listbox>
      </div>
    </div>
  )
}

export default CountrySelect
