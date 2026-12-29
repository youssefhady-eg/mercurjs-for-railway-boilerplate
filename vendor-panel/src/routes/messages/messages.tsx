import { Container, Heading, Text } from "@medusajs/ui"
import { useTranslation } from "react-i18next"
import { Inbox } from "@talkjs/react"

export const Messages = () => {
  const { t } = useTranslation();
  return (
    <Container className="divide-y p-0 min-h-[700px]">
      <div className="flex items-center justify-between px-6 py-4">
        <div>
          <Heading>{t("vendorPages.messagesTitle")}</Heading>
        </div>
      </div>

      <div className="px-6 py-4 h-[655px]">
        {__TALK_JS_APP_ID__ ? (
          <Inbox className="h-full" />
        ) : (
          <div className="flex flex-col items-center w-full h-full justify-center">
            <Heading>{t("vendorPages.noTalkjsTitle")}</Heading>
            <Text className="text-ui-fg-subtle mt-4" size="small">
              {t("vendorPages.noTalkjsBody")}
            </Text>
          </div>
        )}
      </div>
    </Container>
  )
}
