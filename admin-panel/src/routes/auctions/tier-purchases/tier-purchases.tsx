import { useMemo, useState } from "react"

import {
  Button,
  Drawer,
  Label,
  Table,
  Text,
  Textarea,
  toast,
} from "@medusajs/ui"
import { useTranslation } from "react-i18next"

import { useProducts } from "@hooks/api/products"
import { useSellers } from "@hooks/api/sellers"
import {
  useAssignTierPurchase,
  useConfirmTierPurchasePayment,
  useRevokeTierPurchase,
  useTierPurchases,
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
import {
  DURATION_KINDS,
  TIER_PURCHASE_STATUSES,
  type TierPurchase,
} from "@custom-types/auction"

const PAGE_SIZE = 50

type ActionState = {
  kind: "confirm" | "revoke"
  purchase: TierPurchase
} | null

export const TierPurchases = () => {
  const { t } = useTranslation()
  const [status, setStatus] = useState("")
  const [offset, setOffset] = useState(0)
  const [action, setAction] = useState<ActionState>(null)
  const [actionError, setActionError] = useState<string | null>(null)

  const [assignOpen, setAssignOpen] = useState(false)
  const [sellerId, setSellerId] = useState("")
  const [productId, setProductId] = useState("")
  const [tier, setTier] = useState("1")
  const [durationKind, setDurationKind] = useState("per_auction")
  const [transferReference, setTransferReference] = useState("")
  const [assignError, setAssignError] = useState<string | null>(null)

  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useTierPurchases({
    status: status || undefined,
    limit: PAGE_SIZE,
    offset,
  })

  const sellersQuery = useSellers({ limit: 100 })
  const productsQuery = useProducts({ limit: 100 })
  const sellersData = (sellersQuery as any).sellers as
    | { id: string; name?: string | null; email?: string | null }[]
    | undefined
  const productsData = (productsQuery as any).products as
    | { id: string; title?: string | null }[]
    | undefined

  const sellerMap = useMemo(() => {
    const map = new Map<string, string>()
    for (const seller of sellersData ?? []) {
      map.set(seller.id, seller.name || seller.email || seller.id)
    }
    return map
  }, [sellersData])

  const productMap = useMemo(() => {
    const map = new Map<string, string>()
    for (const product of productsData ?? []) {
      map.set(product.id, product.title || product.id)
    }
    return map
  }, [productsData])

  const confirmPayment = useConfirmTierPurchasePayment()
  const revokePurchase = useRevokeTierPurchase()
  const assignPurchase = useAssignTierPurchase()

  const slots = data?.slots_by_tier ?? {}

  const openAction = (
    kind: NonNullable<ActionState>["kind"],
    purchase: TierPurchase
  ) => {
    setAction({ kind, purchase })
    setActionError(null)
  }

  const closeAction = () => {
    if (confirmPayment.isPending || revokePurchase.isPending) {
      return
    }
    setAction(null)
    setActionError(null)
  }

  const submitAction = async () => {
    if (!action) {
      return
    }
    setActionError(null)
    try {
      if (action.kind === "confirm") {
        await confirmPayment.mutateAsync(action.purchase.id)
        toast.success(t("auctions.tierPurchases.confirmSuccess"))
      } else {
        await revokePurchase.mutateAsync(action.purchase.id)
        toast.success(t("auctions.tierPurchases.revokeSuccess"))
      }
      setAction(null)
    } catch (submitError) {
      setActionError(getAuctionErrorMessage(t, submitError))
    }
  }

  const submitAssign = async () => {
    setAssignError(null)
    if (!sellerId || !productId) {
      setAssignError(t("auctions.tierPurchases.assignRequired"))
      return
    }
    try {
      await assignPurchase.mutateAsync({
        seller_id: sellerId,
        product_id: productId,
        tier: Number(tier),
        duration_kind: durationKind,
        transfer_reference: transferReference.trim() || undefined,
      })
      toast.success(t("auctions.tierPurchases.assignSuccess"))
      setAssignOpen(false)
      setSellerId("")
      setProductId("")
      setTier("1")
      setDurationKind("per_auction")
      setTransferReference("")
    } catch (submitError) {
      setAssignError(getAuctionErrorMessage(t, submitError))
    }
  }

  const rows = data?.tier_purchases ?? []
  const actionPending = confirmPayment.isPending || revokePurchase.isPending

  return (
    <AuctionPage
      title={t("auctions.tierPurchases.title")}
      description={t("auctions.tierPurchases.description")}
      actions={
        <>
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
          <Button
            size="small"
            onClick={() => {
              setAssignError(null)
              setAssignOpen(true)
            }}
          >
            {t("auctions.tierPurchases.assign")}
          </Button>
        </>
      }
    >
      <div className="grid gap-3 px-6 py-4 sm:grid-cols-3">
        {[1, 2, 3].map((tierNumber) => {
          const info = slots[String(tierNumber)]
          return (
            <div
              key={tierNumber}
              className="border-ui-border-base rounded-md border px-4 py-3"
            >
              <Text size="small" weight="plus">
                {t("auctions.tierPurchases.tierLabel", {
                  tier: tierNumber,
                })}
              </Text>
              {info ? (
                <div className="mt-1 flex flex-col gap-y-1">
                  <Text size="small" className="text-ui-fg-subtle">
                    {t("auctions.tierPurchases.occupancy", {
                      occupancy: info.slot_occupancy,
                      cap: info.slot_cap,
                    })}
                  </Text>
                  <Text size="xsmall" className="text-ui-fg-subtle">
                    {t("auctions.tierPurchases.queuedCount", {
                      count: info.queue_length,
                    })}
                  </Text>
                </div>
              ) : (
                <Text size="xsmall" className="text-ui-fg-muted mt-1">
                  {t("auctions.common.notProvided")}
                </Text>
              )}
            </div>
          )
        })}
      </div>

      <Toolbar>
        <FilterField label={t("auctions.tierPurchases.statusFilter")}>
          <NativeSelect
            value={status}
            onChange={(value) => {
              setStatus(value)
              setOffset(0)
            }}
          >
            <option value="">{t("auctions.common.all")}</option>
            {TIER_PURCHASE_STATUSES.map((value) => (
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
        <AuctionTableSkeleton cols={7} />
      ) : (
        <div className="overflow-x-auto">
          <Table>
            <Table.Header>
              <Table.Row>
                <Table.HeaderCell>
                  {t("auctions.tierPurchases.seller")}
                </Table.HeaderCell>
                <Table.HeaderCell>
                  {t("auctions.tierPurchases.productAuction")}
                </Table.HeaderCell>
                <Table.HeaderCell>
                  {t("auctions.tierPurchases.tierDuration")}
                </Table.HeaderCell>
                <Table.HeaderCell>
                  {t("auctions.tierPurchases.price")}
                </Table.HeaderCell>
                <Table.HeaderCell>
                  {t("auctions.tierPurchases.slots")}
                </Table.HeaderCell>
                <Table.HeaderCell>{t("auctions.common.status")}</Table.HeaderCell>
                <Table.HeaderCell>
                  {t("auctions.common.created")}
                </Table.HeaderCell>
                <Table.HeaderCell>{t("auctions.common.actions")}</Table.HeaderCell>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {rows.length === 0 ? (
                <EmptyTableRow
                  colSpan={8}
                  message={t("auctions.tierPurchases.empty")}
                />
              ) : (
                rows.map((purchase) => {
                  const canConfirm = purchase.status === "requested"
                  const canRevoke = [
                    "requested",
                    "paid_confirmed",
                    "active",
                    "queued",
                  ].includes(purchase.status)
                  return (
                    <Table.Row key={purchase.id}>
                      <Table.Cell>
                        <Text size="small" weight="plus">
                          {sellerMap.get(purchase.seller_id) ||
                            purchase.seller_id}
                        </Text>
                        {sellerMap.has(purchase.seller_id) ? (
                          <Text size="xsmall" className="text-ui-fg-muted">
                            {purchase.seller_id}
                          </Text>
                        ) : null}
                      </Table.Cell>
                      <Table.Cell>
                        <div className="flex flex-col">
                          <Text size="small">
                            {purchase.product_id
                              ? productMap.get(purchase.product_id) ||
                                purchase.product_id
                              : t("auctions.common.notProvided")}
                          </Text>
                          {purchase.auction_id ? (
                            <Text size="xsmall" className="text-ui-fg-subtle">
                              {t("auctions.tierPurchases.auctionId", {
                                id: purchase.auction_id,
                              })}
                            </Text>
                          ) : null}
                        </div>
                      </Table.Cell>
                      <Table.Cell>
                        <div className="flex flex-col">
                          <Text size="small" weight="plus">
                            {t("auctions.tierPurchases.tierLabel", {
                              tier: purchase.tier,
                            })}
                          </Text>
                          <Text size="xsmall" className="text-ui-fg-subtle">
                            {t(
                              `auctions.tierPurchases.durations.${purchase.duration_kind}`
                            )}
                          </Text>
                        </div>
                      </Table.Cell>
                      <Table.Cell>
                        <Text size="small">{formatMoney(purchase.price)}</Text>
                      </Table.Cell>
                      <Table.Cell>
                        <div className="flex flex-col">
                          {purchase.slot_occupancy !== undefined &&
                          purchase.slot_cap !== undefined ? (
                            <Text size="xsmall" className="text-ui-fg-subtle">
                              {t("auctions.tierPurchases.occupancy", {
                                occupancy: purchase.slot_occupancy,
                                cap: purchase.slot_cap,
                              })}
                            </Text>
                          ) : (
                            <Text size="xsmall" className="text-ui-fg-muted">
                              —
                            </Text>
                          )}
                          {purchase.queue_length !== undefined ? (
                            <Text size="xsmall" className="text-ui-fg-muted">
                              {t("auctions.tierPurchases.queuedCount", {
                                count: purchase.queue_length,
                              })}
                            </Text>
                          ) : null}
                          {purchase.queue_position !== null &&
                          purchase.queue_position !== undefined ? (
                            <Text size="xsmall" className="text-ui-fg-subtle">
                              {t("auctions.tierPurchases.queuePosition", {
                                position: purchase.queue_position,
                              })}
                            </Text>
                          ) : null}
                        </div>
                      </Table.Cell>
                      <Table.Cell>
                        <div className="flex flex-col items-start gap-1">
                          <AuctionStatusBadge status={purchase.status} />
                          {purchase.assigned_by ? (
                            <Text size="xsmall" className="text-ui-fg-subtle">
                              {t("auctions.tierPurchases.assignedBy", {
                                by: purchase.assigned_by,
                              })}
                            </Text>
                          ) : null}
                        </div>
                      </Table.Cell>
                      <Table.Cell>
                        <Text size="small">
                          {formatDateTime(purchase.created_at)}
                        </Text>
                      </Table.Cell>
                      <Table.Cell>
                        {canConfirm || canRevoke ? (
                          <div className="flex flex-wrap gap-2">
                            {canConfirm ? (
                              <Button
                                size="small"
                                onClick={() =>
                                  openAction("confirm", purchase)
                                }
                              >
                                {t("auctions.tierPurchases.confirmPayment")}
                              </Button>
                            ) : null}
                            {canRevoke ? (
                              <Button
                                size="small"
                                variant="danger"
                                onClick={() =>
                                  openAction("revoke", purchase)
                                }
                              >
                                {t("auctions.tierPurchases.revoke")}
                              </Button>
                            ) : null}
                          </div>
                        ) : (
                          <Text size="small" className="text-ui-fg-subtle">
                            —
                          </Text>
                        )}
                      </Table.Cell>
                    </Table.Row>
                  )
                })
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
        open={!!action}
        onOpenChange={(open) => {
          if (!open) {
            closeAction()
          }
        }}
        title={
          action?.kind === "confirm"
            ? t("auctions.tierPurchases.confirmTitle")
            : t("auctions.tierPurchases.revokeTitle")
        }
        description={
          action?.kind === "confirm"
            ? t("auctions.tierPurchases.confirmDescription", {
                tier: action.purchase.tier,
                seller: sellerMap.get(action.purchase.seller_id) ||
                  action.purchase.seller_id,
              })
            : t("auctions.tierPurchases.revokeDescription", {
                tier: action?.purchase.tier,
                seller:
                  (action &&
                    (sellerMap.get(action.purchase.seller_id) ||
                      action.purchase.seller_id)) ||
                  "",
              })
        }
        confirmLabel={
          action?.kind === "confirm"
            ? t("auctions.tierPurchases.confirmPayment")
            : t("auctions.tierPurchases.revoke")
        }
        pending={actionPending}
        danger={action?.kind === "revoke"}
        onConfirm={submitAction}
      >
        {actionError ? (
          <Text size="small" className="text-ui-fg-error">
            {actionError}
          </Text>
        ) : null}
      </ConfirmDialog>

      <Drawer open={assignOpen} onOpenChange={setAssignOpen}>
        <Drawer.Content>
          <Drawer.Header>
            <Drawer.Title>{t("auctions.tierPurchases.assignTitle")}</Drawer.Title>
            <Drawer.Description>
              {t("auctions.tierPurchases.assignDescription")}
            </Drawer.Description>
          </Drawer.Header>
          <Drawer.Body className="flex flex-col gap-y-4">
            <div className="flex flex-col gap-y-1">
              <Label size="small" weight="plus">
                {t("auctions.tierPurchases.vendor")}
              </Label>
              <NativeSelect
                value={sellerId}
                onChange={setSellerId}
                disabled={assignPurchase.isPending}
              >
                <option value="">
                  {t("auctions.tierPurchases.selectVendor")}
                </option>
                {(sellersData ?? []).map((seller) => (
                  <option key={seller.id} value={seller.id}>
                    {seller.name || seller.email || seller.id}
                  </option>
                ))}
              </NativeSelect>
            </div>
            <div className="flex flex-col gap-y-1">
              <Label size="small" weight="plus">
                {t("auctions.tierPurchases.product")}
              </Label>
              <NativeSelect
                value={productId}
                onChange={setProductId}
                disabled={assignPurchase.isPending}
              >
                <option value="">
                  {t("auctions.tierPurchases.selectProduct")}
                </option>
                {(productsData ?? []).map((product) => (
                  <option key={product.id} value={product.id}>
                    {product.title || product.id}
                  </option>
                ))}
              </NativeSelect>
            </div>
            <div className="flex flex-col gap-y-1">
              <Label size="small" weight="plus">
                {t("auctions.tierPurchases.tier")}
              </Label>
              <NativeSelect
                value={tier}
                onChange={setTier}
                disabled={assignPurchase.isPending}
              >
                {[1, 2, 3].map((value) => (
                  <option key={value} value={String(value)}>
                    {t("auctions.tierPurchases.tierLabel", { tier: value })}
                  </option>
                ))}
              </NativeSelect>
            </div>
            <div className="flex flex-col gap-y-1">
              <Label size="small" weight="plus">
                {t("auctions.tierPurchases.duration")}
              </Label>
              <NativeSelect
                value={durationKind}
                onChange={setDurationKind}
                disabled={assignPurchase.isPending}
              >
                {DURATION_KINDS.map((value) => (
                  <option key={value} value={value}>
                    {t(`auctions.tierPurchases.durations.${value}`)}
                  </option>
                ))}
              </NativeSelect>
            </div>
            <div className="flex flex-col gap-y-1">
              <Label size="small" weight="plus">
                {t("auctions.common.note")}
              </Label>
              <Textarea
                value={transferReference}
                onChange={(event) =>
                  setTransferReference(event.target.value)
                }
                placeholder={t(
                  "auctions.tierPurchases.transferReferencePlaceholder"
                )}
                rows={2}
                disabled={assignPurchase.isPending}
              />
            </div>
            {assignError ? (
              <Text size="small" className="text-ui-fg-error">
                {assignError}
              </Text>
            ) : null}
          </Drawer.Body>
          <Drawer.Footer>
            <Drawer.Close asChild>
              <Button variant="secondary" disabled={assignPurchase.isPending}>
                {t("auctions.common.cancel")}
              </Button>
            </Drawer.Close>
            <Button
              disabled={assignPurchase.isPending}
              onClick={() => {
                void submitAssign()
              }}
            >
              {assignPurchase.isPending
                ? t("auctions.common.processing")
                : t("auctions.tierPurchases.assign")}
            </Button>
          </Drawer.Footer>
        </Drawer.Content>
      </Drawer>
    </AuctionPage>
  )
}
