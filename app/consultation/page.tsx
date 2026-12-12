import type { Metadata } from "next"
import { ContactPage } from "@/components/site/ContactPage"

export const metadata: Metadata = { title: "Technical consultation", description: "Book a technical call with the Peak Emulsions engineers." }

export default function Page() {
  return <ContactPage topic="consultation" />
}
