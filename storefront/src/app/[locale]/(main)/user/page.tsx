import { LoginForm } from "@/components/molecules"
import { UserNavigation } from "@/components/molecules"
import { retrieveCustomer } from "@/lib/data/customer"
import {
  formatStorefrontString,
  getStorefrontStrings,
} from "@/lib/storefront-i18n"

export default async function UserPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const user = await retrieveCustomer()
  const strings = getStorefrontStrings(locale).cart

  if (!user) return <LoginForm />

  return (
    <main className="container">
      <div className="grid grid-cols-1 md:grid-cols-4 mt-6 gap-5 md:gap-8">
        <UserNavigation />
        <div className="md:col-span-3">
          <h1 className="heading-xl uppercase">
            {formatStorefrontString(strings.welcome, {
              name: user.first_name || "",
            })}
          </h1>
          <p className="label-md">{strings.accountReady}</p>
        </div>
      </div>
    </main>
  )
}
