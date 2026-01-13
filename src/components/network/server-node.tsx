"use client"


interface ServerNodeProps {
  profile: {
    name: string
    title: string
    tagline: string
    avatar: string
  }
}

export function ServerNode({ profile }: ServerNodeProps) {
  return (
    <div className="relative group">
      {/* Server rack illustration */}
      <div className="relative">
        {/* Main server container */}
        <div className="relative bg-card border border-border rounded-xl p-6 md:p-8 min-w-[280px] md:min-w-[400px] transition-all duration-300 hover:border-primary/50">
          {/* Server top panel with traffic LEDs */}
          <div className="flex items-center justify-between mb-4 pb-4 border-b border-border">
            <div className="flex gap-1.5">
              <span
                className="led-traffic-fast w-2 h-2 rounded-full bg-primary text-primary"
                style={{ animationDelay: "0s" }}
              />
              <span
                className="led-traffic w-2 h-2 rounded-full bg-primary text-primary"
                style={{ animationDelay: "0.3s" }}
              />
              <span
                className="led-traffic w-2 h-2 rounded-full bg-primary text-primary"
                style={{ animationDelay: "0.6s" }}
              />

            </div>
            <span className="text-[10px] font-mono text-muted-foreground">MAIN_SERVER</span>
            <span className="w-2 h-2 rounded-full bg-primary" />
          </div>

          {/* Profile content */}
          <div className="flex flex-col md:flex-row items-center gap-6">
            {/* Avatar */}
            <div className="relative w-24 h-24 md:w-28 md:h-28 rounded-lg overflow-hidden border border-primary/30 bg-secondary">
              <img src={profile.avatar || "/placeholder.svg"} alt={profile.name} className="object-cover w-full h-full" />
            </div>

            {/* Info panel */}
            <div className="text-center md:text-left">
              <h1 className="text-xl md:text-2xl font-bold text-foreground mb-1">{profile.name}</h1>
              <p className="text-primary font-mono text-sm mb-2">{profile.title}</p>
              <p className="text-muted-foreground text-xs max-w-[200px]">{profile.tagline}</p>
            </div>
          </div>

          {/* Server bottom panel - ports with traffic LEDs */}
          <div className="flex items-center justify-between mt-6 pt-4 border-t border-border">
            <div className="flex gap-2">
              <span
                className="led-traffic-fast w-2 h-2 rounded-full bg-primary text-primary"
                style={{ animationDelay: "0s" }}
              />
              <span
                className="led-traffic w-2 h-2 rounded-full bg-primary text-primary"
                style={{ animationDelay: "0.3s" }}
              />
            </div>
            <span className="text-[10px] font-mono text-muted-foreground">ETH 0/0/1-4</span>
          </div>
        </div>
      </div>
    </div>
  )
}
