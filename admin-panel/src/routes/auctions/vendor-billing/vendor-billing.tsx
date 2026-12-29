import { useMemo, useState } from "react"

import { Alert, Button, Switch, Table, Text, toast } from "@medusajs/ui"
import { useTranslation } from "react-i18next"

import {
  useUpdateVendorBilling,
  useVendorBillingList,
} from "@hooks/api/auctions"
import {
  AuctionErrorAlert,
  AuctionPage,
  AuctionTableSkeleton,
  EmptyTableRow,
  formatDateTime,
  getAuctionErrorMessage,
} from "@routes/auctions/shared"

export const VendorBilling = () => {
  const { t } = useTranslation()
  const [overrides, setOverrides] = useState<Record<string, boolean>>({})
  const [updatedAt, setUpdatedAt] = useState<Record<string, string>>({})
  const [pendingSeller, setPendingSeller] = useState<string | null>(null)
  const [actionError, setActionError] = useState<string | null>(null)

  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useVendorBillingList({ limit: 100 })

  const updateBilling = useUpdateVendorBilling()

  const rows = useMemo(() => data?.vendors ?? [], [data?.vendors])

  const effectiveValue = (sellerId: string, profileValue: boolean) =>
    overrides[sellerId] ?? profileValue

  const toggle = async (sellerId: string, nextValue: boolean) => {
    setActionError(null)
    setPendingSeller(sellerId)
    try {
      const result = await updateBilling.mutateAsync({
        seller_id: sellerId,
        base_listing_free: nextValue,
      })
      const savedValue = Boolean(result?.billing_profile?.base_listing_free)
      setOverrides((previous) => ({ ...previous, [sellerId]: savedValue }))
      setUpdatedAt((previous) => ({
        ...previous,
        [sellerId]:
          result?.billing_profile?.updated_at ||
          result?.billing_profile?.created_at ||
          new Date().toISOString(),
      }))
      toast.success(t("auctions.vendorBilling.updateSuccess"))
      void refetch()
    } catch (toggleError) {
      setActionError(getAuctionErrorMessage(t, toggleError))
    } finally {
      setPendingSeller(null)
    }
  }

  return (
    <AuctionPage
      title={t("auctions.vendorBilling.title")}
      description={t("auctions.vendorBilling.description")}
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
      {actionError ? (
        <div className="px-6 py-2">
          <Alert variant="error">
            <Text size="small">{actionError}</Text>
          </Alert>
        </div>
      ) : null}

      {isError ? (
        <AuctionErrorAlert error={error} onRetry={() => refetch()} />
      ) : isLoading ? (
        <AuctionTableSkeleton cols={4} />
      ) : (
        <div className="overflow-x-auto">
          <Table>
            <Table.Header>
              <Table.Row>
                <Table.HeaderCell>
                  {t("auctions.vendorBilling.vendor")}
                </Table.HeaderCell>
                <Table.HeaderCell>
                  {t("auctions.vendorBilling.contact")}
                </Table.HeaderCell>
                <Table.HeaderCell>
                  {t("auctions.vendorBilling.baseListingFree")}
                </Table.HeaderCell>
                <Table.HeaderCell>
                  {t("auctions.vendorBilling.lastUpdated")}
                </Table.HeaderCell>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {rows.length === 0 ? (
                <EmptyTableRow
                  colSpan={4}
                  message={t("auctions.vendorBilling.empty")}
                />
              ) : (
                rows.map((vendor) => {
                  const sellerId = vendor.seller_id
                  const profileValue = Boolean(
                    vendor.billing_profile?.base_listing_free
                  )
                  const checked = effectiveValue(sellerId, profileValue)
                  const isPending = pendingSeller === sellerId
                  const lastUpdated =
                    updatedAt[sellerId] ||
                    vendor.billing_profile?.updated_at ||
                    vendor.billing_profile?.created_at
                  return (
                    <Table.Row key={sellerId}>
                      <Table.Cell>
                        <div className="flex flex-col">
                          <Text size="small" weight="plus">
                            {vendor.name || sellerId}
                          </Text>
                          <Text size="xsmall" className="text-ui-fg-muted">
                            {sellerId}
                          </Text>
                        </div>
                      </Table.Cell>
                      <Table.Cell>
                        <Text size="small">{vendor.email || "—"}</Text>
                      </Table.Cell>
                      <Table.Cell>
                        <div className="flex items-center gap-2">
                          <Switch
                            size="small"
                            checked={checked}
                            disabled={isPending || updateBilling.isPending}
                            onCheckedChange={(next) => {
                              void toggle(sellerId, next)
                            }}
                            aria-label={t(
                              "auctions.vendorBilling.toggleAria",
                              { vendor: vendor.name || sellerId }
                            )}
                          />
                          <Text size="small" className="text-ui-fg-subtle">
                            {checked
                              ? t("auctions.common.enabled")
                              : t("auctions.common.disabled")}
                          </Text>
                        </div>
                      </Table.Cell>
                      <Table.Cell>
                        <Text size="small" className="text-ui-fg-subtle">
                          {lastUpdated ? formatDateTime(lastUpdated) : "—"}
                        </Text>
                      </Table.Cell>
                    </Table.Row>
                  )
                })
              )}
            </Table.Body>
          </Table>
          {typeof data?.count === "number" && data.count > rows.length ? (
            <div className="px-6 py-3">
              <Text size="xsmall" className="text-ui-fg-subtle">
                {t("auctions.vendorBilling.showingPartial", {
                  shown: rows.length,
                  total: data.count,
                })}
              </Text>
            </div>
          ) : null}
        </div>
      )}
    </AuctionPage>
  )
}
