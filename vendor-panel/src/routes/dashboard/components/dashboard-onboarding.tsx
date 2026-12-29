import { Container, Heading, Text } from "@medusajs/ui"
import { OnboardingRow } from "./onboarding-row"
import { useUpdateOnboarding } from "../../../hooks/api"
import { useEffect } from "react"
import { useTranslation } from "react-i18next"

type DashboardProps = {
  products: boolean
  locations_shipping: boolean
  store_information: boolean
  stripe_connect: boolean
}

export const DashboardOnboarding = ({
  products,
  locations_shipping,
  store_information,
  // stripe_connect,
}: DashboardProps) => {
  const { mutateAsync } = useUpdateOnboarding()
  const { t } = useTranslation()

  useEffect(() => {
    mutateAsync()
  }, [])

  return (
    <Container className="divide-y p-0">
      <div className="flex items-center justify-between px-6 py-4">
        <div>
          <Heading>{t("vendorPages.dashboardOnboarding.title")}</Heading>
          <Text className="text-ui-fg-subtle" size="small">
            {t("vendorPages.dashboardOnboarding.subtitle")}
          </Text>
        </div>
      </div>
      <div className="px-6 py-4">
        <OnboardingRow
          label={t("vendorPages.dashboardOnboarding.storeInfo")}
          state={store_information}
          link="/settings/store"
          buttonLabel={t("vendorPages.dashboardOnboarding.manage")}
        />
        {/* <OnboardingRow
          label='Setup Stripe Connect account'
          state={stripe_connect}
          link='/stripe-connect'
          buttonLabel='Setup'
        /> */}
        <OnboardingRow
          label={t("vendorPages.dashboardOnboarding.locations")}
          state={locations_shipping}
          link="/settings/locations"
          buttonLabel={t("vendorPages.dashboardOnboarding.setup")}
        />
        <OnboardingRow
          label={t("vendorPages.dashboardOnboarding.addProducts")}
          state={products}
          link="/products/create"
          buttonLabel={t("vendorPages.dashboardOnboarding.add")}
        />
      </div>
    </Container>
  )
}
