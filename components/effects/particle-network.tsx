"use client"

import { useReducedMotion } from "framer-motion"
import { useEffect, useRef } from "react"

import { cn } from "@/lib/utils"

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  isPrimary: boolean
}

interface ParticleNetworkProps {
  className?: string
}

function readCssColor(variable: string) {
  const probe = document.createElement("span")
  probe.style.setProperty("color", `var(${variable})`)
  probe.style.display = "none"
  document.body.appendChild(probe)
  const color = getComputedStyle(probe).color
  probe.remove()
  return color
}

function parseRgb(color: string) {
  const match = color.match(/\d+/g)
  if (!match || match.length < 3) {
    return { r: 120, g: 120, b: 120 }
  }

  return {
    r: Number(match[0]),
    g: Number(match[1]),
    b: Number(match[2]),
  }
}

function ParticleNetwork({ className }: ParticleNetworkProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const particlesRef = useRef<Particle[]>([])
  const frameRef = useRef<number>(0)
  const isVisibleRef = useRef(true)
  const colorsRef = useRef({ primary: "120, 80, 200", secondary: "80, 200, 160" })
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const canvasEl = canvas
    const containerEl = container
    const context = ctx

    function updateColors() {
      const primary = parseRgb(readCssColor("--primary"))
      const secondary = parseRgb(readCssColor("--secondary"))
      colorsRef.current = {
        primary: `${primary.r}, ${primary.g}, ${primary.b}`,
        secondary: `${secondary.r}, ${secondary.g}, ${secondary.b}`,
      }
    }

    function createParticles(count: number, width: number, height: number) {
      particlesRef.current = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 1.4 + 1.2,
        isPrimary: Math.random() > 0.68,
      }))
    }

    function resize() {
      const { width, height } = containerEl.getBoundingClientRect()
      if (width === 0 || height === 0) return

      const dpr = Math.min(window.devicePixelRatio, 2)

      canvasEl.width = Math.max(1, Math.floor(width * dpr))
      canvasEl.height = Math.max(1, Math.floor(height * dpr))
      canvasEl.style.width = `${width}px`
      canvasEl.style.height = `${height}px`
      context.setTransform(dpr, 0, 0, dpr, 0, 0)

      updateColors()
      const count = width < 768 ? 36 : width < 1024 ? 55 : 72
      createParticles(count, width, height)
    }

    function drawStatic() {
      const width = containerEl.offsetWidth
      const height = containerEl.offsetHeight
      if (width === 0 || height === 0) return

      context.clearRect(0, 0, width, height)
      updateColors()

      const count = width < 768 ? 22 : 32
      for (let i = 0; i < count; i++) {
        const x = Math.random() * width
        const y = Math.random() * height
        const isPrimary = Math.random() > 0.68
        const rgb = isPrimary
          ? colorsRef.current.primary
          : colorsRef.current.secondary

        context.beginPath()
        context.arc(x, y, 1.4, 0, Math.PI * 2)
        context.fillStyle = `rgba(${rgb}, 0.5)`
        context.fill()
      }
    }

    function drawAnimated() {
      if (!isVisibleRef.current) {
        frameRef.current = requestAnimationFrame(drawAnimated)
        return
      }

      const width = containerEl.offsetWidth
      const height = containerEl.offsetHeight
      if (width === 0 || height === 0) {
        frameRef.current = requestAnimationFrame(drawAnimated)
        return
      }

      const particles = particlesRef.current
      const connectionDistance = width < 768 ? 100 : 130

      context.clearRect(0, 0, width, height)

      for (const particle of particles) {
        particle.x += particle.vx
        particle.y += particle.vy

        if (particle.x <= 0 || particle.x >= width) particle.vx *= -1
        if (particle.y <= 0 || particle.y >= height) particle.vy *= -1

        particle.x = Math.max(0, Math.min(width, particle.x))
        particle.y = Math.max(0, Math.min(height, particle.y))
      }

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const distance = Math.hypot(dx, dy)

          if (distance < connectionDistance) {
            const alpha = (1 - distance / connectionDistance) * 0.28
            const rgb = particles[i].isPrimary
              ? colorsRef.current.primary
              : colorsRef.current.secondary

            context.beginPath()
            context.moveTo(particles[i].x, particles[i].y)
            context.lineTo(particles[j].x, particles[j].y)
            context.strokeStyle = `rgba(${rgb}, ${alpha})`
            context.lineWidth = 0.8
            context.stroke()
          }
        }
      }

      for (const particle of particles) {
        const rgb = particle.isPrimary
          ? colorsRef.current.primary
          : colorsRef.current.secondary

        context.beginPath()
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
        context.fillStyle = `rgba(${rgb}, 0.75)`
        context.fill()
      }

      frameRef.current = requestAnimationFrame(drawAnimated)
    }

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting
      },
      { threshold: 0.05 }
    )

    const themeObserver = new MutationObserver(updateColors)
    const resizeObserver = new ResizeObserver(resize)

    intersectionObserver.observe(containerEl)
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "style"],
    })
    resizeObserver.observe(containerEl)

    resize()

    if (reducedMotion) {
      drawStatic()
    } else {
      drawAnimated()
    }

    return () => {
      cancelAnimationFrame(frameRef.current)
      intersectionObserver.disconnect()
      themeObserver.disconnect()
      resizeObserver.disconnect()
    }
  }, [reducedMotion])

  return (
    <div
      ref={containerRef}
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
      aria-hidden
    >
      {/* Vignette leve — fica ATRÁS do canvas para não esconder as partículas */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_80%_at_50%_50%,transparent_30%,var(--background)/55_100%)] dark:bg-[radial-gradient(ellipse_90%_80%_at_50%_50%,transparent_20%,var(--background)/65_100%)]" />
      <canvas ref={canvasRef} className="absolute inset-0 z-[1] size-full" />
    </div>
  )
}

export { ParticleNetwork }
