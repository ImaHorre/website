"use client";

import { useState } from "react"

export function NewsletterSignupV3() {
  const [email, setEmail] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return

    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      setIsSubmitted(true)
    }, 1000)
  }

  if (isSubmitted) {
    return (
      <div className="spec-block">
        <h3>Subscribed</h3>
        <p style={{
          fontSize: '1rem',
          lineHeight: '1.5',
          margin: '1rem 0 0 0',
          color: 'hsl(var(--neutral-600))'
        }}>
          You'll receive technical updates and industry insights in your inbox.
        </p>
      </div>
    )
  }

  return (
    <div className="spec-block">
      <h3>Technical Updates</h3>

      <p style={{
        fontSize: '1rem',
        lineHeight: '1.5',
        margin: '1rem 0 1.5rem 0',
        color: 'hsl(var(--neutral-600))'
      }}>
        Monthly insights on emulsion technology, applications, and industry developments.
      </p>

      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end' }}>
        <div style={{ flex: 1 }}>
          <label
            htmlFor="newsletter-email"
            style={{
              display: 'block',
              fontSize: '0.875rem',
              color: 'hsl(var(--neutral-700))',
              marginBottom: '0.5rem',
              fontWeight: '500'
            }}
          >
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@company.com"
            required
            style={{
              width: '100%',
              padding: '0.75rem',
              fontSize: '1rem',
              border: '1px solid hsl(var(--neutral-300))',
              borderRadius: '0.25rem',
              backgroundColor: 'white',
              color: 'hsl(var(--neutral-800))'
            }}
            disabled={isLoading}
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="btn-simple"
          style={{ marginBottom: 0 }}
        >
          {isLoading ? 'Subscribing...' : 'Subscribe'}
        </button>
      </form>

      <p style={{
        fontSize: '0.875rem',
        color: 'hsl(var(--neutral-500))',
        marginTop: '0.75rem',
        lineHeight: '1.4'
      }}>
        Unsubscribe anytime. No promotional content.
      </p>
    </div>
  )
}