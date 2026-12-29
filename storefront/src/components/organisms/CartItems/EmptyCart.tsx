import { Button } from "@/components/atoms"
import { Carousel } from "@/components/cells"
import LocalizedClientLink from "@/components/molecules/LocalizedLink/LocalizedLink"
import { listCategories } from "@/lib/data/categories"
import { getStorefrontStrings } from "@/lib/storefront-i18n"
import { CategoryCard } from "../CategoryCard/CategoryCard"

export const EmptyCart = async ({ locale }: { locale?: string }) => {
  const { categories } = await listCategories()
  const strings = getStorefrontStrings(locale).cart

  return (
    <div>
      <div className="py-4 h-full w-full md:w-[426px] md:mx-auto flex flex-col items-center justify-center mb-16">
        <h4 className="heading-md uppercase text-center text-primary">
          {strings.title}
        </h4>
        <p className="text-lg text-center py-2">{strings.emptyBody}</p>
        <LocalizedClientLink href="/categories" className="w-full mt-6">
          <Button className="w-full py-3 md:px-24 uppercase">
            {strings.explore}
          </Button>
        </LocalizedClientLink>
      </div>
      <Carousel
        items={categories?.map((category) => (
          <CategoryCard key={category.id} category={category} locale={locale} />
        ))}
      />
    </div>
  )
}
