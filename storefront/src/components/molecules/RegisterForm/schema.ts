import { z } from "zod"
import { getStorefrontStrings } from "@/lib/storefront-i18n"

export const getRegisterFormSchema = (locale?: string | null) => {
  const s = getStorefrontStrings(locale).auth.register
  return z.object({
    firstName: z.string().nonempty(s.firstNameRequired),
    lastName: z.string().nonempty(s.lastNameRequired),
    email: z.string().nonempty(s.emailRequired).email(s.emailInvalid),
    password: z
      .string()
      .nonempty(s.passwordRequired)
      .min(8, s.passwordMin)
      .regex(/^(?=.*[A-Z])(?=.*[!@#$%^&*])/, {
        message: s.passwordPattern,
      }),
    phone: z
      .string()
      .min(6, s.phoneRequired)
      .regex(/^\+?\d+$/, { message: s.phoneInvalid }),
  })
}

export const registerFormSchema = getRegisterFormSchema("en")

export type RegisterFormData = z.infer<typeof registerFormSchema>
