import { useMemo, useState } from "react"

import { Alert, Button, Input, Table, Text } from "@medusajs/ui"
import { useTranslation } from "react-i18next"

import { useLedger } from "@hooks/api/auctions"
import {
  AuctionErrorAlert,
  AuctionPage,
  AuctionPagination,
  AuctionStatusBadge,
  AuctionTableSkeleton,
  EmptyTableRow,
  FilterField,
  NativeSelect,
  Toolbar,
  formatDateTime,
  formatMoney,
} from "@routes/auctions/shared"
import { LEDGER_STATUSES, LEDGER_TYPES } from "@custom-types/auction"

const PAGE_SIZE = 50

function toIsoStart(date: string): string | undefined {
  if (!date) {
    return undefined
  }
  return `${date}T00:00:00.000Z`
}

function toIsoEnd(date: string): string | undefined {
  if (!date) {
    return undefined
  }
  return `${date}T23:59:59.999Z`
}

export const Ledger = () => {
  const { t } = useTranslation()
  const [type, setType] = useState("")
  const [status, setStatus] = useState("")
  const [fromDate, setFromDate] = useState("")
  const [toDate, setToDate] = useState("")
  const [offset, setOffset] = useState(0)

  const query = useMemo(
    () => ({
      type: type || undefined,
      status: status || undefined,
      from: toIsoStart(fromDate),
      to: toIsoEnd(toDate),
      limit: PAGE_SIZE,
      offset,
    }),
    [type, status, fromDate, toDate, offset]
  )

  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useLedger(query)

  const rows = data?.ledger_entries ?? []
  const totals = useMemo(
    () =>
      rows.reduce(
        (acc, entry) => ({
          amount: acc.amount + Number(entry.amount || 0),
          vat: acc.vat + Number(entry.vat_amount || 0),
        }),
        { amount: 0, vat: 0 }
      ),
    [rows]
  )

  const resetFilters = () => {
    setType("")
    setStatus("")
    setFromDate("")
    setToDate("")
    setOffset(0)
  }

  const hasFilters = !!(type || status || fromDate || toDate)

  return (
    <AuctionPage
      title={t("auctions.ledger.title")}
      description={t("auctions.ledger.description")}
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
      <div className="px-6 py-4">
        <Alert variant="info">
          <Text size="small">{t("auctions.ledger.readOnlyNotice")}</Text>
        </Alert>
      </div>

      <Toolbar>
        <FilterField label={t("auctions.ledger.type")}>
          <NativeSelect
            value={type}
            onChange={(value) => {
              setType(value)
              setOffset(0)
            }}
          >
            <option value="">{t("auctions.common.all")}</option>
            {LEDGER_TYPES.map((value) => (
              <option key={value} value={value}>
                {t(`auctions.ledger.types.${value}`)}
              </option>
            ))}
          </NativeSelect>
        </FilterField>
        <FilterField label={t("auctions.common.status")}>
          <NativeSelect
            value={status}
            onChange={(value) => {
              setStatus(value)
              setOffset(0)
            }}
          >
            <option value="">{t("auctions.common.all")}</option>
            {LEDGER_STATUSES.map((value) => (
              <option key={value} value={value}>
                {t(`auctions.ledger.statuses.${value}`)}
              </option>
            ))}
          </NativeSelect>
        </FilterField>
        <FilterField label={t("auctions.ledger.fromDate")}>
          <Input
            type="date"
            size="small"
            value={fromDate}
            onChange={(event) => {
              setFromDate(event.target.value)
              setOffset(0)
            }}
          />
        </FilterField>
        <FilterField label={t("auctions.ledger.toDate")}>
          <Input
            type="date"
            size="small"
            value={toDate}
            onChange={(event) => {
              setToDate(event.target.value)
              setOffset(0)
            }}
          />
        </FilterField>
        <Button
          size="small"
          variant="secondary"
          onClick={resetFilters}
          disabled={!hasFilters}
        >
          {t("auctions.ledger.clearFilters")}
        </Button>
      </Toolbar>

      {isError ? (
        <AuctionErrorAlert error={error} onRetry={() => refetch()} />
      ) : isLoading ? (
        <AuctionTableSkeleton cols={8} />
      ) : (
        <div className="overflow-x-auto">
          <Table>
            <Table.Header>
              <Table.Row>
                <Table.HeaderCell>
                  {t("auctions.common.created")}
                </Table.HeaderCell>
                <Table.HeaderCell>{t("auctions.ledger.type")}</Table.HeaderCell>
                <Table.HeaderCell>{t("auctions.common.status")}</Table.HeaderCell>
                <Table.HeaderCell>{t("auctions.ledger.actor")}</Table.HeaderCell>
                <Table.HeaderCell>{t("auctions.ledger.amount")}</Table.HeaderCell>
                <Table.HeaderCell>{t("auctions.common.vat")}</Table.HeaderCell>
                <Table.HeaderCell>
                  {t("auctions.ledger.source")}
                </Table.HeaderCell>
                <Table.HeaderCell>
                  {t("auctions.ledger.referenceNote")}
                </Table.HeaderCell>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {rows.length === 0 ? (
                <EmptyTableRow
                  colSpan={8}
                  message={t("auctions.ledger.empty")}
                />
              ) : (
                rows.map((entry) => (
                  <Table.Row key={entry.id}>
                    <Table.Cell>
                      <Text size="small">
                        {formatDateTime(entry.created_at)}
                      </Text>
                    </Table.Cell>
                    <Table.Cell>
                      <Text size="small">{entry.type}</Text>
                    </Table.Cell>
                    <Table.Cell>
                      <AuctionStatusBadge status={entry.status} />
                    </Table.Cell>
                    <Table.Cell>
                      <div className="flex flex-col">
                        <Text size="small">{entry.actor_type}</Text>
                        <Text size="xsmall" className="text-ui-fg-subtle">
                          {entry.actor_id}
                        </Text>
                      </div>
                    </Table.Cell>
                    <Table.Cell>
                      <Text size="small" weight="plus">
                        {formatMoney(entry.amount)}
                      </Text>
                    </Table.Cell>
                    <Table.Cell>
                      <Text size="small">
                        {formatMoney(entry.vat_amount)}
                      </Text>
                    </Table.Cell>
                    <Table.Cell>
                      <div className="flex flex-col">
                        <Text size="small">{entry.source_type}</Text>
                        <Text size="xsmall" className="text-ui-fg-subtle">
                          {entry.source_id}
                        </Text>
                      </div>
                    </Table.Cell>
                    <Table.Cell>
                      <div className="flex max-w-[240px] flex-col">
                        <Text size="small" className="break-all">
                          {entry.transfer_reference || "—"}
                        </Text>
                        {entry.note ? (
                          <Text
                            size="xsmall"
                            className="text-ui-fg-subtle break-words"
                          >
                            {entry.note}
                          </Text>
                        ) : null}
                      </div>
                    </Table.Cell>
                  </Table.Row>
                ))
              )}
              {rows.length > 0 ? (
                <Table.Row>
                  <Table.Cell {...({ colSpan: 4 } as any)}>
                    <Text size="small" weight="plus">
                      {t("auctions.ledger.pageTotals")}
                    </Text>
                  </Table.Cell>
                  <Table.Cell>
                    <Text size="small" weight="plus">
                      {formatMoney(totals.amount)}
                    </Text>
                  </Table.Cell>
                  <Table.Cell>
                    <Text size="small" weight="plus">
                      {formatMoney(totals.vat)}
                    </Text>
                  </Table.Cell>
                  <Table.Cell {...({ colSpan: 2 } as any)}>
                    <Text size="xsmall" className="text-ui-fg-subtle">
                      {t("auctions.ledger.totalsHint", {
                        count: rows.length,
                      })}
                    </Text>
                  </Table.Cell>
                </Table.Row>
              ) : null}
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
    </AuctionPage>
  )
}
