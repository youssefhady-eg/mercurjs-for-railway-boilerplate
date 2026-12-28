import { backendUrl } from "./client/client"

export type AuctionRequestError = Error & {
  code?: string
  status?: number
}

type QueryValue = string | number | boolean | undefined | null

export interface AuctionFetchOptions {
  method?: "GET" | "POST" | "PUT" | "DELETE"
  body?: unknown
  query?: Record<string, QueryValue>
  headers?: Record<string, string>
}

/**
 * Stage-B-style API helper for the auction admin pages.
 *
 * `sdk.client.fetch` wraps failures in Medusa's `FetchError`, which keeps only
 * `message`, `statusText` and `status` and drops the `code` returned by the
 * auction error handler. Reading the JSON body here preserves both `code` and
 * `status` for the UI.
 */
export async function auctionFetch<T>(
  path: string,
  options: AuctionFetchOptions = {}
): Promise<T> {
  const token =
    typeof window !== "undefined"
      ? window.localStorage.getItem("medusa_auth_token") || ""
      : ""

  const params = new URLSearchParams()
  Object.entries(options.query ?? {}).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      params.set(key, String(value))
    }
  })

  const base = backendUrl.replace(/\/$/, "")
  const normalizedPath = path.startsWith("/") ? path : `/${path}`
  const query = params.toString()
  const url = `${base}${normalizedPath}${query ? `?${query}` : ""}`

  const response = await fetch(url, {
    method: options.method ?? "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      ...(options.headers ?? {}),
    },
    body:
      options.body !== undefined ? JSON.stringify(options.body) : undefined,
  })

  const text = await response.text()
  let payload: any = null
  if (text) {
    try {
      payload = JSON.parse(text)
    } catch {
      payload = null
    }
  }

  if (!response.ok) {
    const error = new Error(
      (typeof payload?.message === "string" && payload.message) ||
        response.statusText ||
        "Request failed"
    ) as AuctionRequestError
    error.code =
      typeof payload?.code === "string" ? payload.code : undefined
    error.status = response.status
    throw error
  }

  return payload as T
}

export function getAuctionErrorDetails(error: unknown): {
  message: string
  code?: string
  status?: number
} {
  const err = error as AuctionRequestError | undefined
  return {
    message:
      (typeof err?.message === "string" && err.message) || "Request failed",
    code: typeof err?.code === "string" ? err.code : undefined,
    status: typeof err?.status === "number" ? err.status : undefined,
  }
}
