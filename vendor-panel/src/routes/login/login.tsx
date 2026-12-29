import { zodResolver } from "@hookform/resolvers/zod"
import { XCircleSolid, XMarkMini } from "@medusajs/icons"
import { Alert, Button, Heading, Hint, Input, Text } from "@medusajs/ui"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { Trans, useTranslation } from "react-i18next"
import { Link, useNavigate, useSearchParams } from "react-router-dom"
import * as z from "zod"

import { Form } from "../../components/common/form"
import { LanguageSwitcher } from "../../components/common/language-switcher/language-switcher"
import { PasswordInput } from "../../components/common/password-input/password-input"
import AvatarBox from "../../components/common/logo-box/avatar-box"
import { PoweredByGriffin } from "../../components/common/logo-box/powered-by-griffin"
import { useDashboardExtension } from "../../extensions"
import { useSignInWithEmailPass } from "../../hooks/api"
import { isFetchError } from "../../lib/is-fetch-error"

export const Login = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  const reason = (searchParams.get("reason") || "").trim().toLowerCase()
  const [showUnauthorized, setShowUnauthorized] = useState(true)

  const LoginSchema = z.object({
    email: z.string().email(t("resetPassword.emailInvalid")),
    password: z.string().min(1, t("resetPassword.passwordRequired")),
  })

  const { getWidgets } = useDashboardExtension()

  const from = "/dashboard"

  const form = useForm<z.infer<typeof LoginSchema>>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  })

  const { mutateAsync, isPending } = useSignInWithEmailPass()

  const handleSubmit = form.handleSubmit(async ({ email, password }) => {
    await mutateAsync(
      {
        email,
        password,
      },
      {
        onError: (error) => {
          if (isFetchError(error)) {
            if (error.status === 401) {
              form.setError("email", {
                type: "manual",
                message: t("login.invalidCredentials"),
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
          setTimeout(() => {
            navigate(from, { replace: true })
          }, 1000)
        },
      }
    )
  })

  const serverError = form.formState.errors?.root?.serverError?.message
  const validationError =
    form.formState.errors.email?.message ||
    form.formState.errors.password?.message

  return (
    <div className="bg-ui-bg-subtle relative flex min-h-dvh w-full justify-center px-4 py-6">
      <LanguageSwitcher />
      <div className="m-auto flex w-full max-w-[340px] flex-col items-center">
        <AvatarBox />
        <div className="mb-6 flex flex-col items-center gap-y-1 text-center">
          <Heading className="text-center">{t("login.title")}</Heading>
          <Text size="small" className="text-ui-fg-subtle text-center">
            {t("login.hint")}
          </Text>
        </div>
        <div className="flex w-full flex-col gap-y-3">
          {getWidgets("login.before").map((Component, i) => {
            return <Component key={i} />
          })}
          <Form {...form}>
            <form
              onSubmit={handleSubmit}
              className="flex w-full flex-col gap-y-5"
            >
              <div className="flex flex-col gap-y-3">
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
                            autoComplete="current-password"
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
              {!serverError && reason === "unauthorized" && showUnauthorized && (
                <div
                  role="alert"
                  className="relative flex w-full items-start gap-2 rounded-lg border bg-ui-bg-base p-3 text-start"
                >
                  <XCircleSolid className="mt-0.5 shrink-0 text-ui-tag-red-icon" />
                  <div className="flex min-w-0 flex-1 flex-col gap-y-1 pe-6">
                    <span className="txt-small font-medium">
                      {t("login.unauthorizedTitle")}
                    </span>
                    <span className="txt-small text-ui-fg-subtle">
                      {t("login.unauthorizedDescription")}
                    </span>
                  </div>
                  <button
                    type="button"
                    aria-label={t("actions.close")}
                    onClick={() => setShowUnauthorized(false)}
                    className="absolute end-3 top-3 inline-flex h-5 w-5 items-center justify-center rounded-md text-ui-fg-subtle transition-fg hover:bg-ui-bg-base-hover hover:text-ui-fg-base focus-visible:outline-none focus-visible:shadow-borders-interactive-with-focus"
                  >
                    <XMarkMini />
                  </button>
                </div>
              )}
              <Button
                className="w-full !bg-zinc-950 !text-white hover:!bg-zinc-800 active:!bg-zinc-900 dark:!bg-zinc-100 dark:!text-zinc-950 dark:hover:!bg-white after:!hidden"
                type="submit"
                isLoading={isPending}
              >
                {t("actions.continueWithEmail")}
              </Button>
            </form>
          </Form>
          {getWidgets("login.after").map((Component, i) => {
            return <Component key={i} />
          })}
        </div>
        <div className="mt-6 flex flex-col items-center gap-y-2 text-center">
          <span className="text-ui-fg-subtle txt-small">
            <Trans
              i18nKey="login.forgotPassword"
              components={[
                <Link
                  key="reset-password-link"
                  to="/reset-password"
                  className="text-ui-fg-interactive transition-fg hover:text-ui-fg-interactive-hover focus-visible:text-ui-fg-interactive-hover font-medium outline-none"
                />,
              ]}
            />
          </span>
          {__DISABLE_SELLERS_REGISTRATION__ === "false" && (
            <span className="text-ui-fg-subtle txt-small">
              <Trans
                i18nKey="login.notSellerYet"
                components={[
                  <Link
                    to="/register"
                    className="text-ui-fg-interactive transition-fg hover:text-ui-fg-interactive-hover focus-visible:text-ui-fg-interactive-hover font-medium outline-none"
                  />,
                ]}
              />
            </span>
          )}
        </div>
        <PoweredByGriffin width={104} className="mt-8" />
      </div>
    </div>
  )
}
