"use client"

import { useRef } from "react"
import { ServerNode } from "./network/server-node"
import { DeviceNode } from "./network/device-node"
import { NetworkCable } from "./network/network-cable"
import { NetworkBackground } from "./network/network-background"
import { ProxyNode } from "./network/proxy-node"

const cvData = {
  profile: {
    name: "Gustavo Guillen",
    title: "Senior Network Engineer",
    tagline: "Chile | 10+ years optimizing large-scale networks & hybrid cloud architectures",
    avatar: "/gg-portrait.jpg",
  },
  about: {
    type: "router",
    title: "Summary",
    content:
      "Senior Network Engineer with 10+ years of experience designing, implementing, and optimizing networks across Service Provider, Data Center, and multi-cloud environments. Expertise in hybrid cloud, SD-WAN, and network automation using Python and AI-powered observability.",
  },
  experience: {
    type: "firewall",
    title: "Experience",
    items: [
      { role: "Senior Network Engineer", company: "Falabella Corporate Technology", period: "2019 - Present" },
      { role: "Network Engineer", company: "NTT (Dimension Data)", period: "2018 - 2019" },
      { role: "Network Consulting Engineer", company: "Layer2 Network Consulting", period: "2017 - 2017" },
    ],
  },
  education: {
    type: "switch",
    title: "Education",
    items: [
      { degree: "Systems Engineer", institution: "Univ. Bicentenaria de Aragua", year: "2014" },
    ],
  },
  skills: {
    type: "server",
    title: "Skills",
    items: ["Cisco ACI", "Juniper MX", "Palo Alto", "SD-WAN", "Python Automation", "Azure", "GCP", "Oracle Cloud", "Cloudflare", "Infoblox"],
  },
  certifications: {
    type: "cloud",
    title: "Certifications",
    items: [
      { name: "CCNP Enterprise", issuer: "Cisco" },
      { name: "CCNP Data Center", issuer: "Cisco" },
      { name: "CCNA DevNet", issuer: "Cisco" },
    ],
  },
  socialLinks: [
    { type: "twitter" as const, url: "https://twitter.com/gusdrawn", label: "Twitter" },
    { type: "instagram" as const, url: "https://instagram.com/pagustavo/", label: "Instagram" },
    { type: "facebook" as const, url: "https://www.facebook.com/gusdrawn", label: "Facebook" },
    { type: "youtube" as const, url: "https://www.youtube.com/user/gusdrawn", label: "YouTube" },
    { type: "linkedin" as const, url: "https://linkedin.com/in/gustavo-guillen/", label: "LinkedIn" },
    { type: "github" as const, url: "https://github.com/gusdrawn", label: "GitHub" },
    { type: "medium" as const, url: "https://medium.com/@gusdrawn", label: "Medium" },
    { type: "kofi" as const, url: "https://ko-fi.com/gusdrawn", label: "Ko-fi" },
    { type: "email" as const, url: "mailto:jobs@gustavoguillen.com", label: "Email" },
    { type: "cv" as const, url: "https://gustavoguillen.com/GustavoGuillenCV_eng.pdf", label: "Download CV (ENG)" },
    { type: "cv" as const, url: "https://gustavoguillen.com/GustavoGuillenCV_spa.pdf", label: "Download CV (SPA)" },
  ],
}

export function NetworkTopology() {
  const serverRef = useRef<HTMLDivElement>(null)
  const aboutRef = useRef<HTMLDivElement>(null)
  const experienceRef = useRef<HTMLDivElement>(null)
  const educationRef = useRef<HTMLDivElement>(null)
  const skillsRef = useRef<HTMLDivElement>(null)
  const certificationsRef = useRef<HTMLDivElement>(null)
  const proxyRef = useRef<HTMLDivElement>(null)

  return (
    <div className="relative min-h-screen w-full">
      <NetworkBackground />

      {/* Cables SVG con líneas rectas */}
      <NetworkCable startRef={serverRef} endRef={aboutRef} delay={0.5} />
      <NetworkCable startRef={serverRef} endRef={experienceRef} delay={1} />
      <NetworkCable startRef={serverRef} endRef={educationRef} delay={1.5} />
      <NetworkCable startRef={serverRef} endRef={skillsRef} delay={2} />
      <NetworkCable startRef={serverRef} endRef={certificationsRef} delay={2.5} />
      <NetworkCable startRef={serverRef} endRef={proxyRef} delay={0} isPortChannel />

      {/* Header minimalista */}
      <header className="relative z-10 px-6 py-8 md:px-12">
        <div className="flex items-center gap-2 text-muted-foreground font-mono text-xs">
          <span className="led-traffic w-1.5 h-1.5 rounded-full bg-primary text-primary"></span>
          <span className="opacity-60">gustavoguillen.network.portfolio</span>
        </div>
      </header>

      {/* Main layout */}
      <div className="relative z-10 px-4 md:px-8 lg:px-16 pb-20">
        {/* Central Server - Profile */}
        <div className="flex justify-center mb-20">
          <div ref={serverRef}>
            <ServerNode profile={cvData.profile} />
          </div>
        </div>

        <div className="flex justify-center mb-16 md:mb-20">
          <div ref={proxyRef} className="w-full max-w-md">
            <ProxyNode links={cvData.socialLinks} />
          </div>
        </div>

        {/* Network Devices Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 lg:gap-16 max-w-5xl mx-auto">
          <div ref={aboutRef}>
            <DeviceNode type={cvData.about.type as "router"} title={cvData.about.title}>
              <p className="text-muted-foreground text-sm leading-relaxed">{cvData.about.content}</p>
            </DeviceNode>
          </div>

          <div ref={experienceRef}>
            <DeviceNode type={cvData.experience.type as "firewall"} title={cvData.experience.title}>
              <div className="space-y-3">
                {cvData.experience.items.map((item, i) => (
                  <div key={i} className="border-l border-border/50 pl-3">
                    <p className="text-foreground text-sm">{item.role}</p>
                    <p className="text-muted-foreground text-xs">
                      {item.company} · {item.period}
                    </p>
                  </div>
                ))}
              </div>
            </DeviceNode>
          </div>

          <div ref={educationRef}>
            <DeviceNode type={cvData.education.type as "switch"} title={cvData.education.title}>
              <div className="space-y-3">
                {cvData.education.items.map((item, i) => (
                  <div key={i} className="border-l border-border/50 pl-3">
                    <p className="text-foreground text-sm">{item.degree}</p>
                    <p className="text-muted-foreground text-xs">
                      {item.institution} · {item.year}
                    </p>
                  </div>
                ))}
              </div>
            </DeviceNode>
          </div>

          <div ref={skillsRef}>
            <DeviceNode type={cvData.skills.type as "server"} title={cvData.skills.title}>
              <div className="flex flex-wrap gap-2">
                {cvData.skills.items.map((skill, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 text-xs font-mono bg-secondary/50 text-muted-foreground border border-border/30 rounded-md"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </DeviceNode>
          </div>
        </div>

        {/* Certifications al final centrado */}
        <div className="flex justify-center mt-10 md:mt-16">
          <div ref={certificationsRef} className="w-full max-w-lg">
            <DeviceNode type={cvData.certifications.type as "cloud"} title={cvData.certifications.title}>
              <div className="grid grid-cols-3 gap-3">
                {cvData.certifications.items.map((cert, i) => (
                  <div key={i} className="text-center">
                    <p className="text-foreground text-xs font-medium">{cert.name}</p>
                    <p className="text-muted-foreground text-[10px]">{cert.issuer}</p>
                  </div>
                ))}
              </div>
            </DeviceNode>
          </div>
        </div>
      </div>
    </div>
  )
}
