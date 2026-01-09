"use client"

import type { ReactNode } from "react"
import { RouterIcon } from "./icons/router-icon"
import { FirewallIcon } from "./icons/firewall-icon"
import { SwitchIcon } from "./icons/switch-icon"
import { ServerIcon } from "./icons/server-icon"
import { CloudIcon } from "./icons/cloud-icon"

interface DeviceNodeProps {
  type: "router" | "firewall" | "switch" | "server" | "cloud"
  title: string
  children: ReactNode
  className?: string
}

const deviceConfig = {
  router: { icon: RouterIcon, label: "ROUTER" },
  firewall: { icon: FirewallIcon, label: "FIREWALL" },
  switch: { icon: SwitchIcon, label: "SWITCH" },
  server: { icon: ServerIcon, label: "SERVER" },
  cloud: { icon: CloudIcon, label: "CLOUD" },
}

export function DeviceNode({ type, title, children, className = "" }: DeviceNodeProps) {
  const config = deviceConfig[type]
  const IconComponent = config.icon

  return (
    <div className={`relative group ${className}`}>
      {/* Device container */}
      <div className="relative bg-card border border-border rounded-xl overflow-hidden transition-all duration-300 hover:border-primary/50">
        {/* Device header */}
        <div className="flex items-center justify-between px-4 py-3 bg-secondary/50 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
              <IconComponent className="w-5 h-5 text-primary" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-muted-foreground block">{config.label}</span>
              <h3 className="text-sm font-semibold text-foreground">{title}</h3>
            </div>
          </div>
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
        </div>

        {/* Device content */}
        <div className="p-4">{children}</div>

        <div className="px-4 py-2 bg-secondary/30 border-t border-border flex items-center justify-between">
          <div className="flex gap-1.5">
            <span className="led-traffic w-2 h-2 rounded-full bg-emerald-500 text-emerald-500" />
            <span
              className="led-traffic-fast w-2 h-2 rounded-full bg-emerald-500 text-emerald-500"
              style={{ animationDelay: "0.3s" }}
            />
          </div>
          <span className="text-[8px] font-mono text-muted-foreground">ETH 0/{type === "router" ? "0" : "1"}</span>
        </div>
      </div>
    </div>
  )
}
