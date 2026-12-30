import { Session } from "@talkjs/react"
import { retrieveCustomer } from "@/lib/data/customer"

export default async function UserLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const APP_ID = process.env.NEXT_PUBLIC_TALKJS_APP_ID
  const user = await retrieveCustomer()
  const content = <div className="-mt-6">{children}</div>

  if (!APP_ID || !user) {
    return content
  }

  return (
    <Session appId={APP_ID} userId={user.id}>
      {content}
    </Session>
  )
}
