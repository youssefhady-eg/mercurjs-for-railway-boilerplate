import { SingleProductImage } from "@/types/product"
import Image from "next/image"

export const GalleryCarouselItem = ({
  image,
}: {
  image: SingleProductImage
}) => {
  return (
    <Image
      key={image.id}
      src={decodeURIComponent(image.url)}
      alt={image.alt}
      width={700}
      height={700}
      sizes="(min-width: 1024px) 640px, 100vw"
    />
  )
}
