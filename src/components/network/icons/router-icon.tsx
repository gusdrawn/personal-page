export function RouterIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="8" width="20" height="10" rx="2" />
      <circle cx="6" cy="13" r="1.5" fill="currentColor" />
      <circle cx="10" cy="13" r="1.5" fill="currentColor" />
      <line x1="14" y1="11" x2="20" y2="11" />
      <line x1="14" y1="13" x2="20" y2="13" />
      <line x1="14" y1="15" x2="18" y2="15" />
      <line x1="8" y1="4" x2="8" y2="8" />
      <line x1="16" y1="4" x2="16" y2="8" />
      <line x1="5" y1="4" x2="11" y2="4" />
      <line x1="13" y1="4" x2="19" y2="4" />
    </svg>
  )
}
