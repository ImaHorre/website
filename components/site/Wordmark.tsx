// TODO: swap the drawn mark for the real logo file once /public/images/PEAK-logo.svg is in the repo.
export function Wordmark({ className = "wordmark" }: { className?: string }) {
  return (
    <span className={className}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M2 12h7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="13.5" cy="12" r="3.25" fill="var(--color-accent)" />
        <circle cx="20.5" cy="12" r="2.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      Peak Emulsions
    </span>
  )
}
