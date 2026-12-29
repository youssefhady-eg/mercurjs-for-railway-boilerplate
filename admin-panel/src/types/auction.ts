export type EntryFeeStatus =
  | "pending_confirmation"
  | "confirmed"
  | "refunded"
  | "waived"

export interface EntryFeePayment {
  id: string
  auction_id: string
  customer_id: string
  amount: number
  vat_amount: number
  status: EntryFeeStatus | string
  transfer_reference: string | null
  confirmed_by: string | null
  confirmed_at: string | null
  refund_reason: string | null
  created_at: string
  updated_at?: string
  product_id?: string | null
  product_title?: string | null
}

export interface EntryFeeQueueResponse {
  entry_fee_payments: EntryFeePayment[]
  count: number
  limit: number
  offset: number
}

export type TierPurchaseStatus =
  | "requested"
  | "paid_confirmed"
  | "active"
  | "queued"
  | "expired"
  | "revoked"
  | "refunded"

export type TierDurationKind = "per_auction" | "24h" | "72h" | "7d"

export interface TierPurchase {
  id: string
  seller_id: string
  product_id: string | null
  auction_id: string | null
  tier: number
  duration_kind: TierDurationKind | string
  price: number
  status: TierPurchaseStatus | string
  starts_at: string | null
  ends_at: string | null
  queue_position: number | null
  assigned_by: string | null
  transfer_reference: string | null
  confirmed_by: string | null
  created_at: string
  updated_at?: string
  slot_occupancy?: number
  slot_cap?: number
  queue_length?: number
}

export interface TierSlotInfo {
  tier: number
  slot_occupancy: number
  slot_cap: number
  queue_length: number
}

export interface TierPurchaseListResponse {
  tier_purchases: TierPurchase[]
  count: number
  limit: number
  offset: number
  slots_by_tier?: Record<string, TierSlotInfo>
}

export interface LedgerEntry {
  id: string
  type: string
  amount: number
  vat_amount: number
  status: string
  actor_type: string
  actor_id: string
  source_type: string
  source_id: string
  transfer_reference: string | null
  note: string | null
  created_at: string
  updated_at?: string
}

export interface LedgerResponse {
  ledger_entries: LedgerEntry[]
  count: number
  limit: number
  offset: number
}

export interface DisputeEvidence {
  text?: string | null
  file_refs?: string[] | null
}

export interface Dispute {
  id: string
  auction_id: string
  opened_by: string
  reason: string
  evidence: DisputeEvidence | null
  status: string
  decided_by: string | null
  decision_note: string | null
  refund_due_at: string | null
  resolved_at: string | null
  created_at: string
  updated_at?: string
}

export interface DisputeQueueResponse {
  disputes: Dispute[]
  count: number
  limit: number
  offset: number
}

export interface PlatformSettingsResponse {
  settings: Record<string, number | boolean>
}

export interface VendorBillingProfile {
  id: string
  seller_id: string
  base_listing_free: boolean
  created_at?: string
  updated_at?: string
}

export interface AdminAuctionSummary {
  id: string
  product_id: string
  product_title?: string | null
  seller_id: string
  seller_name?: string | null
  status: string
  starting_price: number
  current_price?: number
  bid_count?: number
  entry_fee: number
  starts_at: string
  ends_at: string
  buy_now_price: number | null
  winner_customer_id?: string | null
  winner_deadline_at?: string | null
  shipped_at?: string | null
  tier?: number | null
}

export interface VendorBillingListEntry {
  seller_id: string
  name: string | null
  email: string | null
  billing_profile: VendorBillingProfile | null
}

export interface VendorBillingListResponse {
  vendors: VendorBillingListEntry[]
  count: number
  limit: number
  offset: number
}

export interface StoreAuctionsResponse {
  auctions: AdminAuctionSummary[]
  count: number
  limit: number
  offset: number
}

export const ENTRY_FEE_STATUSES = [
  "pending_confirmation",
  "confirmed",
  "waived",
  "refunded",
] as const

export const TIER_PURCHASE_STATUSES = [
  "requested",
  "paid_confirmed",
  "active",
  "queued",
  "expired",
  "revoked",
  "refunded",
] as const

export const DURATION_KINDS: TierDurationKind[] = [
  "per_auction",
  "24h",
  "72h",
  "7d",
]

export const LEDGER_TYPES = [
  "entry_fee",
  "tier_fee",
  "listing_fee",
  "refund",
] as const

export const LEDGER_STATUSES = [
  "pending",
  "confirmed",
  "refunded",
  "waived",
] as const

export const AUCTION_STATUSES = [
  "draft",
  "scheduled",
  "live",
  "ended",
  "winner_pending",
  "winner_confirmed",
  "shipped",
  "completed",
  "no_sale",
  "reserve_not_met",
  "cancelled",
] as const
