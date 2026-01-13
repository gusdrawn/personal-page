"use client"

import { ProxyIcon } from "./icons/proxy-icon"
import { Mail, Linkedin, Github, Globe, FileText, Twitter, Instagram, Facebook, Youtube, Coffee, BookOpen, FileDown, Archive } from "lucide-react"

interface SocialLink {
  type: "email" | "linkedin" | "github" | "twitter" | "instagram" | "facebook" | "youtube" | "kofi" | "medium" | "cv"
  url: string
  label: string
}

interface ProxyNodeProps {
  links: SocialLink[]
}

const linkIcons = {
  email: Mail,
  linkedin: Linkedin,
  github: Github,
  twitter: Twitter,
  instagram: Instagram,
  facebook: Facebook,
  youtube: Youtube,
  kofi: Coffee,
  medium: BookOpen,
  cv: Archive,
}

export function ProxyNode({ links }: ProxyNodeProps) {
  return (
    <div className="relative">
      {/* Main proxy container */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-secondary/50 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
              <ProxyIcon className="w-5 h-5 text-primary" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-muted-foreground block">AGGREGATION</span>
              <h3 className="text-sm font-semibold text-foreground">Contacto</h3>
            </div>
          </div>
          <span className="w-2 h-2 rounded-full bg-primary" />
        </div>

        {/* Endpoints grid */}
        <div className="p-4">
          <div className="flex flex-wrap gap-2 justify-center">
            {links.map((link, i) => {
              const IconComponent = linkIcons[link.type]
              return (
                <a
                  key={i}
                  href={link.url}
                  target={link.type !== "email" ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="group relative flex items-center gap-2 px-3 py-2 bg-secondary/50 hover:bg-secondary border border-border hover:border-primary/30 rounded-lg transition-all duration-200"
                >
                  <IconComponent className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  <span className="text-xs font-mono text-muted-foreground group-hover:text-foreground transition-colors">
                    {link.label}
                  </span>
                </a>
              )
            })}
          </div>
        </div>

        <div className="px-4 py-2 bg-secondary/30 border-t border-border flex items-center justify-between">
          <div className="flex gap-1.5">
            <span className="led-traffic w-2 h-2 rounded-full bg-primary text-primary" />
            <span
              className="led-traffic-fast w-2 h-2 rounded-full bg-primary text-primary"
              style={{ animationDelay: "0.2s" }}
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[8px] font-mono text-muted-foreground">LOC</span>
            <span className="led-locator w-2 h-2 rounded-full bg-blue-500 text-blue-500" />
          </div>
        </div>
      </div>
    </div>
  )
}
