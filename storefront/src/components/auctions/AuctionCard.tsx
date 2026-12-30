"use client"

import Image from "next/image"
import LocalizedClientLink from "@/components/molecules/LocalizedLink/LocalizedLink"
import { Badge } from "@/components/atoms"
import { getAuctionStrings, formatAuctionString, formatBidCount } from "@/lib/auction-strings"
import { formatEgp } from "@/lib/auction-format"
import type { AuctionCardView } from "@/types/auction"
import { AuctionCountdown } from "./AuctionCountdown"

export const AuctionCard = ({
  auction,
  locale,
}: {
  auction: AuctionCardView
  locale?: string
}) => {
  const strings = getAuctionStrings(locale)
  const product = auction.product
  const title = product?.title || strings.card.productFallback
  const isArabic = locale?.toLowerCase().startsWith("ar")
  const isEnglishTitleInRtl = Boolean(
    isArabic && !/[\u0600-\u06FF]/.test(title)
  )
  const sellerName =
    product?.seller?.name || strings.card.sellerFallback
  const thumbnail = product?.thumbnail || null
  const isScheduled = auction.status === "scheduled"
  const isFeatured =
    (auction.tier_badge !== null && auction.tier_badge !== undefined) ||
    (auction.tier !== null && auction.tier !== undefined)
  const priceLabel =
    auction.bid_count > 0
      ? strings.card.currentBid
      : strings.card.startingPrice

  return (
    <LocalizedClientLink
      href={`/auctions/${auction.id}`}
      className="relative group border rounded-sm flex flex-col justify-between p-1 w-full bg-primary"
      aria-label={title}
      title={title}
    >
      <div className="relative w-full bg-secondary aspect-square rounded-xs overflow-hidden">
        {thumbnail ? (
          <Image
            src={decodeURIComponent(thumbnail)}
            alt={title}
            width={400}
            height={400}
            sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
            loading="lazy"
            className="object-cover object-center w-full h-full rounded-xs"
          />
        ) : (
          <Image
            src="/images/placeholder.svg"
            alt={`${title} placeholder`}
            width={400}
            height={400}
            sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
            loading="lazy"
            className="object-cover object-center w-full h-full rounded-xs"
          />
        )}
        <div className="absolute top-2 start-2 flex flex-col gap-1 items-start">
          {isFeatured && (
            <Badge className="uppercase">{strings.card.featured}</Badge>
          )}
          {isScheduled && (
            <Badge className="uppercase bg-secondary text-primary">
              {strings.card.scheduledBadge}
            </Badge>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-2 p-3">
        <h3
          className={
            isEnglishTitleInRtl
              ? "heading-sm truncate [text-align:right]"
              : "heading-sm truncate"
          }
          dir={isEnglishTitleInRtl ? "ltr" : undefined}
          title={title}
        >
          {title}
        </h3>
        <div className="flex items-end justify-between gap-2">
          <div>
            <p className="label-sm text-secondary">{priceLabel}</p>
            <p className="label-lg text-primary">
              {formatEgp(auction.current_price, locale)}
            </p>
          </div>
          <p className="label-sm text-secondary">
            {formatBidCount(auction.bid_count, strings, "card")}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="chip-wrapper !cursor-default">
            {formatAuctionString(strings.card.entryFee, {
              amount: formatEgp(auction.entry_fee, locale),
            })}
          </span>
        </div>
        <div className="label-sm text-secondary border-t pt-2">
          <p>
            {strings.card.seller}: {sellerName}
          </p>
          <p className="font-medium text-primary">
            <AuctionCountdown
              status={auction.status}
              startsAt={auction.starts_at}
              endsAt={auction.ends_at}
              locale={locale}
              variant="card"
            />
          </p>
        </div>
      </div>
    </LocalizedClientLink>
  )
}
