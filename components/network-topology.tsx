"use client"

import { useRef } from "react"
import { ServerNode } from "./network/server-node"
import { DeviceNode } from "./network/device-node"
import { NetworkCable } from "./network/network-cable"
import { NetworkBackground } from "./network/network-background"
import { ProxyNode } from "./network/proxy-node"

const cvData = {
  profile: {
    name: "Tu Nombre",
    title: "Network Engineer",
    tagline: "Diseñando infraestructuras que conectan el mundo",
    avatar: "/professional-portrait-tech-engineer-dark-backgroun.jpg",
  },
  about: {
    type: "router",
    title: "Sobre Mí",
    content:
      "Ingeniero de telecomunicaciones con más de 5 años de experiencia diseñando y administrando redes empresariales. Especializado en arquitecturas de alta disponibilidad, seguridad perimetral y optimización de rendimiento.",
  },
  experience: {
    type: "firewall",
    title: "Experiencia",
    items: [
      { role: "Senior Network Engineer", company: "TechCorp", period: "2022 - Presente" },
      { role: "Network Administrator", company: "DataCenter Inc", period: "2019 - 2022" },
      { role: "IT Support Specialist", company: "StartupXYZ", period: "2018 - 2019" },
    ],
  },
  education: {
    type: "switch",
    title: "Educación",
    items: [
      { degree: "Máster en Ciberseguridad", institution: "Universidad Tecnológica", year: "2021" },
      { degree: "Ing. Telecomunicaciones", institution: "Universidad Nacional", year: "2018" },
    ],
  },
  skills: {
    type: "server",
    title: "Habilidades",
    items: ["Cisco IOS", "Juniper", "Palo Alto", "AWS VPC", "Kubernetes", "Python", "Ansible", "Terraform"],
  },
  certifications: {
    type: "cloud",
    title: "Certificaciones",
    items: [
      { name: "CCNP Enterprise", issuer: "Cisco" },
      { name: "AWS Solutions Architect", issuer: "Amazon" },
      { name: "PCNSE", issuer: "Palo Alto Networks" },
    ],
  },
  socialLinks: [
    { type: "email" as const, url: "mailto:tu@email.com", label: "Email" },
    { type: "linkedin" as const, url: "https://linkedin.com/in/tu-perfil", label: "LinkedIn" },
    { type: "github" as const, url: "https://github.com/tu-usuario", label: "GitHub" },
    { type: "blog" as const, url: "https://tu-blog.com", label: "Blog" },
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
      <NetworkCable startRef={serverRef} endRef={proxyRef} delay={0} />
      <NetworkCable startRef={serverRef} endRef={aboutRef} delay={0.5} />
      <NetworkCable startRef={serverRef} endRef={experienceRef} delay={1} />
      <NetworkCable startRef={serverRef} endRef={educationRef} delay={1.5} />
      <NetworkCable startRef={serverRef} endRef={skillsRef} delay={2} />
      <NetworkCable startRef={serverRef} endRef={certificationsRef} delay={2.5} />

      {/* Header minimalista */}
      <header className="relative z-10 px-6 py-8 md:px-12">
        <div className="flex items-center gap-2 text-muted-foreground font-mono text-xs">
          <span className="led-traffic w-1.5 h-1.5 rounded-full bg-emerald-500 text-emerald-500"></span>
          <span className="opacity-60">portfolio.network</span>
        </div>
      </header>

      {/* Main layout */}
      <div className="relative z-10 px-4 md:px-8 lg:px-16 pb-20">
        {/* Central Server - Profile */}
        <div className="flex justify-center mb-8">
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
