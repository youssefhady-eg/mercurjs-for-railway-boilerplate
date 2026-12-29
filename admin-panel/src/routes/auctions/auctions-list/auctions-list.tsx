import { useMemo, useState } from "react"

import { Alert, Button, Table, Text, toast } from "@medusajs/ui"
import { useTranslation } from "react-i18next"

import {
  useAdminAuctions,
  useCancelAuction,
  useProductLabel,
} from "@hooks/api/auctions"
import {
  AuctionErrorAlert,
  AuctionPage,
  AuctionPagination,
  AuctionStatusBadge,
  AuctionTableSkeleton,
  ConfirmDialog,
  EmptyTableRow,
  FilterField,
  NativeSelect,
  Toolbar,
  formatDateTime,
  formatMoney,
  getAuctionErrorMessage,
} from "@routes/auctions/shared"
import { AUCTION_STATUSES, type AdminAuctionSummary } from "@custom-types/auction"

const PAGE_SIZE = 50

const ProductCell = ({
  productId,
  productTitle,
}: {
  productId: string
  productTitle?: string | null
}) => {
  const { data } = useProductLabel(productTitle ? null : productId)
  const title = productTitle || data?.product?.title
  return (
    <div className="flex flex-col">
      <Text size="small" weight="plus">
        {title || productId}
      </Text>
      {title ? (
        <Text size="xsmall" className="text-ui-fg-muted break-all">
          {productId}
        </Text>
      ) : null}
    </div>
  )
}

export const AuctionsList = () => {
  const { t } = useTranslation()
  const [status, setStatus] = useState("")
  const [offset, setOffset] = useState(0)
  const [cancelTarget, setCancelTarget] = useState<AdminAuctionSummary | null>(
    null
  )
  const [cancelError, setCancelError] = useState<string | null>(null)

  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useAdminAuctions({
    status: status || undefined,
    limit: PAGE_SIZE,
    offset,
  })

  const cancelAuction = useCancelAuction()

  const rows = useMemo(() => data?.auctions ?? [], [data?.auctions])

  const confirmCancel = async () => {
    if (!cancelTarget) {
      return
    }
    setCancelError(null)
    try {
      const result = await cancelAuction.mutateAsync(cancelTarget.id)
      toast.success(
        t("auctions.list.cancelSuccess", {
          count: result.refunded_count ?? 0,
        })
      )
      setCancelTarget(null)
    } catch (cancelFailure) {
      setCancelError(getAuctionErrorMessage(t, cancelFailure))
    }
  }

  return (
    <AuctionPage
      title={t("auctions.list.title")}
      description={t("auctions.list.description")}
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
      <Toolbar>
        <FilterField label={t("auctions.list.statusFilter")}>
          <NativeSelect
            value={status}
            onChange={(value) => {
              setStatus(value)
              setOffset(0)
            }}
            ariaLabel={t("auctions.list.statusFilter")}
          >
            <option value="">{t("auctions.common.all")}</option>
            {AUCTION_STATUSES.map((value) => (
              <option key={value} value={value}>
                {t(`auctions.statuses.${value}`)}
              </option>
            ))}
          </NativeSelect>
        </FilterField>
      </Toolbar>

      {isError ? (
        <AuctionErrorAlert error={error} onRetry={() => refetch()} />
      ) : isLoading ? (
        <AuctionTableSkeleton cols={8} />
      ) : (
        <div className="overflow-x-auto">
          <Table className="table-fixed">
            <Table.Header>
              <Table.Row>
                <Table.HeaderCell className="w-[16%]">
                  {t("auctions.list.auction")}
                </Table.HeaderCell>
                <Table.HeaderCell className="w-[22%]">
                  {t("auctions.list.product")}
                </Table.HeaderCell>
                <Table.HeaderCell className="w-[15%]">
                  {t("auctions.list.seller")}
                </Table.HeaderCell>
                <Table.HeaderCell className="w-[8%]">
                  {t("auctions.common.status")}
                </Table.HeaderCell>
                <Table.HeaderCell className="w-[9%]">
                  {t("auctions.list.currentPrice")}
                </Table.HeaderCell>
                <Table.HeaderCell className="w-[7%]">
                  {t("auctions.list.winner")}
                </Table.HeaderCell>
                <Table.HeaderCell className="w-[11%]">
                  {t("auctions.list.deadline")}
                </Table.HeaderCell>
                <Table.HeaderCell className="w-[12%]">
                  {t("auctions.common.actions")}
                </Table.HeaderCell>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {rows.length === 0 ? (
                <EmptyTableRow
                  colSpan={8}
                  message={t("auctions.list.empty")}
                />
              ) : (
                rows.map((auction) => (
                  <Table.Row key={auction.id}>
                    <Table.Cell>
                      <Text size="small" className="font-mono break-all">
                        {auction.id}
                      </Text>
                    </Table.Cell>
                    <Table.Cell>
                      <ProductCell
                        productId={auction.product_id}
                        productTitle={auction.product_title}
                      />
                    </Table.Cell>
                    <Table.Cell>
                      <Text size="small" className="break-all">
                        {auction.seller_name || auction.seller_id}
                      </Text>
                    </Table.Cell>
                    <Table.Cell>
                      <AuctionStatusBadge status={auction.status} />
                    </Table.Cell>
                    <Table.Cell>
                      <div className="flex flex-col">
                        <Text size="small" weight="plus">
                          {formatMoney(
                            auction.current_price ?? auction.starting_price
                          )}
                        </Text>
                        <Text size="xsmall" className="text-ui-fg-subtle">
                          {t("auctions.list.bidCount", {
                            count: auction.bid_count ?? 0,
                          })}
                        </Text>
                      </div>
                    </Table.Cell>
                    <Table.Cell>
                      <Text size="small" className="break-all">
                        {auction.winner_customer_id || "—"}
                      </Text>
                    </Table.Cell>
                    <Table.Cell>
                      <div className="flex flex-col">
                        <Text size="small">
                          {formatDateTime(auction.ends_at)}
                        </Text>
                        {auction.winner_deadline_at ? (
                          <Text size="xsmall" className="text-ui-fg-subtle">
                            {t("auctions.list.winnerDeadline", {
                              date: formatDateTime(auction.winner_deadline_at),
                            })}
                          </Text>
                        ) : null}
                      </div>
                    </Table.Cell>
                    <Table.Cell>
                      {auction.status === "cancelled" ? (
                        <Text size="small" className="text-ui-fg-subtle">
                          —
                        </Text>
                      ) : (
                        <Button
                          size="small"
                          variant="danger"
                          onClick={() => {
                            setCancelError(null)
                            setCancelTarget(auction)
                          }}
                        >
                          {t("auctions.list.cancel")}
                        </Button>
                      )}
                    </Table.Cell>
                  </Table.Row>
                ))
              )}
            </Table.Body>
          </Table>
          <AuctionPagination
            count={data?.count ?? 0}
            limit={PAGE_SIZE}
            offset={offset}
            onOffsetChange={setOffset}
          />
        </div>
      )}

      <ConfirmDialog
        open={!!cancelTarget}
        onOpenChange={(open) => {
          if (!cancelAuction.isPending) {
            if (!open) {
              setCancelTarget(null)
              setCancelError(null)
            }
          }
        }}
        title={t("auctions.list.cancelTitle")}
        description={t("auctions.list.cancelDescription", {
          id: cancelTarget?.id ?? "",
        })}
        confirmLabel={t("auctions.list.cancel")}
        pending={cancelAuction.isPending}
        danger
        onConfirm={confirmCancel}
      >
        {cancelError ? (
          <Text size="small" className="text-ui-fg-error">
            {cancelError}
          </Text>
        ) : null}
      </ConfirmDialog>
    </AuctionPage>
  )
}
