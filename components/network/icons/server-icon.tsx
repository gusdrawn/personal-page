export function ServerIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="4" y="2" width="16" height="6" rx="1" />
      <rect x="4" y="9" width="16" height="6" rx="1" />
      <rect x="4" y="16" width="16" height="6" rx="1" />
      <circle cx="7" cy="5" r="1" fill="currentColor" />
      <circle cx="7" cy="12" r="1" fill="currentColor" />
      <circle cx="7" cy="19" r="1" fill="currentColor" />
      <line x1="11" y1="5" x2="17" y2="5" />
      <line x1="11" y1="12" x2="17" y2="12" />
      <line x1="11" y1="19" x2="17" y2="19" />
    </svg>
  )
}
