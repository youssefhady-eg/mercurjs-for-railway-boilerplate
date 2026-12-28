import { useEffect, useMemo, useState, type ReactNode } from "react"

import { Button, Input, Label, Switch, Text, toast } from "@medusajs/ui"
import { useTranslation } from "react-i18next"

import {
  useAuctionSettings,
  useUpdateAuctionSettings,
} from "@hooks/api/auctions"
import {
  AuctionErrorAlert,
  AuctionPage,
  AuctionTableSkeleton,
  getAuctionErrorMessage,
} from "@routes/auctions/shared"

const ENTRY_FEE_KEYS = [
  "entry_fee.default",
  "entry_fee.min",
  "entry_fee.max",
] as const

const DURATION_KEYS = [
  "auction.duration.min_days",
  "auction.duration.max_days",
] as const

const TIERS = [1, 2, 3] as const
const DURATIONS = ["per_auction", "24h", "72h", "7d"] as const

const tierPriceKey = (tier: number, duration: string) =>
  `tier.price.${tier}.${duration}`
const tierSlotKey = (tier: number) => `tier.slot_cap.${tier}`

const OTHER_NUMERIC_KEYS = [
  "dispute.refund_days",
  "bidder.suspension_threshold",
] as const

const BOOL_KEY = "vendor.base_listing_free.default"

const ALL_NUMERIC_KEYS = [
  ...ENTRY_FEE_KEYS,
  ...DURATION_KEYS,
  ...TIERS.flatMap((tier) => [
    tierSlotKey(tier),
    ...DURATIONS.map((duration) => tierPriceKey(tier, duration)),
  ]),
  ...OTHER_NUMERIC_KEYS,
]

type FormValues = Record<string, string | boolean>

function valuesFromSettings(
  settings: Record<string, number | boolean>
): FormValues {
  const values: FormValues = {}
  for (const key of ALL_NUMERIC_KEYS) {
    const value = settings[key]
    values[key] = value === undefined || value === null ? "" : String(value)
  }
  values[BOOL_KEY] = Boolean(settings[BOOL_KEY])
  return values
}

function parseInteger(raw: string): number | null {
  const trimmed = raw.trim()
  if (!/^-?\d+$/.test(trimmed)) {
    return null
  }
  const value = Number(trimmed)
  return Number.isSafeInteger(value) ? value : null
}

function validate(
  values: FormValues
): { errors: Record<string, string>; parsed: Record<string, number | boolean> } {
  const errors: Record<string, string> = {}
  const parsed: Record<string, number | boolean> = {}

  for (const key of ALL_NUMERIC_KEYS) {
    const raw = String(values[key] ?? "").trim()
    if (!raw) {
      errors[key] = "required"
      continue
    }
    const value = parseInteger(raw)
    if (value === null) {
      errors[key] = "invalid_integer"
      continue
    }
    if (
      (key.startsWith("tier.price.") || key.startsWith("tier.slot_cap.")) &&
      value < 0
    ) {
      errors[key] = "must_be_non_negative"
    }
    if (key === "dispute.refund_days" && value < 0) {
      errors[key] = "must_be_non_negative"
    }
    parsed[key] = value
  }

  parsed[BOOL_KEY] = Boolean(values[BOOL_KEY])

  const min = parsed["entry_fee.min"]
  const def = parsed["entry_fee.default"]
  const max = parsed["entry_fee.max"]
  if (typeof min === "number" && typeof def === "number" && typeof max === "number") {
    if (min < 0 || def < 0 || max < 0) {
      errors["entry_fee.min"] = "entry_fee_out_of_bounds"
    } else if (min > def || def > max || min > max) {
      errors["entry_fee.min"] = "entry_fee_out_of_bounds"
    }
  }

  const minDays = parsed["auction.duration.min_days"]
  const maxDays = parsed["auction.duration.max_days"]
  if (typeof minDays === "number" && typeof maxDays === "number") {
    if (minDays < 1 || minDays > maxDays) {
      errors["auction.duration.min_days"] = "duration_out_of_bounds"
    }
  }

  return { errors, parsed }
}

const FieldRow = ({
  label,
  hint,
  error,
  children,
}: {
  label: string
  hint?: string
  error?: string
  children: ReactNode
}) => (
  <div className="flex flex-col gap-y-1">
    <Label size="small" weight="plus">
      {label}
    </Label>
    {children}
    {hint && !error ? (
      <Text size="xsmall" className="text-ui-fg-subtle">
        {hint}
      </Text>
    ) : null}
    {error ? (
      <Text size="xsmall" className="text-ui-fg-error">
        {error}
      </Text>
    ) : null}
  </div>
)

const Section = ({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children: ReactNode
}) => (
  <section className="px-6 py-5">
    <div className="mb-4">
      <Text size="small" weight="plus">
        {title}
      </Text>
      {description ? (
        <Text size="xsmall" className="text-ui-fg-subtle mt-1">
          {description}
        </Text>
      ) : null}
    </div>
    {children}
  </section>
)

export const AuctionSettings = () => {
  const { t } = useTranslation()
  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useAuctionSettings()
  const updateSettings = useUpdateAuctionSettings()

  const [form, setForm] = useState<FormValues>({})
  const [attempted, setAttempted] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)

  const serverSettings = useMemo(
    () => data?.settings ?? {},
    [data?.settings]
  )

  useEffect(() => {
    if (data?.settings) {
      setForm(valuesFromSettings(data.settings))
      setAttempted(false)
      setSaveError(null)
    }
  }, [data?.settings])

  const { errors, parsed } = useMemo(() => validate(form), [form])

  const diff = useMemo(() => {
    const updates: Record<string, number | boolean> = {}
    if (!data?.settings) {
      return updates
    }
    for (const key of ALL_NUMERIC_KEYS) {
      if (errors[key]) {
        continue
      }
      const next = parsed[key]
      const current = serverSettings[key]
      if (typeof next === "number" && next !== Number(current)) {
        updates[key] = next
      }
    }
    if (Boolean(form[BOOL_KEY]) !== Boolean(serverSettings[BOOL_KEY])) {
      updates[BOOL_KEY] = Boolean(form[BOOL_KEY])
    }
    return updates
  }, [data?.settings, errors, form, parsed, serverSettings])

  const hasChanges = Object.keys(diff).length > 0
  const visibleErrors = attempted ? errors : {}
  const hasValidationErrors = Object.keys(errors).length > 0

  const setField = (key: string, value: string | boolean) => {
    setForm((previous) => ({ ...previous, [key]: value }))
    setSaveError(null)
  }

  const handleSave = async () => {
    setAttempted(true)
    setSaveError(null)
    if (hasValidationErrors) {
      return
    }
    if (!hasChanges) {
      toast.info(t("auctions.settings.noChangesToast"))
      return
    }
    try {
      await updateSettings.mutateAsync(diff)
      toast.success(t("auctions.settings.saveSuccess"))
      setAttempted(false)
      refetch()
    } catch (saveErrorValue) {
      setSaveError(getAuctionErrorMessage(t, saveErrorValue))
    }
  }

  const tr = t as unknown as (
    key: string,
    options?: Record<string, unknown>
  ) => string

  const errorLabel = (key: string) => {
    const code = visibleErrors[key]
    if (!code) {
      return undefined
    }
    return tr(`auctions.settings.validation.${code}`)
  }

  const renderNumericField = (
    key: string,
    labelKey: string,
    options?: { hintKey?: string }
  ) => (
    <FieldRow
      key={key}
      label={tr(`auctions.settings.fields.${labelKey}`)}
      hint={options?.hintKey ? tr(options.hintKey) : undefined}
      error={errorLabel(key)}
    >
      <Input
        type="text"
        inputMode="numeric"
        size="small"
        value={String(form[key] ?? "")}
        onChange={(event) => setField(key, event.target.value)}
        disabled={updateSettings.isPending}
        aria-invalid={!!visibleErrors[key]}
      />
    </FieldRow>
  )

  return (
    <AuctionPage
      title={t("auctions.settings.title")}
      description={t("auctions.settings.description")}
      actions={
        <>
          <Button
            size="small"
            variant="secondary"
            onClick={() => refetch()}
            disabled={isFetching || updateSettings.isPending}
          >
            {isFetching
              ? t("auctions.common.refreshing")
              : t("auctions.common.refresh")}
          </Button>
          <Button
            size="small"
            onClick={() => {
              void handleSave()
            }}
            disabled={
              isLoading || isError || updateSettings.isPending || (attempted && hasValidationErrors)
            }
          >
            {updateSettings.isPending
              ? t("auctions.common.saving")
              : t("auctions.common.saveChanges")}
          </Button>
        </>
      }
    >
      {isError ? (
        <AuctionErrorAlert error={error} onRetry={() => refetch()} />
      ) : isLoading ? (
        <AuctionTableSkeleton cols={3} rows={8} />
      ) : (
        <>
          <Section
            title={t("auctions.settings.sections.entryFee")}
            description={t("auctions.settings.sections.entryFeeHint")}
          >
            <div className="grid gap-4 sm:grid-cols-3">
              {ENTRY_FEE_KEYS.map((key) =>
                renderNumericField(
                  key,
                  key.replace("entry_fee.", ""),
                  {
                    hintKey: `auctions.settings.hints.${key}`,
                  }
                )
              )}
            </div>
          </Section>

          <Section
            title={t("auctions.settings.sections.duration")}
            description={t("auctions.settings.sections.durationHint")}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              {DURATION_KEYS.map((key) =>
                renderNumericField(
                  key,
                  key
                    .replace("auction.duration.", "")
                    .replace("_days", ""),
                  {
                    hintKey: `auctions.settings.hints.${key}`,
                  }
                )
              )}
            </div>
          </Section>

          <Section
            title={t("auctions.settings.sections.tiers")}
            description={t("auctions.settings.sections.tiersHint")}
          >
            <div className="flex flex-col gap-5">
              {TIERS.map((tier) => (
                <div
                  key={tier}
                  className="border-ui-border-base rounded-md border p-4"
                >
                  <div className="mb-3">
                    <Text size="small" weight="plus">
                      {t("auctions.settings.tierTitle", { tier })}
                    </Text>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-5">
                    {renderNumericField(tierSlotKey(tier), "slotCap", {
                      hintKey: "auctions.settings.hints.tier.slotCap",
                    })}
                    {DURATIONS.map((duration) =>
                      renderNumericField(
                        tierPriceKey(tier, duration),
                        `price_${duration}`,
                        {
                          hintKey: "auctions.settings.hints.tier.price",
                        }
                      )
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Section>

          <Section
            title={t("auctions.settings.sections.other")}
            description={t("auctions.settings.sections.otherHint")}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              {OTHER_NUMERIC_KEYS.map((key) =>
                renderNumericField(
                  key,
                  key === "dispute.refund_days"
                    ? "disputeRefundDays"
                    : "suspensionThreshold",
                  {
                    hintKey: `auctions.settings.hints.${key}`,
                  }
                )
              )}
            </div>
            <div className="mt-5 flex items-start justify-between gap-6 rounded-md border border-ui-border-base p-4">
              <div>
                <Text size="small" weight="plus">
                  {t("auctions.settings.fields.baseListingFreeDefault")}
                </Text>
                <Text size="xsmall" className="text-ui-fg-subtle">
                  {t("auctions.settings.hints.baseListingFreeDefault")}
                </Text>
              </div>
              <Switch
                checked={Boolean(form[BOOL_KEY])}
                onCheckedChange={(checked) => setField(BOOL_KEY, checked)}
                disabled={updateSettings.isPending}
                aria-label={t("auctions.settings.fields.baseListingFreeDefault")}
              />
            </div>
          </Section>

          <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4">
            <Text size="xsmall" className="text-ui-fg-subtle">
              {hasChanges
                ? t("auctions.settings.changesPending", {
                    count: Object.keys(diff).length,
                  })
                : t("auctions.settings.noChanges")}
            </Text>
            {saveError ? (
              <Text size="small" className="text-ui-fg-error">
                {saveError}
              </Text>
            ) : null}
          </div>
        </>
      )}
    </AuctionPage>
  )
}
