import type { Metadata } from "next"
import { ContactPage } from "@/components/site/ContactPage"

export const metadata: Metadata = { title: "Contact", description: "Talk to the Peak Emulsions team about your formulation." }

export default function Page() {
  return <ContactPage topic="general" />
}
