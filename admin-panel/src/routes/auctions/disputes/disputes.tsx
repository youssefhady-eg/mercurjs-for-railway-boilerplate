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

import { useDecideDispute, useDisputes } from "@hooks/api/auctions"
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
  getAuctionErrorMessage,
} from "@routes/auctions/shared"
import type { Dispute } from "@custom-types/auction"

const PAGE_SIZE = 50

const DISPUTE_STATUS_FILTERS = [
  "open",
  "upheld",
  "rejected",
  "resolved",
] as const

export const Disputes = () => {
  const { t } = useTranslation()
  const [status, setStatus] = useState("")
  const [offset, setOffset] = useState(0)
  const [selected, setSelected] = useState<Dispute | null>(null)
  const [decision, setDecision] = useState<"upheld" | "rejected">("upheld")
  const [note, setNote] = useState("")
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [decisionError, setDecisionError] = useState<string | null>(null)

  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useDisputes({
    status: status || undefined,
    limit: PAGE_SIZE,
    offset,
  })

  const decideDispute = useDecideDispute()

  const rows = useMemo(() => data?.disputes ?? [], [data?.disputes])

  const openDetail = (dispute: Dispute) => {
    setSelected(dispute)
    setDecision("upheld")
    setNote("")
    setDecisionError(null)
    setConfirmOpen(false)
  }

  const closeDetail = () => {
    if (decideDispute.isPending) {
      return
    }
    setSelected(null)
    setDecisionError(null)
    setConfirmOpen(false)
  }

  const submitDecision = async () => {
    if (!selected) {
      return
    }
    setDecisionError(null)
    try {
      const result = await decideDispute.mutateAsync({
        id: selected.id,
        decision,
        note: note.trim() || undefined,
      })
      toast.success(t("auctions.disputes.decideSuccess"))
      setSelected(result.dispute)
      setConfirmOpen(false)
    } catch (submitError) {
      setDecisionError(getAuctionErrorMessage(t, submitError))
    }
  }

  return (
    <AuctionPage
      title={t("auctions.disputes.title")}
      description={t("auctions.disputes.description")}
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
        <FilterField label={t("auctions.disputes.statusFilter")}>
          <NativeSelect
            value={status}
            onChange={(value) => {
              setStatus(value)
              setOffset(0)
            }}
          >
            <option value="">{t("auctions.common.all")}</option>
            {DISPUTE_STATUS_FILTERS.map((value) => (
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
        <AuctionTableSkeleton cols={6} />
      ) : (
        <div className="overflow-x-auto">
          <Table>
            <Table.Header>
              <Table.Row>
                <Table.HeaderCell>{t("auctions.disputes.id")}</Table.HeaderCell>
                <Table.HeaderCell>
                  {t("auctions.disputes.auction")}
                </Table.HeaderCell>
                <Table.HeaderCell>
                  {t("auctions.disputes.openedBy")}
                </Table.HeaderCell>
                <Table.HeaderCell>
                  {t("auctions.disputes.reason")}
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
                  colSpan={7}
                  message={t("auctions.disputes.empty")}
                />
              ) : (
                rows.map((dispute) => (
                  <Table.Row key={dispute.id}>
                    <Table.Cell>
                      <Text size="small" className="font-mono">
                        {dispute.id}
                      </Text>
                    </Table.Cell>
                    <Table.Cell>
                      <Text size="small">{dispute.auction_id}</Text>
                    </Table.Cell>
                    <Table.Cell>
                      <Text size="small">{dispute.opened_by}</Text>
                    </Table.Cell>
                    <Table.Cell>
                      <Text size="small" className="line-clamp-2 max-w-[260px]">
                        {dispute.reason}
                      </Text>
                    </Table.Cell>
                    <Table.Cell>
                      <AuctionStatusBadge status={dispute.status} />
                    </Table.Cell>
                    <Table.Cell>
                      <Text size="small">
                        {formatDateTime(dispute.created_at)}
                      </Text>
                    </Table.Cell>
                    <Table.Cell>
                      <Button
                        size="small"
                        variant="secondary"
                        onClick={() => openDetail(dispute)}
                      >
                        {dispute.status === "open"
                          ? t("auctions.disputes.viewAndDecide")
                          : t("auctions.disputes.view")}
                      </Button>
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

      <Drawer
        open={!!selected}
        onOpenChange={(open) => {
          if (!open) {
            closeDetail()
          }
        }}
      >
        <Drawer.Content>
          {selected ? (
            <>
              <Drawer.Header>
                <Drawer.Title>{t("auctions.disputes.detailTitle")}</Drawer.Title>
                <Drawer.Description>
                  {t("auctions.disputes.detailDescription", {
                    id: selected.id,
                  })}
                </Drawer.Description>
              </Drawer.Header>
              <Drawer.Body className="flex flex-col gap-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Text size="xsmall" className="text-ui-fg-subtle">
                      {t("auctions.disputes.auction")}
                    </Text>
                    <Text size="small">{selected.auction_id}</Text>
                  </div>
                  <div>
                    <Text size="xsmall" className="text-ui-fg-subtle">
                      {t("auctions.common.status")}
                    </Text>
                    <AuctionStatusBadge status={selected.status} />
                  </div>
                  <div>
                    <Text size="xsmall" className="text-ui-fg-subtle">
                      {t("auctions.disputes.openedBy")}
                    </Text>
                    <Text size="small">{selected.opened_by}</Text>
                  </div>
                  <div>
                    <Text size="xsmall" className="text-ui-fg-subtle">
                      {t("auctions.common.created")}
                    </Text>
                    <Text size="small">
                      {formatDateTime(selected.created_at)}
                    </Text>
                  </div>
                </div>

                <div className="flex flex-col gap-y-1">
                  <Text size="xsmall" className="text-ui-fg-subtle">
                    {t("auctions.disputes.reason")}
                  </Text>
                  <Text size="small">{selected.reason}</Text>
                </div>

                <div className="flex flex-col gap-y-1">
                  <Text size="small" weight="plus">
                    {t("auctions.disputes.evidenceText")}
                  </Text>
                  <Text size="small">
                    {selected.evidence?.text ||
                      t("auctions.common.notProvided")}
                  </Text>
                </div>

                <div className="flex flex-col gap-y-1">
                  <Text size="small" weight="plus">
                    {t("auctions.disputes.evidenceFiles")}
                  </Text>
                  {selected.evidence?.file_refs &&
                  selected.evidence.file_refs.length > 0 ? (
                    <ul className="flex flex-col gap-y-1">
                      {selected.evidence.file_refs.map((ref, index) => (
                        <li
                          key={`${ref}-${index}`}
                          className="txt-compact-small break-all font-mono"
                        >
                          {ref}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <Text size="small" className="text-ui-fg-subtle">
                      {t("auctions.common.notProvided")}
                    </Text>
                  )}
                </div>

                {selected.decided_by || selected.decision_note ? (
                  <div className="flex flex-col gap-y-2">
                    <Text size="small" weight="plus">
                      {t("auctions.disputes.decision")}
                    </Text>
                    <Text size="small">
                      {t("auctions.disputes.decidedBy", {
                        by: selected.decided_by || "—",
                      })}
                    </Text>
                    {selected.decision_note ? (
                      <Text size="small">{selected.decision_note}</Text>
                    ) : null}
                    {selected.refund_due_at ? (
                      <Text size="small" className="text-ui-fg-subtle">
                        {t("auctions.disputes.refundDueAt", {
                          date: formatDateTime(selected.refund_due_at),
                        })}
                      </Text>
                    ) : null}
                  </div>
                ) : null}

                {selected.status === "open" ? (
                  <div className="border-ui-border-base flex flex-col gap-y-3 rounded-md border p-4">
                    <Text size="small" weight="plus">
                      {t("auctions.disputes.decideHeading")}
                    </Text>
                    <div className="flex flex-col gap-y-1">
                      <Label size="small" weight="plus">
                        {t("auctions.disputes.decisionLabel")}
                      </Label>
                      <NativeSelect
                        value={decision}
                        onChange={(value) =>
                          setDecision(value as "upheld" | "rejected")
                        }
                        disabled={decideDispute.isPending}
                      >
                        <option value="upheld">
                          {t("auctions.disputes.uphold")}
                        </option>
                        <option value="rejected">
                          {t("auctions.disputes.reject")}
                        </option>
                      </NativeSelect>
                    </div>
                    <div className="flex flex-col gap-y-1">
                      <Label size="small" weight="plus">
                        {t("auctions.common.note")}
                      </Label>
                      <Textarea
                        value={note}
                        onChange={(event) => setNote(event.target.value)}
                        placeholder={t("auctions.common.notePlaceholder")}
                        rows={3}
                        disabled={decideDispute.isPending}
                      />
                    </div>
                    <div>
                      <Button
                        size="small"
                        onClick={() => {
                          setDecisionError(null)
                          setConfirmOpen(true)
                        }}
                        disabled={decideDispute.isPending}
                      >
                        {t("auctions.disputes.decide")}
                      </Button>
                    </div>
                  </div>
                ) : null}
              </Drawer.Body>
              <Drawer.Footer>
                <Drawer.Close asChild>
                  <Button variant="secondary" disabled={decideDispute.isPending}>
                    {t("auctions.common.close")}
                  </Button>
                </Drawer.Close>
              </Drawer.Footer>
            </>
          ) : null}
        </Drawer.Content>
      </Drawer>

      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={(open) => {
          if (!decideDispute.isPending) {
            setConfirmOpen(open)
            if (!open) {
              setDecisionError(null)
            }
          }
        }}
        title={t("auctions.disputes.confirmTitle")}
        description={
          decision === "upheld"
            ? t("auctions.disputes.confirmUpheldDescription")
            : t("auctions.disputes.confirmRejectedDescription")
        }
        confirmLabel={
          decision === "upheld"
            ? t("auctions.disputes.uphold")
            : t("auctions.disputes.reject")
        }
        pending={decideDispute.isPending}
        danger={decision === "rejected"}
        onConfirm={submitDecision}
      >
        {decisionError ? (
          <Text size="small" className="text-ui-fg-error">
            {decisionError}
          </Text>
        ) : null}
      </ConfirmDialog>
    </AuctionPage>
  )
}
