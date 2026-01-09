export function FirewallIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <line x1="3" y1="9" x2="21" y2="9" />
      <line x1="3" y1="15" x2="21" y2="15" />
      <line x1="9" y1="3" x2="9" y2="21" />
      <line x1="15" y1="3" x2="15" y2="21" />
      <path d="M6 6h0.01" strokeWidth="2" strokeLinecap="round" />
      <path d="M12 6h0.01" strokeWidth="2" strokeLinecap="round" />
      <path d="M18 12h0.01" strokeWidth="2" strokeLinecap="round" />
      <path d="M6 18h0.01" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}
