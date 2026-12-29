import { StarRating } from "@/components/atoms"
import { SellerAvatar } from "@/components/cells/SellerAvatar/SellerAvatar"
import { SellerProps } from "@/types/seller"
import { SellerReview } from "../SellerReview/SellerReview"
import {
  formatStorefrontString,
  getStorefrontStrings,
} from "@/lib/storefront-i18n"

export const SellerInfo = ({
  seller,
  header = false,
  locale,
}: {
  seller: SellerProps
  header?: boolean
  locale?: string
}) => {
  const strings = getStorefrontStrings(locale)
  const { photo, name, reviews } = seller

  const validReviews = reviews?.filter((rev) => rev !== null) ?? []
  const reviewCount = validReviews.length

  const rating =
    reviewCount > 0
      ? validReviews.reduce((sum, r) => sum + (r?.rating || 0), 0) / reviewCount
      : 0

  const reviewsLabel = formatStorefrontString(
    reviewCount === 1 ? strings.product.reviewsOne : strings.product.reviewsMany,
    { count: reviewCount }
  )

  return (
    <div className="flex gap-4 w-full items-center">
      <div className="relative h-12 w-12 overflow-hidden rounded-sm flex-shrink-0">
        <SellerAvatar photo={photo} size={56} alt={name} />
      </div>
      <div className="w-[90%]">
        <h3 className="heading-sm text-primary text-start">{name}</h3>
        {reviewCount > 0 && (
          <>
            <div className="flex items-center gap-2 border-b pb-4 mt-1">
              <StarRating starSize={16} rate={rating} />
              <span className="text-md text-secondary">
                {reviewsLabel}
              </span>
            </div>
            {!header && (
              <div className="mt-4">
                {validReviews.slice(-3).map((review) => (
                  <SellerReview key={review.id} review={review} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
