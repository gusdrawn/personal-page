interface ProxyIconProps {
  className?: string
}

export function ProxyIcon({ className = "" }: ProxyIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {/* Central hub */}
      <circle cx="12" cy="12" r="3" />
      {/* Incoming connections */}
      <line x1="12" y1="3" x2="12" y2="9" />
      <line x1="3" y1="12" x2="9" y2="12" />
      {/* Outgoing connections */}
      <line x1="15" y1="12" x2="21" y2="12" />
      <line x1="12" y1="15" x2="12" y2="21" />
      {/* Small endpoints */}
      <circle cx="12" cy="3" r="1" fill="currentColor" />
      <circle cx="21" cy="12" r="1" fill="currentColor" />
      <circle cx="12" cy="21" r="1" fill="currentColor" />
      <circle cx="3" cy="12" r="1" fill="currentColor" />
    </svg>
  )
}
