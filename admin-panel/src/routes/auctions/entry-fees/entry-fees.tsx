import { useMemo, useState } from "react"

import {
  Button,
  Label,
  Table,
  Text,
  Textarea,
  toast,
} from "@medusajs/ui"
import { useTranslation } from "react-i18next"

import {
  useAuctionProductLabel,
  useConfirmEntryFee,
  useCustomerLabel,
  useEntryFeePayments,
  useRejectEntryFee,
  useWaiveEntryFee,
} from "@hooks/api/auctions"
import { getAuctionErrorMessage } from "@routes/auctions/shared"
import {
  AuctionErrorAlert,
  AuctionPage,
  AuctionPagination,
  AuctionStatusBadge,
  AuctionTableSkeleton,
  ConfirmDialog,
  EmptyTableRow,
  formatDateTime,
  formatMoney,
} from "@routes/auctions/shared"
import type { EntryFeePayment } from "@custom-types/auction"

const PAGE_SIZE = 50

type TabKey = "pending" | "confirmed" | "waived" | "rejected" | "refunded"

const TAB_STATUS: Record<TabKey, string> = {
  pending: "pending_confirmation",
  confirmed: "confirmed",
  waived: "waived",
  rejected: "refunded",
  refunded: "refunded",
}

const TABS: TabKey[] = [
  "pending",
  "confirmed",
  "waived",
  "rejected",
  "refunded",
]

const CustomerCell = ({ customerId }: { customerId: string }) => {
  const { data } = useCustomerLabel(customerId)
  const customer = data?.customer
  const name = [customer?.first_name, customer?.last_name]
    .filter(Boolean)
    .join(" ")

  return (
    <div className="flex flex-col">
      <Text size="small" weight="plus">
        {name || customer?.email || customerId}
      </Text>
      {name && customer?.email ? (
        <Text size="xsmall" className="text-ui-fg-subtle">
          {customer.email}
        </Text>
      ) : null}
      {name || customer?.email ? (
        <Text size="xsmall" className="text-ui-fg-muted">
          {customerId}
        </Text>
      ) : null}
    </div>
  )
}

const AuctionProductCell = ({
  auctionId,
  productId,
  productTitle,
}: {
  auctionId: string
  productId?: string | null
  productTitle?: string | null
}) => {
  const { t } = useTranslation()
  const { data } = useAuctionProductLabel(productTitle ? null : auctionId)
  const resolvedProductId = productId || data?.productId
  return (
    <div className="flex flex-col">
      <Text size="small" weight="plus">
        {productTitle ||
          data?.productTitle ||
          resolvedProductId ||
          t("auctions.common.notProvided")}
      </Text>
      {resolvedProductId ? (
        <Text size="xsmall" className="text-ui-fg-muted">
          {t("auctions.common.productId")}: {resolvedProductId}
        </Text>
      ) : null}
      <Text size="xsmall" className="text-ui-fg-subtle">
        {t("auctions.common.auctionId")}: {auctionId}
      </Text>
    </div>
  )
}

type ActionState = {
  kind: "confirm" | "reject" | "waive"
  payment: EntryFeePayment
} | null

export const EntryFees = () => {
  const { t } = useTranslation()
  const [tab, setTab] = useState<TabKey>("pending")
  const [offset, setOffset] = useState(0)
  const [action, setAction] = useState<ActionState>(null)
  const [note, setNote] = useState("")
  const [actionError, setActionError] = useState<string | null>(null)

  const status = TAB_STATUS[tab]
  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useEntryFeePayments({ status, limit: PAGE_SIZE, offset })

  const confirmFee = useConfirmEntryFee()
  const rejectFee = useRejectEntryFee()
  const waiveFee = useWaiveEntryFee()

  const rows = useMemo(() => {
    const list = data?.entry_fee_payments ?? []
    if (tab === "rejected") {
      return list.filter(
        (payment) =>
          !!payment.refund_reason &&
          payment.refund_reason !== "dispute_upheld" &&
          payment.refund_reason !== "auction_cancelled"
      )
    }
    if (tab === "refunded") {
      return list.filter(
        (payment) =>
          !payment.refund_reason ||
          payment.refund_reason === "dispute_upheld" ||
          payment.refund_reason === "auction_cancelled"
      )
    }
    return list
  }, [data?.entry_fee_payments, tab])

  const totalCount =
    tab === "rejected" || tab === "refunded"
      ? rows.length
      : data?.count ?? 0

  const closeDialog = () => {
    if (
      confirmFee.isPending ||
      rejectFee.isPending ||
      waiveFee.isPending
    ) {
      return
    }
    setAction(null)
    setNote("")
    setActionError(null)
  }

  const openAction = (kind: NonNullable<ActionState>["kind"], payment: EntryFeePayment) => {
    setAction({ kind, payment })
    setNote("")
    setActionError(null)
  }

  const submitAction = async () => {
    if (!action) {
      return
    }
    setActionError(null)
    try {
      if (action.kind === "confirm") {
        await confirmFee.mutateAsync(action.payment.id)
        toast.success(t("auctions.entryFees.confirmSuccess"))
      } else if (action.kind === "reject") {
        await rejectFee.mutateAsync({
          id: action.payment.id,
          reason: note.trim() || undefined,
        })
        toast.success(t("auctions.entryFees.rejectSuccess"))
      } else {
        await waiveFee.mutateAsync({
          id: action.payment.id,
          reason: note.trim() || undefined,
        })
        toast.success(t("auctions.entryFees.waiveSuccess"))
      }
      setAction(null)
      setNote("")
    } catch (submitError) {
      setActionError(getAuctionErrorMessage(t, submitError))
    }
  }

  const isPending =
    confirmFee.isPending || rejectFee.isPending || waiveFee.isPending

  const dialogTitle =
    action?.kind === "confirm"
      ? t("auctions.entryFees.confirmTitle")
      : action?.kind === "reject"
        ? t("auctions.entryFees.rejectTitle")
        : t("auctions.entryFees.waiveTitle")

  const dialogDescription =
    action?.kind === "confirm"
      ? t("auctions.entryFees.confirmDescription", {
          amount: formatMoney(action.payment.amount),
          customer: action.payment.customer_id,
        })
      : action?.kind === "reject"
        ? t("auctions.entryFees.rejectDescription", {
            customer: action?.payment.customer_id,
          })
        : t("auctions.entryFees.waiveDescription", {
            customer: action?.payment.customer_id,
          })

  return (
    <AuctionPage
      title={t("auctions.entryFees.title")}
      description={t("auctions.entryFees.description")}
      actions={
        <Button
          size="small"
          variant="secondary"
          onClick={() => refetch()}
          disabled={isFetching}
        >
          {isFetching
            ? t("auctions.common.refreshing")
            : t("auctions.common.refresh")}
        </Button>
      }
    >
      <div className="flex flex-wrap gap-2 px-6 py-4">
        {TABS.map((key) => (
          <Button
            key={key}
            size="small"
            variant={tab === key ? "primary" : "secondary"}
            onClick={() => {
              setTab(key)
              setOffset(0)
            }}
          >
            {t(`auctions.entryFees.tabs.${key}`)}
          </Button>
        ))}
      </div>

      {isError ? (
        <AuctionErrorAlert error={error} onRetry={() => refetch()} />
      ) : isLoading ? (
        <AuctionTableSkeleton cols={7} />
      ) : (
        <div className="overflow-x-auto">
          <Table>
            <Table.Header>
              <Table.Row>
                <Table.HeaderCell>{t("auctions.entryFees.customer")}</Table.HeaderCell>
                <Table.HeaderCell>
                  {t("auctions.entryFees.auctionProduct")}
                </Table.HeaderCell>
                <Table.HeaderCell>{t("auctions.entryFees.amount")}</Table.HeaderCell>
                <Table.HeaderCell>
                  {t("auctions.entryFees.transferReference")}
                </Table.HeaderCell>
                <Table.HeaderCell>{t("auctions.common.created")}</Table.HeaderCell>
                <Table.HeaderCell>{t("auctions.common.status")}</Table.HeaderCell>
                <Table.HeaderCell>{t("auctions.common.actions")}</Table.HeaderCell>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {rows.length === 0 ? (
                <EmptyTableRow
                  colSpan={7}
                  message={t("auctions.entryFees.empty")}
                />
              ) : (
                rows.map((payment) => (
                  <Table.Row key={payment.id}>
                    <Table.Cell>
                      <CustomerCell customerId={payment.customer_id} />
                    </Table.Cell>
                    <Table.Cell>
                      <AuctionProductCell
                        auctionId={payment.auction_id}
                        productId={payment.product_id}
                        productTitle={payment.product_title}
                      />
                    </Table.Cell>
                    <Table.Cell>
                      <div className="flex flex-col">
                        <Text size="small" weight="plus">
                          {formatMoney(payment.amount)}
                        </Text>
                        <Text size="xsmall" className="text-ui-fg-subtle">
                          {t("auctions.common.vat")}:{" "}
                          {formatMoney(payment.vat_amount)}
                        </Text>
                      </div>
                    </Table.Cell>
                    <Table.Cell>
                      <Text size="small">
                        {payment.transfer_reference || "—"}
                      </Text>
                    </Table.Cell>
                    <Table.Cell>
                      <Text size="small">
                        {formatDateTime(payment.created_at)}
                      </Text>
                    </Table.Cell>
                    <Table.Cell>
                      <div className="flex flex-col items-start gap-1">
                        <AuctionStatusBadge status={payment.status} />
                        {payment.refund_reason ? (
                          <Text size="xsmall" className="text-ui-fg-subtle">
                            {payment.refund_reason}
                          </Text>
                        ) : null}
                      </div>
                    </Table.Cell>
                    <Table.Cell>
                      {payment.status === "pending_confirmation" ? (
                        <div className="flex flex-wrap gap-2">
                          <Button
                            size="small"
                            onClick={() => openAction("confirm", payment)}
                          >
                            {t("auctions.entryFees.confirm")}
                          </Button>
                          <Button
                            size="small"
                            variant="secondary"
                            onClick={() => openAction("waive", payment)}
                          >
                            {t("auctions.entryFees.waive")}
                          </Button>
                          <Button
                            size="small"
                            variant="danger"
                            onClick={() => openAction("reject", payment)}
                          >
                            {t("auctions.entryFees.reject")}
                          </Button>
                        </div>
                      ) : (
                        <Text size="small" className="text-ui-fg-subtle">
                          —
                        </Text>
                      )}
                    </Table.Cell>
                  </Table.Row>
                ))
              )}
            </Table.Body>
          </Table>
          <AuctionPagination
            count={totalCount}
            limit={PAGE_SIZE}
            offset={offset}
            onOffsetChange={setOffset}
          />
        </div>
      )}

      <ConfirmDialog
        open={!!action}
        onOpenChange={(open) => {
          if (!open) {
            closeDialog()
          }
        }}
        title={dialogTitle}
        description={dialogDescription}
        confirmLabel={
          action?.kind === "confirm"
            ? t("auctions.entryFees.confirm")
            : action?.kind === "reject"
              ? t("auctions.entryFees.reject")
              : t("auctions.entryFees.waive")
        }
        pending={isPending}
        danger={action?.kind === "reject"}
        onConfirm={submitAction}
      >
        {action?.kind === "reject" || action?.kind === "waive" ? (
          <div className="flex flex-col gap-y-1">
            <Label size="small" weight="plus">
              {t("auctions.common.note")}
            </Label>
            <Textarea
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder={t("auctions.common.notePlaceholder")}
              rows={3}
              disabled={isPending}
            />
          </div>
        ) : null}
        {actionError ? (
          <Text size="small" className="text-ui-fg-error">
            {actionError}
          </Text>
        ) : null}
      </ConfirmDialog>
    </AuctionPage>
  )
}
