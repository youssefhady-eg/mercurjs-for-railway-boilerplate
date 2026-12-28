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
import { LabeledInput } from "@/components/cells"
import { getRegisterFormSchema, RegisterFormData } from "./schema"
import { signup } from "@/lib/data/customer"
import { useState } from "react"
import { Container } from "@medusajs/ui"
import { PasswordValidator } from "@/components/cells/PasswordValidator/PasswordValidator"
import { usePathname } from "next/navigation"
import { getStorefrontStrings } from "@/lib/storefront-i18n"
import LocalizedClientLink from "@/components/molecules/LocalizedLink/LocalizedLink"

export const RegisterForm = () => {
  const pathname = usePathname()
  const locale = pathname?.split("/")[1] || ""
  const methods = useForm<RegisterFormData>({
    resolver: zodResolver(getRegisterFormSchema(locale)),
    defaultValues: {
      firstName: "",
      lastName: "",
      phone: "",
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
  const strings = getStorefrontStrings(locale).auth.register
  const [passwordError, setPasswordError] = useState({
    isValid: false,
    lower: false,
    upper: false,
    "8chars": false,
    symbolOrDigit: false,
  })
  const [error, setError] = useState()
  const {
    handleSubmit,
    register,
    watch,
    formState: { errors, isSubmitting },
  } = useFormContext()

  const submit = async (data: FieldValues) => {
    const formData = new FormData()
    formData.append("email", data.email)
    formData.append("password", data.password)
    formData.append("first_name", data.firstName)
    formData.append("last_name", data.lastName)
    formData.append("phone", data.phone)

    const res = passwordError.isValid && (await signup(formData))

    if (res && !res?.id) setError(res)
  }

  return (
    <main className="container">
      <Container className="border max-w-xl mx-auto mt-8 p-4">
        <h1 className="heading-md text-primary uppercase mb-8 text-center">
          {strings.title}
        </h1>
        <form onSubmit={handleSubmit(submit)}>
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            <LabeledInput
              className="md:w-1/2"
              label={strings.firstNameLabel}
              placeholder={strings.firstNamePlaceholder}
              error={errors.firstName as FieldError}
              {...register("firstName")}
            />
            <LabeledInput
              className="md:w-1/2"
              label={strings.lastNameLabel}
              placeholder={strings.lastNamePlaceholder}
              error={errors.lastName as FieldError}
              {...register("lastName")}
            />
          </div>
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            <LabeledInput
              className="md:w-1/2"
              label={strings.emailLabel}
              placeholder={strings.emailPlaceholder}
              error={errors.email as FieldError}
              {...register("email")}
            />
            <LabeledInput
              className="md:w-1/2"
              label={strings.phoneLabel}
              placeholder={strings.phonePlaceholder}
              error={errors.phone as FieldError}
              {...register("phone")}
            />
          </div>
          <div>
            <LabeledInput
              className="mb-4"
              label={strings.passwordLabel}
              placeholder={strings.passwordPlaceholder}
              type="password"
              error={errors.password as FieldError}
              {...register("password")}
            />
            <PasswordValidator
              password={watch("password")}
              setError={setPasswordError}
              locale={locale}
            />
          </div>

          {error && <p className="label-md text-negative">{error}</p>}
          <Button
            className="w-full flex justify-center mt-8 uppercase"
            disabled={isSubmitting}
            loading={isSubmitting}
          >
            {strings.submit}
          </Button>
        </form>
      </Container>
      <Container className="border max-w-xl mx-auto mt-8 p-4">
        <h1 className="heading-md text-primary uppercase mb-8 text-center">
          {strings.haveAccount}
        </h1>
        <p className="text-center label-md">
          <LocalizedClientLink href="/user">
            <Button
              variant="tonal"
              className="w-full flex justify-center mt-8 uppercase"
            >
              {strings.loginLink}
            </Button>
          </LocalizedClientLink>
        </p>
      </Container>
    </main>
  )
}
