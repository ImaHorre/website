import { ContactForm } from "@/components/sections/ContactForm"

export default function ConsultationPage() {
  return (
    <div className="min-h-screen pt-20">
      <ContactForm
        title="Schedule a Technical Consultation"
        description="Let's discuss how Peak Emulsions can help optimize your formulation processes. Our team will reach out to schedule a personalized consultation."
        formType="consultation"
      />
    </div>
  )
}
