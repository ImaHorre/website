"use client"

import { useState, type FormEvent } from "react"
import { Theme } from "@astryxdesign/core/theme"
import { neutralTheme } from "@astryxdesign/theme-neutral/built"
import { TextInput } from "@astryxdesign/core/TextInput"
import { TextArea } from "@astryxdesign/core/TextArea"
import { Selector } from "@astryxdesign/core/Selector"
import { CheckboxList, CheckboxListItem } from "@astryxdesign/core/CheckboxList"
import { Button } from "@astryxdesign/core/Button"
import { contact, site } from "@/content/site"

/**
 * Contact form built from Astryx controls, themed through the token bridge in
 * globals.css. There is no backend yet, so sending opens the visitor's email
 * app with everything filled in (the old form pretended to send and dropped
 * the message). TODO: post to a form endpoint (Resend, Formspree or a Next
 * route handler) and keep mailto as the fallback.
 */
export function ContactForm({ topic }: { topic: "general" | "consultation" }) {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [company, setCompany] = useState("")
  const [industry, setIndustry] = useState<string | null>(null)
  const [interests, setInterests] = useState<string[]>([])
  const [message, setMessage] = useState("")
  const [tried, setTried] = useState(false)

  const emailOk = /.+@.+\..+/.test(email)
  const valid = name.trim() && emailOk && message.trim()

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setTried(true)
    if (!valid) return
    const subject = `${topic === "consultation" ? "Technical consultation" : "Enquiry"}: ${company || name}`
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      company ? `Company: ${company}` : null,
      industry ? `Industry: ${industry}` : null,
      interests.length ? `Interested in: ${interests.join(", ")}` : null,
      "",
      message,
    ]
      .filter((l): l is string => l !== null)
      .join("\n")
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <Theme theme={neutralTheme}>
      <form className="form-shell" onSubmit={onSubmit} noValidate>
        <div className="form-grid">
          <div className="form-grid form-grid--2">
            <TextInput
              label="Name"
              value={name}
              onChange={setName}
              isRequired
              autoComplete="name"
              htmlName="name"
              status={tried && !name.trim() ? { type: "error", message: "Add your name" } : undefined}
            />
            <TextInput
              label="Work email"
              type="email"
              value={email}
              onChange={setEmail}
              isRequired
              autoComplete="email"
              htmlName="email"
              status={tried && !emailOk ? { type: "error", message: "Add an email we can reply to" } : undefined}
            />
          </div>
          <div className="form-grid form-grid--2">
            <TextInput label="Company" value={company} onChange={setCompany} isOptional autoComplete="organization" htmlName="company" />
            <Selector
              label="Industry"
              options={contact.industries}
              value={industry}
              onChange={setIndustry}
              placeholder="Choose one"
              hasClear
              isOptional
              htmlName="industry"
            />
          </div>
          <CheckboxList label="What are you interested in?" value={interests} onChange={setInterests} isOptional density="compact">
            {contact.interests.map((i) => (
              <CheckboxListItem key={i} value={i} label={i} />
            ))}
          </CheckboxList>
          <TextArea
            label={topic === "consultation" ? "Your formulation and what you want to improve" : "Message"}
            value={message}
            onChange={setMessage}
            isRequired
            rows={6}
            htmlName="message"
            placeholder="What do you make, at what volume, and what goes wrong today?"
            status={tried && !message.trim() ? { type: "error", message: "Tell us a little about what you need" } : undefined}
          />
        </div>
        <div className="form-foot">
          <div>
            <Button label="Send" type="submit" variant="primary" />
          </div>
          <p>
            {contact.noBackendNote}{" "}
            <a className="text-link" href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        </div>
      </form>
    </Theme>
  )
}
