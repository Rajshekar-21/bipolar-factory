import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useMode } from '../context/ModeContext'

function ParticleCanvas({ isChaos }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let raf
    let particles = []

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const count = isChaos ? 80 : 40
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * (isChaos ? 2 : 1) + 0.3,
        vx: (Math.random() - 0.5) * (isChaos ? 0.8 : 0.2),
        vy: (Math.random() - 0.5) * (isChaos ? 0.8 : 0.2),
        color: isChaos
          ? ['#ff2d55', '#4d9fff', '#00ff88', '#b44dff'][Math.floor(Math.random() * 4)]
          : '#0a0a0a',
        alpha: Math.random() * 0.5 + 0.1,
      })
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(p => {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.globalAlpha = p.alpha
        ctx.fill()
      })

      // Draw connections for factory mode
      if (!isChaos) {
        ctx.globalAlpha = 0.04
        particles.forEach((p, i) => {
          particles.slice(i + 1).forEach(p2 => {
            const d = Math.hypot(p.x - p2.x, p.y - p2.y)
            if (d < 120) {
              ctx.beginPath()
              ctx.moveTo(p.x, p.y)
              ctx.lineTo(p2.x, p2.y)
              ctx.strokeStyle = '#0a0a0a'
              ctx.lineWidth = 0.5
              ctx.stroke()
            }
          })
        })
      }
      ctx.globalAlpha = 1
      raf = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(raf)
    }
  }, [isChaos])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      style={{ opacity: 0.6 }}
    />
  )
}

const taglines = [
  'BUILDING AI FOR THE REAL WORLD.',
  'FROM EDGE DEVICE TO ENTERPRISE.',
  'MODEL DEPLOYED. PROBLEM SOLVED.',
  'END-TO-END. NO SHORTCUTS.',
  'INFERENCE AT THE SPEED OF NOW.',
]

export default function Hero() {
  const { isChaos, toggle } = useMode()
  const [taglineIdx, setTaglineIdx] = useState(0)

  useEffect(() => {
    const t = setInterval(() => {
      setTaglineIdx(i => (i + 1) % taglines.length)
    }, 2200)
    return () => clearInterval(t)
  }, [])

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center scanline-overlay"
      style={{
        background: isChaos ? '#050508' : '#f0ede8',
        transition: 'background 0.8s ease',
        overflowX: 'hidden',
      }}
    >
      <ParticleCanvas isChaos={isChaos} />

      {/* Big split bg lines */}
      {isChaos && (
        <div className="absolute inset-0 pointer-events-none" style={{ overflow: 'hidden' }}>
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-px"
              style={{
                left: `${(i + 1) * 16}%`,
                top: 0,
                bottom: 0,
                background: `rgba(255,45,85,0.06)`,
                transformOrigin: 'top',
              }}
              animate={{ scaleY: [0, 1, 1, 0] }}
              transition={{ duration: 3, delay: i * 0.3, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}
        </div>
      )}

      {/* Center content — full width so headings size against full vw */}
      <div className="relative z-10 text-center w-full">
        {/* Pre-label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mb-6 flex items-center justify-center gap-3 px-6"
        >
          <div className="h-px w-12" style={{ background: isChaos ? '#ff2d55' : '#ccc' }} />
          <span
            style={{
              fontFamily: 'DM Mono, monospace',
              fontSize: '0.65rem',
              letterSpacing: '0.3em',
              color: isChaos ? '#ff2d55' : '#888',
            }}
          >
            {isChaos ? 'OPTIMIZING INFERENCE...' : 'PIPELINES INITIALIZING...'}
          </span>
          <div className="h-px w-12" style={{ background: isChaos ? '#ff2d55' : '#ccc' }} />
        </motion.div>

        {/* Main title — sized to 100vw / ~7 chars so it always fits */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className={isChaos ? 'glitch-text' : ''}
          data-text="BIPOLAR"
          style={{
            fontFamily: 'Syne, sans-serif',
            fontWeight: 900,
            fontSize: 'clamp(3.5rem, 13.5vw, 14rem)',
            lineHeight: 0.88,
            letterSpacing: '-0.03em',
            color: isChaos ? '#f0ede8' : '#0a0a0a',
            transition: 'color 0.8s ease',
            whiteSpace: 'nowrap',
          }}
        >
          BIPOLAR
        </motion.h1>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: 'Syne, sans-serif',
            fontWeight: 900,
            fontSize: 'clamp(3.5rem, 13.5vw, 14rem)',
            lineHeight: 0.88,
            letterSpacing: '-0.03em',
            color: 'transparent',
            WebkitTextStroke: `2px ${isChaos ? '#f0ede8' : '#0a0a0a'}`,
            transition: 'all 0.8s ease',
            whiteSpace: 'nowrap',
          }}
        >
          FACTORY
        </motion.h1>

        {/* Dynamic tagline */}
        <div className="mt-8 h-8 overflow-hidden px-6">
          <AnimatePresence mode="wait">
            <motion.p
              key={taglineIdx}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.4 }}
              style={{
                fontFamily: 'DM Mono, monospace',
                fontSize: 'clamp(0.75rem, 2vw, 1rem)',
                letterSpacing: '0.3em',
                color: isChaos ? '#4d9fff' : '#888',
              }}
            >
              {taglines[taglineIdx]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-4 px-6"
        >
          <motion.button
            data-hover
            onClick={() => {
              const el = document.getElementById('about')
              if (el) el.scrollIntoView({ behavior: 'smooth' })
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-3 text-sm tracking-widest"
            style={{
              fontFamily: 'DM Mono, monospace',
              fontSize: '0.7rem',
              letterSpacing: '0.2em',
              background: isChaos ? '#f0ede8' : '#0a0a0a',
              color: isChaos ? '#050508' : '#f0ede8',
              border: 'none',
              cursor: 'none',
            }}
          >
            ENTER SYSTEM
          </motion.button>
          <motion.button
            data-hover
            onClick={toggle}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-3 text-sm tracking-widest"
            style={{
              fontFamily: 'DM Mono, monospace',
              fontSize: '0.7rem',
              letterSpacing: '0.2em',
              background: 'transparent',
              color: isChaos ? '#f0ede8' : '#0a0a0a',
              border: `1px solid ${isChaos ? 'rgba(240,237,232,0.3)' : 'rgba(10,10,10,0.3)'}`,
              cursor: 'none',
            }}
          >
            {isChaos ? '↔ SWITCH STATE' : '↔ SWITCH STATE'}
          </motion.button>
        </motion.div>

        {/* Live system status strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-14 flex flex-wrap items-center justify-center gap-6 md:gap-10"
        >
          {[
            { dot: '#00ff88', label: 'WORKFORCE TRACKING', status: 'LIVE' },
            { dot: '#4d9fff', label: 'ELECTION SURVEILLANCE', status: 'LIVE' },
            { dot: '#ffaa00', label: 'RETAIL ANALYTICS', status: 'BETA' },
            { dot: '#b44dff', label: 'WASTE MANAGEMENT', status: 'LIVE' },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-2">
              <motion.div
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: item.dot }}
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 2, delay: i * 0.4, repeat: Infinity }}
              />
              <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.55rem', letterSpacing: '0.15em', color: isChaos ? '#444' : '#aaa' }}>
                {item.label}
              </span>
              <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.5rem', letterSpacing: '0.1em', color: item.dot, opacity: 0.8 }}>
                [{item.status}]
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.6rem', letterSpacing: '0.2em', color: isChaos ? '#333' : '#aaa' }}>
          SCROLL
        </span>
        <div className="h-8 w-px" style={{ background: `linear-gradient(to bottom, ${isChaos ? '#ff2d55' : '#0a0a0a'}, transparent)` }} />
      </motion.div>

      {/* Corner markers */}
      {['top-4 left-4', 'top-4 right-4', 'bottom-4 left-4', 'bottom-4 right-4'].map((pos, i) => (
        <div key={i} className={`absolute ${pos} w-4 h-4`}>
          <div className="absolute top-0 left-0 w-2 h-px" style={{ background: isChaos ? '#333' : '#ddd' }} />
          <div className="absolute top-0 left-0 h-2 w-px" style={{ background: isChaos ? '#333' : '#ddd' }} />
        </div>
      ))}
    </section>
  )
}
