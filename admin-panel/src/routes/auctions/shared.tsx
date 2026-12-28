import type { ReactNode } from "react"
import { LocalizedTablePagination } from "../../components/localization/localized-table-pagination"

import {
  Alert,
  Badge,
  Button,
  Container,
  Heading,
  Label,
  Prompt,
  Skeleton,
  Table,
  Text,
} from "@medusajs/ui"
import { format } from "date-fns"
import { ar } from "date-fns/locale"
import { useTranslation } from "react-i18next"

import { i18n } from "@components/utilities/i18n/i18n"
import { getAuctionErrorDetails } from "@lib/auction-fetch"

const KNOWN_ERROR_CODES = [
  "invalid_entry_fee_status",
  "entry_fee_payment_not_found",
  "invalid_reason",
  "invalid_status",
  "invalid_tier_purchase_status",
  "tier_purchase_not_found",
  "invalid_tier",
  "invalid_duration_kind",
  "invalid_transfer_reference",
  "invalid_tier_target",
  "product_auction_mismatch",
  "product_or_auction_required",
  "seller_not_found",
  "product_not_found",
  "auction_not_found",
  "invalid_decision",
  "invalid_note",
  "dispute_not_found",
  "invalid_dispute_status",
  "invalid_ledger_type",
  "invalid_ledger_status",
  "invalid_actor_type",
  "invalid_source_type",
  "invalid_date_range",
  "invalid_from",
  "invalid_to",
  "unknown_setting",
  "invalid_setting",
  "invalid_tier_price",
  "invalid_tier_slot_cap",
  "entry_fee_out_of_bounds",
  "duration_out_of_bounds",
  "invalid_base_listing_free",
  "seller_id_required",
  "auction_not_cancellable",
  "unauthorized",
  "forbidden",
  "not_found",
] as const

const isArabic = () => i18n.language?.toLowerCase().startsWith("ar")

export function formatMoney(amount: number | null | undefined): string {
  const value = Number(amount ?? 0)
  if (isArabic()) {
    return new Intl.NumberFormat("ar-EG-u-nu-latn", {
      style: "currency",
      currency: "EGP",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value)
  }
  return `${value.toLocaleString("en-EG")} EGP`
}

export function formatDateTime(value?: string | null): string {
  if (!value) {
    return "—"
  }
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) {
    return String(value)
  }
  if (isArabic()) {
    return format(date, "d MMMM yyyy HH:mm", { locale: ar })
  }
  return date.toLocaleString()
}

export function getAuctionErrorMessage(
  t: any,
  error: unknown
): string {
  const details = getAuctionErrorDetails(error)
  const code = details.code
  const base =
    code && (KNOWN_ERROR_CODES as readonly string[]).includes(code)
      ? String(t(`auctions.errors.codes.${code}`))
      : details.message || String(t("auctions.errors.generic"))
  const meta = [
    details.code,
    details.status ? `HTTP ${details.status}` : undefined,
  ]
    .filter(Boolean)
    .join(", ")
  return meta ? `${base} (${meta})` : base
}

export const AuctionPage = ({
  title,
  description,
  actions,
  children,
}: {
  title: string
  description?: string
  actions?: ReactNode
  children: ReactNode
}) => {
  return (
    <Container className="divide-y p-0">
      <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4">
        <div>
          <Heading>{title}</Heading>
          {description ? (
            <Text size="small" className="text-ui-fg-subtle mt-1">
              {description}
            </Text>
          ) : null}
        </div>
        {actions ? <div className="flex items-center gap-2">{actions}</div> : null}
      </div>
      {children}
    </Container>
  )
}

export const AuctionErrorAlert = ({
  error,
  onRetry,
}: {
  error: unknown
  onRetry?: () => void
}) => {
  const { t } = useTranslation()
  const details = getAuctionErrorDetails(error)
  const message = getAuctionErrorMessage(t, error)
  const meta = [
    details.code,
    details.status ? `HTTP ${details.status}` : undefined,
  ]
    .filter(Boolean)
    .join(" · ")

  return (
    <div className="px-6 py-4">
      <Alert variant="error">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Text size="small" weight="plus">
              {t("auctions.common.errorTitle")}
            </Text>
            <Text size="small">{message}</Text>
            {meta ? (
              <Text size="xsmall" className="text-ui-fg-subtle">
                {meta}
              </Text>
            ) : null}
          </div>
          {onRetry ? (
            <Button size="small" variant="secondary" onClick={onRetry}>
              {t("auctions.common.retry")}
            </Button>
          ) : null}
        </div>
      </Alert>
    </div>
  )
}

export const AuctionTableSkeleton = ({
  rows = 5,
  cols = 5,
}: {
  rows?: number
  cols?: number
}) => {
  return (
    <div className="divide-y">
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <div
          key={rowIndex}
          className="grid items-center gap-4 px-6 py-4"
          style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: cols }).map((__, colIndex) => (
            <Skeleton key={colIndex} className="h-4 w-full max-w-[180px]" />
          ))}
        </div>
      ))}
    </div>
  )
}

export const EmptyTableRow = ({
  colSpan,
  message,
}: {
  colSpan: number
  message: string
}) => {
  return (
    <Table.Row>
      <Table.Cell {...({ colSpan } as any)}>
        <div className="flex h-24 items-center justify-center">
          <Text size="small" className="text-ui-fg-subtle">
            {message}
          </Text>
        </div>
      </Table.Cell>
    </Table.Row>
  )
}

const STATUS_COLORS: Record<
  string,
  "green" | "red" | "blue" | "orange" | "grey" | "purple"
> = {
  pending_confirmation: "orange",
  pending: "orange",
  requested: "orange",
  confirmed: "green",
  paid_confirmed: "blue",
  active: "green",
  queued: "purple",
  waived: "blue",
  refunded: "red",
  rejected: "red",
  revoked: "red",
  expired: "grey",
  open: "orange",
  upheld: "green",
  resolved: "green",
  live: "green",
  scheduled: "blue",
  draft: "grey",
  ended: "grey",
  cancelled: "red",
  completed: "green",
  no_sale: "grey",
  reserve_not_met: "grey",
  winner_pending: "orange",
  winner_confirmed: "blue",
  shipped: "blue",
}

export const AuctionStatusBadge = ({ status }: { status: string }) => {
  const { t } = useTranslation()
  const translated = String(
    t(`auctions.statuses.${status}`, {
      defaultValue: status.replace(/_/g, " "),
    })
  )
  return (
    <Badge color={STATUS_COLORS[status] ?? "grey"}>{translated}</Badge>
  )
}

export const ConfirmDialog = ({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel,
  onConfirm,
  pending,
  danger = false,
  children,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description: string
  confirmLabel: string
  onConfirm: () => void | Promise<void>
  pending?: boolean
  danger?: boolean
  children?: ReactNode
}) => {
  const { t } = useTranslation()
  return (
    <Prompt open={open} onOpenChange={onOpenChange} variant={danger ? "danger" : "confirmation"}>
      <Prompt.Content>
        <Prompt.Header>
          <Prompt.Title>{title}</Prompt.Title>
          <Prompt.Description>{description}</Prompt.Description>
        </Prompt.Header>
        {children ? (
          <div className="flex flex-col gap-y-2 px-6 py-4">{children}</div>
        ) : null}
        <Prompt.Footer>
          <Prompt.Cancel disabled={pending}>
            {t("auctions.common.cancel")}
          </Prompt.Cancel>
          <Button
            size="small"
            variant={danger ? "danger" : "primary"}
            disabled={pending}
            onClick={() => {
              void onConfirm()
            }}
          >
            {pending ? t("auctions.common.processing") : confirmLabel}
          </Button>
        </Prompt.Footer>
      </Prompt.Content>
    </Prompt>
  )
}

export const AuctionPagination = ({
  count,
  limit,
  offset,
  onOffsetChange,
}: {
  count: number
  limit: number
  offset: number
  onOffsetChange: (offset: number) => void
}) => {
  const pageCount = Math.max(1, Math.ceil(count / limit))
  const pageIndex = Math.floor(offset / limit)
  return (
    <LocalizedTablePagination
      className="w-full"
      count={count}
      pageSize={limit}
      pageIndex={pageIndex}
      pageCount={pageCount}
      canPreviousPage={pageIndex > 0}
      canNextPage={pageIndex + 1 < pageCount}
      previousPage={() => onOffsetChange(Math.max(0, offset - limit))}
      nextPage={() => onOffsetChange(offset + limit)}
    />
  )
}

export const FilterField = ({
  label,
  children,
}: {
  label: string
  children: ReactNode
}) => (
  <div className="flex flex-col gap-y-1">
    <Label size="xsmall" weight="plus">
      {label}
    </Label>
    {children}
  </div>
)

export const NativeSelect = ({
  value,
  onChange,
  children,
  ariaLabel,
  disabled,
}: {
  value: string
  onChange: (value: string) => void
  children: ReactNode
  ariaLabel?: string
  disabled?: boolean
}) => (
  <select
    aria-label={ariaLabel}
    disabled={disabled}
    value={value}
    onChange={(event) => onChange(event.target.value)}
    className="bg-ui-bg-component border-ui-border-base txt-compact-small text-ui-fg-base focus-visible:shadow-borders-focus h-8 w-full rounded-md border px-2 outline-none disabled:cursor-not-allowed disabled:opacity-50"
  >
    {children}
  </select>
)

export const Toolbar = ({ children }: { children: ReactNode }) => (
  <div className="flex flex-wrap items-end gap-3 px-6 py-4">{children}</div>
)
