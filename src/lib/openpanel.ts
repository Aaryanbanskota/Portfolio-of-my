import { OpenPanel } from "@openpanel/web"

const clientId = process.env.NEXT_PUBLIC_OPENPANEL_CLIENT_ID

export const op = new OpenPanel({
  clientId: clientId ?? "",
  trackScreenViews: Boolean(clientId),
  disabled: process.env.NODE_ENV !== "production" || !clientId,
})
