"use client"

import { useState, FormEvent } from "react"
import { Container } from "@/components/layout/Container"
import { Section } from "@/components/layout/Section"

interface ContactFormProps {
  title?: string
  description?: string
  formType?: "demo" | "consultation" | "general"
}

export function ContactForm({
  title = "Get in Touch",
  description = "Fill out the form below and we'll get back to you as soon as possible.",
  formType = "general",
}: ContactFormProps) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    phone: "",
    industry: "",
    message: "",
    interests: [] as string[],
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus("idle")

    try {
      // TODO: Implement actual form submission to backend/email service
      // For now, just simulate a submission
      await new Promise((resolve) => setTimeout(resolve, 1500))

      console.log("Form submitted:", formData)
      setSubmitStatus("success")

      // Reset form after successful submission
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        company: "",
        phone: "",
        industry: "",
        message: "",
        interests: [],
      })
    } catch (error) {
      console.error("Form submission error:", error)
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleCheckboxChange = (interest: string) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }))
  }

  return (
    <Section className="bg-brand-neutral-50">
      <Container>
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-brand-neutral-900 mb-4">
              {title}
            </h1>
            <p className="text-lg text-brand-neutral-700">
              {description}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg p-8 md:p-12">
            {/* Name Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label
                  htmlFor="firstName"
                  className="block text-sm font-medium text-brand-neutral-900 mb-2"
                >
                  First Name *
                </label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  required
                  value={formData.firstName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-brand-neutral-300 rounded-lg focus:ring-2 focus:ring-brand-primary-500 focus:border-transparent transition-all"
                  placeholder="John"
                />
              </div>
              <div>
                <label
                  htmlFor="lastName"
                  className="block text-sm font-medium text-brand-neutral-900 mb-2"
                >
                  Last Name *
                </label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  required
                  value={formData.lastName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-brand-neutral-300 rounded-lg focus:ring-2 focus:ring-brand-primary-500 focus:border-transparent transition-all"
                  placeholder="Doe"
                />
              </div>
            </div>

            {/* Email and Phone */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-brand-neutral-900 mb-2"
                >
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-brand-neutral-300 rounded-lg focus:ring-2 focus:ring-brand-primary-500 focus:border-transparent transition-all"
                  placeholder="john@company.com"
                />
              </div>
              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-brand-neutral-900 mb-2"
                >
                  Phone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-brand-neutral-300 rounded-lg focus:ring-2 focus:ring-brand-primary-500 focus:border-transparent transition-all"
                  placeholder="+1 (555) 123-4567"
                />
              </div>
            </div>

            {/* Company and Industry */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label
                  htmlFor="company"
                  className="block text-sm font-medium text-brand-neutral-900 mb-2"
                >
                  Company *
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  required
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-brand-neutral-300 rounded-lg focus:ring-2 focus:ring-brand-primary-500 focus:border-transparent transition-all"
                  placeholder="Company Name"
                />
              </div>
              <div>
                <label
                  htmlFor="industry"
                  className="block text-sm font-medium text-brand-neutral-900 mb-2"
                >
                  Industry *
                </label>
                <select
                  id="industry"
                  name="industry"
                  required
                  value={formData.industry}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-brand-neutral-300 rounded-lg focus:ring-2 focus:ring-brand-primary-500 focus:border-transparent transition-all bg-white"
                >
                  <option value="">Select an industry</option>
                  <option value="pharmaceuticals">Pharmaceuticals</option>
                  <option value="cosmetics">Cosmetics</option>
                  <option value="food">Food & Supplements</option>
                  <option value="chemicals">Chemicals & Materials</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            {/* Areas of Interest */}
            {(formType === "demo" || formType === "consultation") && (
              <div className="mb-6">
                <label className="block text-sm font-medium text-brand-neutral-900 mb-3">
                  Areas of Interest
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {[
                    "Monodisperse emulsions",
                    "Energy efficiency",
                    "Clean label formulations",
                    "Scale-up capabilities",
                    "Custom formulation development",
                    "Technical specifications",
                  ].map((interest) => (
                    <label
                      key={interest}
                      className="flex items-center p-3 border border-brand-neutral-300 rounded-lg hover:bg-brand-neutral-50 cursor-pointer transition-colors"
                    >
                      <input
                        type="checkbox"
                        checked={formData.interests.includes(interest)}
                        onChange={() => handleCheckboxChange(interest)}
                        className="w-4 h-4 text-brand-primary-500 border-brand-neutral-300 rounded focus:ring-brand-primary-500"
                      />
                      <span className="ml-3 text-sm text-brand-neutral-700">
                        {interest}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Message */}
            <div className="mb-6">
              <label
                htmlFor="message"
                className="block text-sm font-medium text-brand-neutral-900 mb-2"
              >
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={formData.message}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-brand-neutral-300 rounded-lg focus:ring-2 focus:ring-brand-primary-500 focus:border-transparent transition-all resize-y"
                placeholder={
                  formType === "demo"
                    ? "Tell us about your emulsion needs and what you'd like to see in a demo..."
                    : formType === "consultation"
                    ? "Describe your technical requirements and challenges..."
                    : "How can we help you?"
                }
              />
            </div>

            {/* Submit Button */}
            <div className="flex flex-col items-center">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full md:w-auto px-8 py-4 bg-brand-primary-500 text-white font-semibold rounded-lg hover:bg-brand-primary-600 hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {isSubmitting ? "Submitting..." : "Submit"}
              </button>

              {/* Status Messages */}
              {submitStatus === "success" && (
                <div className="mt-4 p-4 bg-green-50 text-green-800 rounded-lg text-center">
                  Thank you! We&apos;ve received your message and will get back to you within 24 hours.
                </div>
              )}
              {submitStatus === "error" && (
                <div className="mt-4 p-4 bg-red-50 text-red-800 rounded-lg text-center">
                  Something went wrong. Please try again or email us directly at{" "}
                  <a
                    href="mailto:co@peakemulsions.com"
                    className="underline hover:text-red-900"
                  >
                    co@peakemulsions.com
                  </a>
                </div>
              )}
            </div>
          </form>
        </div>
      </Container>
    </Section>
  )
}
