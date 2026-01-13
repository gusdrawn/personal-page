"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"

interface NetworkCableProps {
  startRef: React.RefObject<HTMLDivElement | null>
  endRef: React.RefObject<HTMLDivElement | null>
  delay?: number
  isPortChannel?: boolean
}

export function NetworkCable({ startRef, endRef, delay = 0, isPortChannel = false }: NetworkCableProps) {
  const [path, setPath] = useState<string>("")
  const [portChannelPaths, setPortChannelPaths] = useState<{ p1: string; p2: string }>({ p1: "", p2: "" })
  const [midPoint, setMidPoint] = useState<{ x: number; y: number }>({ x: 0, y: 0 })
  const [pathLength, setPathLength] = useState(0)
  const svgRef = useRef<SVGSVGElement>(null)
  const pathRef = useRef<SVGPathElement>(null)

  useEffect(() => {
    const calculatePath = () => {
      if (!startRef.current || !endRef.current) return

      const startRect = startRef.current.getBoundingClientRect()
      const endRect = endRef.current.getBoundingClientRect()

      const startX = startRect.left + startRect.width / 2
      const startY = startRect.bottom
      const endX = endRect.left + endRect.width / 2
      const endY = endRect.top

      // Punto medio vertical para crear líneas ortogonales
      const midY = startY + (endY - startY) / 2

      // Path principal
      const newPath = `M ${startX} ${startY} L ${startX} ${midY} L ${endX} ${midY} L ${endX} ${endY}`
      setPath(newPath)
      setMidPoint({ x: (startX + endX) / 2, y: midY })

      if (isPortChannel) {
        const offset = 4
        const p1 = `M ${startX - offset} ${startY} L ${startX - offset} ${midY - offset} L ${endX - offset} ${midY - offset} L ${endX - offset} ${endY}`
        const p2 = `M ${startX + offset} ${startY} L ${startX + offset} ${midY + offset} L ${endX + offset} ${midY + offset} L ${endX + offset} ${endY}`
        setPortChannelPaths({ p1, p2 })
      }
    }

    calculatePath()
    window.addEventListener("resize", calculatePath)
    window.addEventListener("scroll", calculatePath)

    return () => {
      window.removeEventListener("resize", calculatePath)
      window.removeEventListener("scroll", calculatePath)
    }
  }, [startRef, endRef, isPortChannel])

  useEffect(() => {
    if (pathRef.current) {
      setPathLength(pathRef.current.getTotalLength())
    }
  }, [path])

  if (!path) return null

  return (
    <svg ref={svgRef} className="fixed inset-0 w-full h-full pointer-events-none z-0" style={{ overflow: "visible" }}>
      {/* Línea base sutil */}
      {!isPortChannel ? (
        <>
          <path
            ref={pathRef}
            d={path}
            fill="none"
            stroke="var(--border)"
            strokeWidth="2"
            strokeOpacity="0.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {pathLength > 0 && (
            <circle r="3" fill="var(--primary)">
              <animateMotion dur="4s" repeatCount="indefinite" begin={`${delay}s`} path={path} />
            </circle>
          )}
        </>
      ) : (
        <>
          <path
            d={portChannelPaths.p1}
            fill="none"
            stroke="var(--border)"
            strokeWidth="2"
            strokeOpacity="0.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={portChannelPaths.p2}
            fill="none"
            stroke="var(--border)"
            strokeWidth="2"
            strokeOpacity="0.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {portChannelPaths.p1 && (
            <>
              <circle r="2.5" fill="var(--primary)">
                <animateMotion dur="4s" repeatCount="indefinite" begin={`${delay}s`} path={portChannelPaths.p1} />
              </circle>
              <circle r="2.5" fill="var(--primary)">
                <animateMotion dur="4s" repeatCount="indefinite" begin={`${delay + 0.5}s`} path={portChannelPaths.p2} />
              </circle>
            </>
          )}

          {/* PortChannel Symbol (Oval/Bubble) - Rendered last to be on top */}
          <ellipse
            cx={midPoint.x}
            cy={midPoint.y}
            rx="12"
            ry="6"
            fill="var(--background)"
            stroke="var(--primary)"
            strokeWidth="1.5"
            className="opacity-100"
          />
          <text
            x={midPoint.x}
            y={midPoint.y + 3}
            textAnchor="middle"
            fontSize="7"
            fill="var(--primary)"
            className="font-mono font-bold"
          >
            Po1
          </text>
        </>
      )}
    </svg>
  )
}
