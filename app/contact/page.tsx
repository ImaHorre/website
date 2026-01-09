import { ContactForm } from "@/components/sections/ContactForm"

export default function ContactPage() {
  return (
    <div className="min-h-screen pt-20">
      <ContactForm
        title="Contact Us"
        description="Get in touch with our team to learn more about Peak Emulsions technology and how we can help optimize your formulation processes."
        formType="general"
      />
    </div>
  )
}
