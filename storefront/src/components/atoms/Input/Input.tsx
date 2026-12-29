"use client"
import { cn } from "@/lib/utils"

import { CloseIcon } from "@/icons"
import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import { EyeMini, EyeSlashMini } from "@medusajs/icons"
import { getStorefrontStrings } from "@/lib/storefront-i18n"

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  icon?: React.ReactNode
  clearable?: boolean
  error?: boolean
  changeValue?: (value: string) => void
}

export function Input({
  label,
  icon,
  clearable,
  className,
  error,
  changeValue,
  ...props
}: InputProps) {
  const pathname = usePathname()
  const locale = pathname?.split("/")[1] || ""
  const strings = getStorefrontStrings(locale).input
  const [showPassword, setShowPassword] = useState(false)
  const [inputType, setInputType] = useState(props.type)
  let paddingY = ""
  if (icon) paddingY += "ps-[46px] "
  if (clearable) paddingY += "pe-[38px] "
  if (props.type === "password") paddingY += "pe-[46px] "

  useEffect(() => {
    if (props.type === "password" && showPassword) {
      setInputType("text")
    }

    if (props.type === "password" && !showPassword) {
      setInputType("password")
    }
  }, [props.type, showPassword])

  const changeHandler = (value: string) => {
    if (changeValue) changeValue(value)
  }

  const clearHandler = () => {
    if (changeValue) changeValue("")
  }

  return (
    <label className="label-md">
      {label}
      <div className="relative mt-2">
        {icon && (
          <span className="absolute top-0 start-[16px] h-full flex items-center pointer-events-none">
            {icon}
          </span>
        )}

        <input
          className={cn(
            "w-full px-[16px] py-[12px] border rounded-sm bg-component-secondary focus:border-primary focus:outline-none focus:ring-0",
            error && "border-negative focus:border-negative",
            props.disabled && "bg-disabled cursor-not-allowed",
            paddingY,
            className
          )}
          value={props.value}
          onChange={(e) => changeHandler(e.target.value)}
          {...props}
          type={props.type === "password" ? inputType : props.type}
        />
        {clearable && props.value && (
          <button
            type="button"
            className="absolute h-full flex items-center top-0 end-[16px] cursor-pointer bg-transparent border-0 p-0"
            onClick={clearHandler}
            aria-label={strings.clear}
          >
            <CloseIcon />
          </button>
        )}
        {props.type === "password" && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={
              showPassword ? strings.hidePassword : strings.showPassword
            }
            title={showPassword ? strings.hidePassword : strings.showPassword}
            className="text-ui-fg-subtle px-4 focus:outline-none transition-all duration-150 outline-none focus:text-ui-fg-base absolute end-0 top-1/2 -translate-y-1/2 flex items-center"
          >
            {showPassword ? <EyeMini /> : <EyeSlashMini />}
          </button>
        )}
      </div>
    </label>
  )
}
