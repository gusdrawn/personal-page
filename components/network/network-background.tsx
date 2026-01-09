"use client"

export function NetworkBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: `
            linear-gradient(var(--muted-foreground) 1px, transparent 1px),
            linear-gradient(90deg, var(--muted-foreground) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(var(--primary) 1px, transparent 1px),
            linear-gradient(90deg, var(--primary) 1px, transparent 1px)
          `,
          backgroundSize: "200px 200px",
        }}
      />

      <div
        className="absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage: `radial-gradient(circle, var(--muted-foreground) 1px, transparent 1px)`,
          backgroundSize: "200px 200px",
        }}
      />

      {/* Gradient sutil superior */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-primary/[0.02] to-transparent"></div>
    </div>
  )
}
