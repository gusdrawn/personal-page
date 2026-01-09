"use client"

import Image from "next/image"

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
                className="led-traffic-fast w-2 h-2 rounded-full bg-emerald-500 text-emerald-500"
                style={{ animationDelay: "0s" }}
              />
              <span
                className="led-traffic w-2 h-2 rounded-full bg-emerald-500 text-emerald-500"
                style={{ animationDelay: "0.3s" }}
              />
              <span
                className="led-traffic-slow w-2 h-2 rounded-full bg-amber-500 text-amber-500"
                style={{ animationDelay: "0.6s" }}
              />
              <span className="w-2 h-2 rounded-full bg-muted" />
            </div>
            <span className="text-[10px] font-mono text-muted-foreground">MAIN_SERVER</span>
          </div>

          {/* Profile content */}
          <div className="flex flex-col md:flex-row items-center gap-6">
            {/* Avatar */}
            <div className="relative w-24 h-24 md:w-28 md:h-28 rounded-lg overflow-hidden border border-primary/30 bg-secondary">
              <Image src={profile.avatar || "/placeholder.svg"} alt={profile.name} fill className="object-cover" />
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
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="w-4 h-3 bg-secondary border border-border rounded-sm flex items-center justify-center"
                >
                  <span
                    className={`led-traffic w-1.5 h-1 rounded-full ${i < 2 ? "bg-emerald-500 text-emerald-500" : "bg-muted"}`}
                    style={{ animationDelay: `${i * 0.2}s` }}
                  />
                </div>
              ))}
            </div>
            <span className="text-[10px] font-mono text-muted-foreground">ETH 0/0/1-4</span>
          </div>
        </div>
      </div>
    </div>
  )
}
