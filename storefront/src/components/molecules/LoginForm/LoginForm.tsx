"use client"
import {
  FieldError,
  FieldValues,
  FormProvider,
  useForm,
  useFormContext,
} from "react-hook-form"
import { Button } from "@/components/atoms"
import { zodResolver } from "@hookform/resolvers/zod"
import LocalizedClientLink from "@/components/molecules/LocalizedLink/LocalizedLink"
import { LabeledInput } from "@/components/cells"
import { getLoginFormSchema, LoginFormData } from "./schema"
import { useState } from "react"
import { login } from "@/lib/data/customer"
import { usePathname, useRouter } from "next/navigation"
import { getStorefrontStrings } from "@/lib/storefront-i18n"

export const LoginForm = () => {
  const pathname = usePathname()
  const locale = pathname?.split("/")[1] || ""
  const methods = useForm<LoginFormData>({
    resolver: zodResolver(getLoginFormSchema(locale)),
    defaultValues: {
      email: "",
      password: "",
    },
  })

  return (
    <FormProvider {...methods}>
      <Form locale={locale} />
    </FormProvider>
  )
}

const Form = ({ locale }: { locale: string }) => {
  const [error, setError] = useState("")
  const strings = getStorefrontStrings(locale).auth.login
  const {
    handleSubmit,
    register,
    formState: { errors, isSubmitting },
  } = useFormContext()
  const router = useRouter()

  const submit = async (data: FieldValues) => {
    const formData = new FormData()
    formData.append("email", data.email)
    formData.append("password", data.password)

    const res = await login(formData)
    if (res) {
      setError(res)
      return
    }
    setError("")
    const returnTo =
      typeof window !== "undefined"
        ? new URLSearchParams(window.location.search).get("returnTo")
        : null
    const prefix = /^[a-z]{2}$/i.test(locale) ? `/${locale}` : ""
    router.push(
      returnTo && returnTo.startsWith("/") ? returnTo : `${prefix}/user`
    )
  }

  return (
    <main className="container">
      <h1 className="heading-xl text-center uppercase my-6">{strings.title}</h1>
      <form onSubmit={handleSubmit(submit)}>
        <div className="w-96 max-w-full mx-auto space-y-4">
          <LabeledInput
            label={strings.emailLabel}
            placeholder={strings.emailPlaceholder}
            error={errors.email as FieldError}
            {...register("email")}
          />
          <LabeledInput
            label={strings.passwordLabel}
            placeholder={strings.passwordPlaceholder}
            type="password"
            error={errors.password as FieldError}
            {...register("password")}
          />
          {error && <p className="label-md text-negative">{error}</p>}
          <Button className="w-full" disabled={isSubmitting}>
            {strings.submit}
          </Button>
          <p className="text-center label-md">
            {strings.noAccount}{" "}
            <LocalizedClientLink href="/user/register" className="underline">
              {strings.signUpLink}
            </LocalizedClientLink>
          </p>
        </div>
      </form>
    </main>
  )
}
