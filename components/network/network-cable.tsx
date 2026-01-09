"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"

interface NetworkCableProps {
  startRef: React.RefObject<HTMLDivElement | null>
  endRef: React.RefObject<HTMLDivElement | null>
  delay?: number
}

export function NetworkCable({ startRef, endRef, delay = 0 }: NetworkCableProps) {
  const [path, setPath] = useState<string>("")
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

      // Path con líneas rectas: baja, horizontal, baja
      const newPath = `M ${startX} ${startY} L ${startX} ${midY} L ${endX} ${midY} L ${endX} ${endY}`
      setPath(newPath)
    }

    calculatePath()
    window.addEventListener("resize", calculatePath)
    window.addEventListener("scroll", calculatePath)

    return () => {
      window.removeEventListener("resize", calculatePath)
      window.removeEventListener("scroll", calculatePath)
    }
  }, [startRef, endRef])

  useEffect(() => {
    if (pathRef.current) {
      setPathLength(pathRef.current.getTotalLength())
    }
  }, [path])

  if (!path) return null

  return (
    <svg ref={svgRef} className="fixed inset-0 w-full h-full pointer-events-none z-0" style={{ overflow: "visible" }}>
      {/* Línea base sutil */}
      <path ref={pathRef} d={path} fill="none" stroke="rgba(100, 120, 140, 0.15)" strokeWidth="1" />

      {pathLength > 0 && (
        <circle r="2" fill="rgba(0, 180, 160, 0.8)">
          <animateMotion dur="4s" repeatCount="indefinite" begin={`${delay}s`} path={path} />
        </circle>
      )}
    </svg>
  )
}
