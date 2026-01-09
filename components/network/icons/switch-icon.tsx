export function SwitchIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="7" width="20" height="10" rx="1" />
      <line x1="6" y1="10" x2="6" y2="14" />
      <line x1="9" y1="10" x2="9" y2="14" />
      <line x1="12" y1="10" x2="12" y2="14" />
      <line x1="15" y1="10" x2="15" y2="14" />
      <line x1="18" y1="10" x2="18" y2="14" />
      <circle cx="6" cy="12" r="0.5" fill="currentColor" />
      <circle cx="9" cy="12" r="0.5" fill="currentColor" />
      <circle cx="12" cy="12" r="0.5" fill="currentColor" />
    </svg>
  )
}
