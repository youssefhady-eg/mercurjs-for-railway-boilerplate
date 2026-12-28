import {
  QueryKey,
  UseQueryOptions,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query"

import { auctionFetch } from "../../lib/auction-fetch"
import type {
  DisputeQueueResponse,
  EntryFeePayment,
  EntryFeeQueueResponse,
  LedgerResponse,
  PlatformSettingsResponse,
  StoreAuctionsResponse,
  TierPurchaseListResponse,
  TierPurchase,
  VendorBillingProfile,
  VendorBillingListResponse,
  Dispute,
} from "../../types/auction"

const AUCTION_KEY = "auction-admin" as const

export const auctionQueryKeys = {
  all: [AUCTION_KEY] as const,
  scope: (scope: string, query?: unknown) =>
    [AUCTION_KEY, scope, query] as const,
  detail: (scope: string, id: string) => [AUCTION_KEY, scope, id] as const,
}

type QueryOptions<T> = Omit<
  UseQueryOptions<T, Error, T, QueryKey>,
  "queryFn" | "queryKey"
>

function useAuctionList<T>(
  scope: string,
  path: string,
  query: Record<string, string | number | undefined> | undefined,
  options?: QueryOptions<T>
) {
  return useQuery<T, Error, T, QueryKey>({
    queryKey: auctionQueryKeys.scope(scope, query),
    queryFn: () => auctionFetch<T>(path, { query }),
    ...options,
  })
}

function useAuctionMutation<TData, TVariables>(
  mutationFn: (variables: TVariables) => Promise<TData>
) {
  const queryClient = useQueryClient()
  return useMutation<TData, Error, TVariables>({
    mutationFn,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: [AUCTION_KEY] })
    },
  })
}

// ---------------------------------------------------------------------------
// Entry fees
// ---------------------------------------------------------------------------

export function useEntryFeePayments(query?: {
  status?: string
  limit?: number
  offset?: number
}) {
  return useAuctionList<EntryFeeQueueResponse>(
    "entry-fee-payments",
    "/admin/entry-fee-payments",
    query
  )
}

export function useConfirmEntryFee() {
  return useAuctionMutation<{ entry_fee_payment: EntryFeePayment }, string>(
    (id) =>
      auctionFetch(`/admin/entry-fee-payments/${id}/confirm`, {
        method: "POST",
      })
  )
}

export function useRejectEntryFee() {
  return useAuctionMutation<
    { entry_fee_payment: EntryFeePayment },
    { id: string; reason?: string }
  >(({ id, reason }) =>
    auctionFetch(`/admin/entry-fee-payments/${id}/reject`, {
      method: "POST",
      body: reason ? { reason } : {},
    })
  )
}

export function useWaiveEntryFee() {
  return useAuctionMutation<
    { entry_fee_payment: EntryFeePayment },
    { id: string; reason?: string }
  >(({ id, reason }) =>
    auctionFetch(`/admin/entry-fee-payments/${id}/waive`, {
      method: "POST",
      body: reason ? { reason } : {},
    })
  )
}

// ---------------------------------------------------------------------------
// Tier purchases
// ---------------------------------------------------------------------------

export function useTierPurchases(query?: {
  status?: string
  limit?: number
  offset?: number
}) {
  return useAuctionList<TierPurchaseListResponse>(
    "tier-purchases",
    "/admin/tier-purchases",
    query
  )
}

export function useConfirmTierPurchasePayment() {
  return useAuctionMutation<{ tier_purchase: TierPurchase }, string>((id) =>
    auctionFetch(`/admin/tier-purchases/${id}/confirm-payment`, {
      method: "POST",
    })
  )
}

export function useRevokeTierPurchase() {
  return useAuctionMutation<{ tier_purchase: TierPurchase }, string>((id) =>
    auctionFetch(`/admin/tier-purchases/${id}/revoke`, {
      method: "POST",
    })
  )
}

export interface AssignTierPurchasePayload {
  seller_id: string
  product_id: string
  tier: number
  duration_kind: string
  transfer_reference?: string
}

export function useAssignTierPurchase() {
  return useAuctionMutation<
    { tier_purchase: TierPurchase; ledger_entry?: unknown },
    AssignTierPurchasePayload
  >((payload) =>
    auctionFetch("/admin/tier-purchases/assign", {
      method: "POST",
      body: payload,
    })
  )
}

// ---------------------------------------------------------------------------
// Disputes
// ---------------------------------------------------------------------------

export function useDisputes(query?: {
  status?: string
  limit?: number
  offset?: number
}) {
  return useAuctionList<DisputeQueueResponse>(
    "disputes",
    "/admin/disputes",
    query
  )
}

export function useDecideDispute() {
  return useAuctionMutation<
    {
      dispute: Dispute
      refunded_entry_fee_payment: EntryFeePayment | null
      refund_amount: number
      vat_amount: number
    },
    { id: string; decision: "upheld" | "rejected"; note?: string }
  >(({ id, decision, note }) =>
    auctionFetch(`/admin/disputes/${id}/decide`, {
      method: "POST",
      body: { decision, note },
    })
  )
}

// ---------------------------------------------------------------------------
// Ledger
// ---------------------------------------------------------------------------

export function useLedger(query?: {
  type?: string
  status?: string
  from?: string
  to?: string
  limit?: number
  offset?: number
}) {
  return useAuctionList<LedgerResponse>(
    "ledger",
    "/admin/ledger",
    query
  )
}

// ---------------------------------------------------------------------------
// Platform settings & vendor billing
// ---------------------------------------------------------------------------

export function useAuctionSettings(options?: QueryOptions<PlatformSettingsResponse>) {
  return useAuctionList<PlatformSettingsResponse>(
    "settings",
    "/admin/auction-settings",
    undefined,
    options
  )
}

export function useUpdateAuctionSettings() {
  return useAuctionMutation<
    PlatformSettingsResponse,
    Record<string, number | boolean>
  >((settings) =>
    auctionFetch("/admin/auction-settings", {
      method: "PUT",
      body: { settings },
    })
  )
}

export function useVendorBillingList(query?: {
  limit?: number
  offset?: number
}) {
  return useAuctionList<VendorBillingListResponse>(
    "vendor-billing",
    "/admin/vendor-billing",
    query
  )
}

export function useUpdateVendorBilling() {
  return useAuctionMutation<
    { billing_profile: VendorBillingProfile },
    { seller_id: string; base_listing_free: boolean }
  >(({ seller_id, base_listing_free }) =>
    auctionFetch(`/admin/vendors/${seller_id}/billing`, {
      method: "PUT",
      body: { base_listing_free },
    })
  )
}

// ---------------------------------------------------------------------------
// Auctions list (best-effort against the public store endpoint)
// ---------------------------------------------------------------------------

async function fetchStore<T>(
  path: string,
  query?: Record<string, string | number | undefined>
): Promise<T> {
  try {
    return await auctionFetch<T>(path, { query })
  } catch (error: any) {
    // The store routes require x-publishable-api-key; Medusa throws 500 when
    // it is missing, so treat that the same as an auth/validation rejection.
    if ([400, 401, 403, 500].includes(error?.status)) {
      const keys = await auctionFetch<{
        api_keys?: { token?: string }[]
      }>("/admin/api-keys", {
        query: { type: "publishable", limit: 1 },
      })
      const token = keys?.api_keys?.[0]?.token
      if (token) {
        return await auctionFetch<T>(path, {
          query,
          headers: { "x-publishable-api-key": token },
        })
      }
    }
    throw error
  }
}

export function useStoreAuctions(query?: { limit?: number; offset?: number }) {
  return useQuery<StoreAuctionsResponse, Error>({
    queryKey: auctionQueryKeys.detail("store-auctions", JSON.stringify(query)),
    queryFn: () => fetchStore<StoreAuctionsResponse>("/store/auctions", query),
  })
}

export function useAdminAuctions(query?: {
  status?: string
  limit?: number
  offset?: number
}) {
  return useAuctionList<StoreAuctionsResponse>(
    "admin-auctions",
    "/admin/auctions",
    query
  )
}

export function useAuctionProductLabel(auctionId?: string | null) {
  return useQuery({
    queryKey: auctionQueryKeys.detail("auction-product", auctionId ?? ""),
    queryFn: async () => {
      const detail = await fetchStore<{
        auction?: { id: string; product_id?: string | null }
      }>(`/store/auctions/${auctionId}`)
      const productId = detail?.auction?.product_id ?? null
      let productTitle: string | null = null
      if (productId) {
        try {
          const product = await auctionFetch<{
            product?: { title?: string | null }
          }>(`/admin/products/${productId}`)
          productTitle = product?.product?.title ?? null
        } catch {
          productTitle = null
        }
      }
      return { auctionId, productId, productTitle }
    },
    enabled: !!auctionId,
    retry: false,
    staleTime: 5 * 60 * 1000,
  })
}

export function useCancelAuction() {
  return useAuctionMutation<
    {
      auction: { id: string; status: string }
      refunded_count: number
      refunded_total: number
    },
    string
  >((id) =>
    auctionFetch(`/admin/auctions/${id}/cancel`, {
      method: "POST",
    })
  )
}

// ---------------------------------------------------------------------------
// Lightweight label lookups (best-effort; UI falls back to raw ids)
// ---------------------------------------------------------------------------

export function useCustomerLabel(customerId?: string | null) {
  return useQuery({
    queryKey: auctionQueryKeys.detail("customer", customerId ?? ""),
    queryFn: () =>
      auctionFetch<{
        customer?: {
          first_name?: string | null
          last_name?: string | null
          email?: string | null
        }
      }>(`/admin/customers/${customerId}`),
    enabled: !!customerId,
    retry: false,
    staleTime: 5 * 60 * 1000,
  })
}

export function useProductLabel(productId?: string | null) {
  return useQuery({
    queryKey: auctionQueryKeys.detail("product", productId ?? ""),
    queryFn: () =>
      auctionFetch<{ product?: { title?: string | null } }>(
        `/admin/products/${productId}`
      ),
    enabled: !!productId,
    retry: false,
    staleTime: 5 * 60 * 1000,
  })
}
