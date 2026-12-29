import { zodResolver } from "@hookform/resolvers/zod"
import { Alert, Button, Heading, Hint, Input, Text } from "@medusajs/ui"
import { useForm } from "react-hook-form"
import { Trans, useTranslation } from "react-i18next"
import { Link } from "react-router-dom"
import * as z from "zod"

import { Form } from "../../components/common/form"
import { LanguageSwitcher } from "../../components/common/language-switcher/language-switcher"
import { PasswordInput } from "../../components/common/password-input/password-input"
import AvatarBox from "../../components/common/logo-box/avatar-box"
import { PoweredByGriffin } from "../../components/common/logo-box/powered-by-griffin"
import { useSignUpWithEmailPass } from "../../hooks/api"
import { isFetchError } from "../../lib/is-fetch-error"
import { useState } from "react"

export const Register = () => {
  const [success, setSuccess] = useState(false)
  const { t } = useTranslation()

  const RegisterSchema = z.object({
    name: z.string().min(2, { message: t("register.nameInvalid") }),
    email: z.string().email({ message: t("register.emailInvalid") }),
    password: z.string().min(2, { message: t("register.passwordMin") }),
    confirmPassword: z
      .string()
      .min(2, { message: t("register.confirmPasswordMin") }),
  })

  const form = useForm<z.infer<typeof RegisterSchema>>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  })

  const { mutateAsync, isPending } = useSignUpWithEmailPass()

  const handleSubmit = form.handleSubmit(
    async ({ name, email, password, confirmPassword }) => {
      if (password !== confirmPassword) {
        form.setError("password", {
          type: "manual",
          message: t("register.passwordMismatch"),
        })
        form.setError("confirmPassword", {
          type: "manual",
          message: t("register.passwordMismatch"),
        })

        return null
      }

      await mutateAsync(
        {
          name,
          email,
          password,
          confirmPassword,
        },
        {
          onError: (error) => {
            if (isFetchError(error)) {
              if (error.status === 401) {
                form.setError("email", {
                  type: "manual",
                  message: t("register.emailTaken"),
                })

                return
              }
            }

            form.setError("root.serverError", {
              type: "manual",
              message: t("login.serverError"),
            })
          },
          onSuccess: () => {
            setSuccess(true)
          },
        }
      )
    }
  )

  const serverError = form.formState.errors?.root?.serverError?.message
  const validationError =
    form.formState.errors.email?.message ||
    form.formState.errors.password?.message ||
    form.formState.errors.name?.message ||
    form.formState.errors.confirmPassword?.message

  if (success)
    return (
      <div className="bg-ui-bg-subtle relative flex min-h-dvh w-dvw items-center justify-center">
        <LanguageSwitcher />
        <div className="m-4 flex w-full max-w-[340px] flex-col items-center text-center">
          <AvatarBox />
          <Heading className="text-center">
            {t("register.thankYouTitle")}
          </Heading>
          <Text
            size="small"
            className="text-ui-fg-subtle text-center mt-2 max-w-[320px]"
          >
            {t("register.thankYouBody")}
          </Text>

          <Link to="/login" className="w-full">
            <Button className="mt-8 w-full !bg-zinc-950 !text-white hover:!bg-zinc-800 active:!bg-zinc-900 dark:!bg-zinc-100 dark:!text-zinc-950 dark:hover:!bg-white after:!hidden">
              {t("register.backToLogin")}
            </Button>
          </Link>
          <PoweredByGriffin width={104} className="mt-8" />
        </div>
      </div>
    )

  return (
    <div className="bg-ui-bg-subtle relative flex min-h-dvh w-dvw items-center justify-center">
      <LanguageSwitcher />
      <div className="m-4 flex w-full max-w-[340px] flex-col items-center">
        <AvatarBox />
        <div className="mb-6 flex flex-col items-center gap-y-1 text-center">
          <Heading className="text-center">{t("register.title")}</Heading>
          <Text size="small" className="text-ui-fg-subtle text-center">
            {t("register.hint")}
          </Text>
        </div>
        <div className="flex w-full flex-col gap-y-3">
          <Form {...form}>
            <form
              onSubmit={handleSubmit}
              className="flex w-full flex-col gap-y-5"
            >
              <div className="flex flex-col gap-y-3">
                <Form.Field
                  control={form.control}
                  name="name"
                  render={({ field }) => {
                    return (
                      <Form.Item>
                        <Form.Label>{t("register.companyName")}</Form.Label>
                        <Form.Control>
                          <Input
                            {...field}
                            className="bg-ui-bg-field placeholder:text-ui-fg-subtle"
                            placeholder={t("register.companyPlaceholder")}
                          />
                        </Form.Control>
                      </Form.Item>
                    )
                  }}
                />
                <Form.Field
                  control={form.control}
                  name="email"
                  render={({ field }) => {
                    return (
                      <Form.Item>
                        <Form.Label>{t("fields.email")}</Form.Label>
                        <Form.Control>
                          <Input
                            autoComplete="email"
                            {...field}
                            dir="ltr"
                            className="bg-ui-bg-field placeholder:text-ui-fg-subtle text-left"
                            placeholder="name@example.com"
                          />
                        </Form.Control>
                      </Form.Item>
                    )
                  }}
                />
                <Form.Field
                  control={form.control}
                  name="password"
                  render={({ field }) => {
                    return (
                      <Form.Item>
                        <Form.Label>{t("fields.password")}</Form.Label>
                        <Form.Control>
                          <PasswordInput
                            autoComplete="new-password"
                            {...field}
                            dir="ltr"
                            className="bg-ui-bg-field placeholder:text-ui-fg-subtle text-left"
                            placeholder="••••••••"
                          />
                        </Form.Control>
                      </Form.Item>
                    )
                  }}
                />
                <Form.Field
                  control={form.control}
                  name="confirmPassword"
                  render={({ field }) => {
                    return (
                      <Form.Item>
                        <Form.Label>
                          {t("fields.confirmPassword")}
                        </Form.Label>
                        <Form.Control>
                          <PasswordInput
                            autoComplete="new-password"
                            {...field}
                            dir="ltr"
                            className="bg-ui-bg-field placeholder:text-ui-fg-subtle text-left"
                            placeholder="••••••••"
                          />
                        </Form.Control>
                      </Form.Item>
                    )
                  }}
                />
              </div>
              {validationError && (
                <div className="text-center">
                  <Hint className="inline-flex" variant={"error"}>
                    {validationError}
                  </Hint>
                </div>
              )}
              {serverError && (
                <Alert
                  className="bg-ui-bg-base items-center p-2"
                  dismissible
                  variant="error"
                >
                  {serverError}
                </Alert>
              )}
              <Button
                className="w-full !bg-zinc-950 !text-white hover:!bg-zinc-800 active:!bg-zinc-900 dark:!bg-zinc-100 dark:!text-zinc-950 dark:hover:!bg-white after:!hidden"
                type="submit"
                isLoading={isPending}
              >
                {t("register.createAccount")}
              </Button>
            </form>
          </Form>
        </div>
        <div className="mt-6 flex flex-col items-center text-center">
          <span className="text-ui-fg-subtle txt-small">
            <Trans
              i18nKey="register.alreadySeller"
              components={[
                <Link
                  to="/login"
                  className="text-ui-fg-interactive transition-fg hover:text-ui-fg-interactive-hover focus-visible:text-ui-fg-interactive-hover font-medium outline-none"
                />,
              ]}
            />
          </span>
        </div>
        <PoweredByGriffin width={104} className="mt-8" />
      </div>
    </div>
  )
}
