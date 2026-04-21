import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useMode } from '../context/ModeContext'

const principles = [
  { num: '01', text: 'We don\'t ship models. We ship systems — end-to-end, production-ready, running on real hardware in real environments.' },
  { num: '02', text: 'Edge devices don\'t lie. Most AI fails at the boundary between the lab and the world. We build for that boundary.' },
  { num: '03', text: 'Optimization is not a step. It\'s the philosophy. Every millisecond of latency is a design decision.' },
  { num: '04', text: 'The factory runs structured. The bipolar breaks assumptions. Together, they produce systems that actually survive contact with reality.' },
]

const stats = [
  { label: 'SYSTEMS DEPLOYED', value: '12+' },
  { label: 'INFERENCE LATENCY', value: '<20ms' },
  { label: 'EDGE DEVICES', value: '500+' },
  { label: 'UPTIME SLA', value: '99.9%' },
]

const domains = [
  { icon: '◈', label: 'COMPUTER VISION', desc: 'Object detection, tracking, classification at scale' },
  { icon: '◉', label: 'IoT INTEGRATION', desc: 'Sensor fusion, edge inference, real-time telemetry' },
  { icon: '◫', label: 'MODEL DEPLOYMENT', desc: 'TensorRT, ONNX, quantization, edge optimization' },
  { icon: '◪', label: 'DATA PIPELINES', desc: 'Stream processing, feature engineering, monitoring' },
]

function AnimatedStat({ stat, isChaos, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      className="text-center"
      style={{
        borderTop: `1px solid ${isChaos ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'}`,
        paddingTop: '1.5rem',
      }}
    >
      <div
        style={{
          fontFamily: 'Syne, sans-serif',
          fontWeight: 900,
          fontSize: 'clamp(2rem, 5vw, 3.5rem)',
          color: isChaos ? '#ff2d55' : '#0a0a0a',
          letterSpacing: '-0.02em',
        }}
      >
        {stat.value}
      </div>
      <div
        style={{
          fontFamily: 'DM Mono, monospace',
          fontSize: '0.6rem',
          letterSpacing: '0.2em',
          color: isChaos ? '#555' : '#aaa',
          marginTop: '0.5rem',
        }}
      >
        {stat.label}
      </div>
    </motion.div>
  )
}

export default function About() {
  const { isChaos } = useMode()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="about"
      className="relative py-32 px-6 md:px-16 overflow-hidden"
      style={{
        background: isChaos ? '#07070b' : '#faf8f5',
        transition: 'background 0.8s ease',
      }}
    >
      {isChaos && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -right-40 top-20 w-96 h-96 rounded-full opacity-5"
            style={{ background: 'radial-gradient(circle, #ff2d55, transparent)' }} />
          <div className="absolute -left-20 bottom-20 w-64 h-64 rounded-full opacity-5"
            style={{ background: 'radial-gradient(circle, #4d9fff, transparent)' }} />
        </div>
      )}

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-8 h-px" style={{ background: isChaos ? '#ff2d55' : '#ccc' }} />
            <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.65rem', letterSpacing: '0.3em', color: isChaos ? '#ff2d55' : '#999' }}>
              ABOUT / PHILOSOPHY
            </span>
          </div>
          <h2
            style={{
              fontFamily: 'Syne, sans-serif',
              fontWeight: 900,
              fontSize: 'clamp(2.5rem, 8vw, 7rem)',
              lineHeight: 0.9,
              letterSpacing: '-0.02em',
              color: isChaos ? '#f0ede8' : '#0a0a0a',
            }}
          >
            AI THAT
            <br />
            <span style={{ color: 'transparent', WebkitTextStroke: `2px ${isChaos ? '#f0ede8' : '#0a0a0a'}` }}>
              ACTUALLY
            </span>
            <br />
            SHIPS.
          </h2>
        </motion.div>

        {/* Two-column: description + principles */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            <p style={{ fontFamily: 'DM Mono, monospace', fontSize: 'clamp(0.85rem, 1.5vw, 1rem)', lineHeight: 1.9, color: isChaos ? '#888' : '#555' }}>
              Bipolar Factory builds AI-driven systems that operate in the real world —
              not in notebooks, not in demos. Workforce surveillance, election integrity
              platforms, retail intelligence, waste management automation.
            </p>
            <p className="mt-6" style={{ fontFamily: 'DM Mono, monospace', fontSize: 'clamp(0.85rem, 1.5vw, 1rem)', lineHeight: 1.9, color: isChaos ? '#888' : '#555' }}>
              We obsess over deployment. A model that runs at 94% accuracy in a Jupyter
              notebook and 61% on an edge device isn't a model — it's a liability. We
              close that gap. Every time.
            </p>

            {/* Domain tags */}
            <div className="mt-10 grid grid-cols-2 gap-3">
              {domains.map((d, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.08 }}
                  className="p-3 group"
                  style={{
                    border: `1px solid ${isChaos ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.07)'}`,
                    background: isChaos ? 'rgba(255,255,255,0.01)' : 'rgba(0,0,0,0.01)',
                  }}
                  data-hover
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span style={{ color: isChaos ? '#ff2d55' : '#0a0a0a', fontSize: '0.75rem' }}>{d.icon}</span>
                    <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.58rem', letterSpacing: '0.15em', color: isChaos ? '#f0ede8' : '#0a0a0a', fontWeight: 500 }}>
                      {d.label}
                    </span>
                  </div>
                  <p style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.6rem', lineHeight: 1.5, color: isChaos ? '#555' : '#aaa' }}>
                    {d.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: principles */}
          <div className="space-y-6">
            {principles.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.6 }}
                className="flex gap-5 group"
              >
                <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.65rem', color: isChaos ? '#ff2d55' : '#ccc', paddingTop: '0.2rem', flexShrink: 0, letterSpacing: '0.1em' }}>
                  {item.num}
                </span>
                <p style={{
                  fontFamily: 'DM Mono, monospace', fontSize: '0.85rem', lineHeight: 1.7,
                  color: isChaos ? '#ddd' : '#333',
                  borderBottom: `1px solid ${isChaos ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'}`,
                  paddingBottom: '1.2rem',
                }}>
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {stats.map((stat, i) => (
            <AnimatedStat key={i} stat={stat} isChaos={isChaos} index={i} />
          ))}
        </motion.div>
      </div>

      {/* Ticker */}
      <div
        className="mt-24 ticker-wrap py-4"
        style={{
          borderTop: `1px solid ${isChaos ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}`,
          borderBottom: `1px solid ${isChaos ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}`,
        }}
      >
        <div className="ticker-inner">
          {[...Array(2)].map((_, i) => (
            <span key={i} className="flex items-center">
              {['COMPUTER VISION', 'EDGE INFERENCE', 'IoT SYSTEMS', 'MODEL OPTIMIZATION', 'REAL-TIME ANALYTICS', 'PRODUCTION AI', 'WORKFORCE INTELLIGENCE', 'ELECTION INTEGRITY'].map((t, j) => (
                <span
                  key={j}
                  style={{
                    fontFamily: 'Syne, sans-serif',
                    fontWeight: 800,
                    fontSize: '0.75rem',
                    letterSpacing: '0.3em',
                    color: isChaos ? (j % 2 === 0 ? '#222' : '#ff2d55') : (j % 2 === 0 ? '#e8e5e0' : '#ccc'),
                    marginRight: '3rem',
                  }}
                >
                  {t}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
