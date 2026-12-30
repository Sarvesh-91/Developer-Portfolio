
import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { useTheme } from '../hooks/useTheme'

function AnimatedBackground() {
  const canvasRef = useRef(null)
  const { theme } = useTheme()
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current

    if (!canvas) return

    const ctx = canvas.getContext('2d')

    if (!ctx) return

    let animationId
    let width
    let height
    let particles = []

    const isDark = theme === 'dark'

    const mouse = {
      x: null,
      y: null,
      radius: 180,
    }

    // Configure canvas and particles
    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight

      const dpr = Math.min(
        window.devicePixelRatio || 1,
        2
      )

      canvas.width = width * dpr
      canvas.height = height * dpr

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const particleCount =
        width < 768 ? 40 : 120

      particles = Array.from(
        { length: particleCount },
        () => ({
          x: Math.random() * width,
          y: Math.random() * height,

          // Faster particle movement
          vx: (Math.random() - 0.5) * 3.0,
          vy: (Math.random() - 0.5) * 3.0,

          size: Math.random() * 2.2 + 1.0,

          color:
            Math.random() > 0.5
              ? isDark
                ? '#a78bfa'
                : '#7c3aed'
              : isDark
                ? '#22d3ee'
                : '#0891b2',
        })
      )
    }

    // Mouse interaction
    const handleMouseMove = (event) => {
      mouse.x = event.clientX
      mouse.y = event.clientY
    }

    const handleMouseLeave = () => {
      mouse.x = null
      mouse.y = null
    }

    // Draw and move particles
    const drawParticles = () => {
      ctx.clearRect(0, 0, width, height)

      particles.forEach((particle) => {
        if (!reduceMotion) {
          particle.x += particle.vx
          particle.y += particle.vy

          // Bounce horizontally
          if (
            particle.x < 0 ||
            particle.x > width
          ) {
            particle.vx *= -1

            particle.x = Math.max(
              0,
              Math.min(width, particle.x)
            )
          }

          // Bounce vertically
          if (
            particle.y < 0 ||
            particle.y > height
          ) {
            particle.vy *= -1

            particle.y = Math.max(
              0,
              Math.min(height, particle.y)
            )
          }
        }

        ctx.beginPath()

        ctx.arc(
          particle.x,
          particle.y,
          particle.size,
          0,
          Math.PI * 2
        )

        ctx.fillStyle = particle.color
        ctx.globalAlpha = isDark ? 0.9 : 0.6

        ctx.fill()

        ctx.globalAlpha = 1
      })
    }

    // Connect nearby particles
    const connectParticles = () => {
      const maxDistance =
        width < 768 ? 110 : 170

      for (
        let i = 0;
        i < particles.length;
        i++
      ) {
        for (
          let j = i + 1;
          j < particles.length;
          j++
        ) {
          const dx =
            particles[i].x - particles[j].x

          const dy =
            particles[i].y - particles[j].y

          const distance = Math.sqrt(
            dx * dx + dy * dy
          )

          if (distance < maxDistance) {
            const opacity =
              (1 - distance / maxDistance) *
              (isDark ? 0.45 : 0.25)

            ctx.beginPath()

            ctx.strokeStyle =
              `rgba(139, 92, 246, ${opacity})`

            ctx.lineWidth = 0.9

            ctx.moveTo(
              particles[i].x,
              particles[i].y
            )

            ctx.lineTo(
              particles[j].x,
              particles[j].y
            )

            ctx.stroke()
          }
        }
      }
    }

    // Connect particles to mouse cursor
    const connectMouse = () => {
      if (
        reduceMotion ||
        mouse.x === null ||
        mouse.y === null
      ) {
        return
      }

      particles.forEach((particle) => {
        const dx = mouse.x - particle.x
        const dy = mouse.y - particle.y

        const distance = Math.sqrt(
          dx * dx + dy * dy
        )

        if (distance < mouse.radius) {
          const opacity =
            (1 - distance / mouse.radius) * 0.8

          ctx.beginPath()

          ctx.strokeStyle =
            `rgba(34, 211, 238, ${opacity})`

          ctx.lineWidth = 1.2

          ctx.moveTo(
            particle.x,
            particle.y
          )

          ctx.lineTo(
            mouse.x,
            mouse.y
          )

          ctx.stroke()
        }
      })
    }

    // Continuous live animation
    const animate = () => {
      drawParticles()
      connectParticles()
      connectMouse()

      if (!reduceMotion) {
        animationId =
          requestAnimationFrame(animate)
      }
    }

    // Handle screen resizing
    const handleResize = () => {
      resize()

      if (reduceMotion) {
        animate()
      }
    }

    // Start animation
    resize()
    animate()

    window.addEventListener(
      'resize',
      handleResize
    )

    window.addEventListener(
      'mousemove',
      handleMouseMove
    )

    document.documentElement.addEventListener(
      'mouseleave',
      handleMouseLeave
    )

    window.addEventListener(
      'blur',
      handleMouseLeave
    )

    // Clean up animation and listeners
    return () => {
      cancelAnimationFrame(animationId)

      window.removeEventListener(
        'resize',
        handleResize
      )

      window.removeEventListener(
        'mousemove',
        handleMouseMove
      )

      document.documentElement.removeEventListener(
        'mouseleave',
        handleMouseLeave
      )

      window.removeEventListener(
        'blur',
        handleMouseLeave
      )
    }
  }, [theme, reduceMotion])

  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none fixed
        inset-0 -z-10 overflow-hidden
      "
    >
      {/* Premium grid background */}
      <div
        className="
          grid-background absolute
          inset-0 opacity-30
        "
      />

      {/* Live purple glow */}
      <motion.div
        animate={
          reduceMotion
            ? {}
            : {
                x: [0, 220, 80, 0],
                y: [0, 150, 200, 0],
                scale: [1, 1.4, 1.2, 1],
              }
        }
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="
          absolute -left-32 -top-32
          h-80 w-80 rounded-full
          bg-violet-500/25
          blur-[110px]
          dark:bg-violet-600/30
          md:h-125 md:w-125
        "
      />

      {/* Live cyan glow */}
      <motion.div
        animate={
          reduceMotion
            ? {}
            : {
                x: [0, -200, -80, 0],
                y: [0, -150, -200, 0],
                scale: [1, 1.3, 1.5, 1],
              }
        }
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="
          absolute -bottom-32 -right-32
          h-80 w-80 rounded-full
          bg-cyan-500/20
          blur-[110px]
          dark:bg-cyan-600/25
          md:h-125 md:w-125
        "
      />

      {/* Additional moving blue glow */}
      <motion.div
        animate={
          reduceMotion
            ? {}
            : {
                x: [-100, 100, -100],
                y: [-80, 80, -80],
                scale: [1, 1.3, 1],
              }
        }
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="
          absolute left-1/2 top-1/2
          h-72 w-72
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-blue-500/10
          blur-[120px]
          dark:bg-blue-600/15
          md:h-96 md:w-96
        "
      />

      {/* Live particle network */}
      <canvas
        ref={canvasRef}
        className="
          absolute inset-0
          h-full w-full
        "
      />
    </div>
  )
}

export default AnimatedBackground
