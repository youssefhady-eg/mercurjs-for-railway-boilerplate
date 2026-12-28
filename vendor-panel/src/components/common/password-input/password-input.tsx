import { Eye, EyeSlash } from "@medusajs/icons"
import { clx } from "@medusajs/ui"
import * as React from "react"
import { useTranslation } from "react-i18next"

type PasswordInputProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "type"
>

const inputBaseStyles = clx(
  "caret-ui-fg-base bg-ui-bg-field hover:bg-ui-bg-field-hover shadow-borders-base placeholder-ui-fg-muted text-ui-fg-base transition-fg relative w-full appearance-none rounded-md outline-none",
  "focus-visible:shadow-borders-interactive-with-active",
  "disabled:text-ui-fg-disabled disabled:!bg-ui-bg-disabled disabled:placeholder:text-ui-fg-disabled disabled:cursor-not-allowed",
  "aria-[invalid=true]:!shadow-borders-error invalid:!shadow-borders-error"
)

export const PasswordInput = React.forwardRef<
  HTMLInputElement,
  PasswordInputProps
>(({ className, dir, ...props }, ref) => {
  const { t } = useTranslation()
  const [visible, setVisible] = React.useState(false)

  return (
    <div className="relative" dir={dir}>
      <input
        ref={ref}
        type={visible ? "text" : "password"}
        className={clx(inputBaseStyles, "txt-compact-small h-8 pe-8 ps-2 py-1.5", className)}
        {...props}
        dir={dir}
      />
      <div className="absolute end-0 bottom-0 flex h-8 w-8 items-center justify-center border-s">
        <button
          className="text-ui-fg-muted hover:text-ui-fg-base focus-visible:text-ui-fg-base focus-visible:shadow-borders-interactive-w-focus active:text-ui-fg-base h-fit w-fit rounded-sm outline-none transition-all"
          type="button"
          aria-label={visible ? t("auth.hidePassword") : t("auth.showPassword")}
          onClick={() => setVisible((current) => !current)}
        >
          <span className="sr-only">
            {visible ? t("auth.hidePassword") : t("auth.showPassword")}
          </span>
          {visible ? <EyeSlash /> : <Eye />}
        </button>
      </div>
    </div>
  )
})
PasswordInput.displayName = "PasswordInput"
