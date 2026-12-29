import { z } from "zod"
import { getStorefrontStrings } from "@/lib/storefront-i18n"

export const getLoginFormSchema = (locale?: string | null) => {
  const s = getStorefrontStrings(locale).auth.login
  return z.object({
    email: z.string().nonempty(s.emailRequired).email(s.emailInvalid),
    password: z.string().nonempty(s.passwordRequired),
  })
}

export const loginFormSchema = getLoginFormSchema("en")

export type LoginFormData = z.infer<typeof loginFormSchema>
