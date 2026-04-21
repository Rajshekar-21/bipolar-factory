import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { useMode } from '../context/ModeContext'
import AIDemo from './AIDemo'

const links = [
  { label: 'EMAIL', value: 'hello@bipolarfactory.io' },
  { label: 'LINKEDIN', value: 'linkedin.com/company/bipolarfactory' },
  { label: 'GITHUB', value: 'github.com/bipolarfactory' },
]

export default function Contact() {
  const { isChaos } = useMode()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 3000)
  }

  return (
    <section
      id="contact"
      className="relative py-32 px-6 md:px-16 overflow-hidden"
      style={{
        background: isChaos ? '#07070b' : '#faf8f5',
        transition: 'background 0.8s ease',
      }}
    >
      {isChaos && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute bottom-0 right-0 w-px h-full opacity-10" style={{ background: 'linear-gradient(to top, #ff2d55, transparent)' }} />
          <div className="absolute top-0 left-1/3 w-px h-full opacity-5" style={{ background: 'linear-gradient(to bottom, #4d9fff, transparent)' }} />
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
            <span
              style={{
                fontFamily: 'DM Mono, monospace',
                fontSize: '0.65rem',
                letterSpacing: '0.3em',
                color: isChaos ? '#ff2d55' : '#999',
              }}
            >
              CONTACT / CONNECT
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
            LET'S BUILD
            <br />
            <span style={{ color: 'transparent', WebkitTextStroke: `2px ${isChaos ? '#f0ede8' : '#0a0a0a'}` }}>
              SOMETHING
            </span>
            <br />
            THAT SHIPS.
          </h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Left: form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              {[
                { name: 'name', label: 'YOUR NAME', placeholder: 'John Doe' },
                { name: 'email', label: 'EMAIL', placeholder: 'you@domain.io' },
              ].map(field => (
                <div key={field.name}>
                  <label
                    style={{
                      fontFamily: 'DM Mono, monospace',
                      fontSize: '0.6rem',
                      letterSpacing: '0.2em',
                      color: isChaos ? '#444' : '#bbb',
                      display: 'block',
                      marginBottom: '0.5rem',
                    }}
                  >
                    {field.label}
                  </label>
                  <input
                    type={field.name === 'email' ? 'email' : 'text'}
                    value={form[field.name]}
                    onChange={e => setForm(f => ({ ...f, [field.name]: e.target.value }))}
                    placeholder={field.placeholder}
                    required
                    className="w-full bg-transparent outline-none py-3 px-4 transition-all duration-200"
                    style={{
                      fontFamily: 'DM Mono, monospace',
                      fontSize: '0.8rem',
                      color: isChaos ? '#f0ede8' : '#0a0a0a',
                      border: `1px solid ${isChaos ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.12)'}`,
                      cursor: 'none',
                    }}
                    onFocus={e => {
                      e.target.style.borderColor = isChaos ? '#ff2d55' : '#0a0a0a'
                    }}
                    onBlur={e => {
                      e.target.style.borderColor = isChaos ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.12)'
                    }}
                  />
                </div>
              ))}

              <div>
                <label
                  style={{
                    fontFamily: 'DM Mono, monospace',
                    fontSize: '0.6rem',
                    letterSpacing: '0.2em',
                    color: isChaos ? '#444' : '#bbb',
                    display: 'block',
                    marginBottom: '0.5rem',
                  }}
                >
                  MESSAGE / BRIEF
                </label>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                  placeholder="Describe your system challenge..."
                  required
                  className="w-full bg-transparent outline-none py-3 px-4 resize-none transition-all duration-200"
                  style={{
                    fontFamily: 'DM Mono, monospace',
                    fontSize: '0.8rem',
                    color: isChaos ? '#f0ede8' : '#0a0a0a',
                    border: `1px solid ${isChaos ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.12)'}`,
                    cursor: 'none',
                  }}
                  onFocus={e => { e.target.style.borderColor = isChaos ? '#ff2d55' : '#0a0a0a' }}
                  onBlur={e => { e.target.style.borderColor = isChaos ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.12)' }}
                />
              </div>

              <motion.button
                data-hover
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 transition-all duration-300"
                style={{
                  fontFamily: 'DM Mono, monospace',
                  fontSize: '0.7rem',
                  letterSpacing: '0.25em',
                  background: sent ? '#00ff88' : (isChaos ? '#f0ede8' : '#0a0a0a'),
                  color: sent ? '#050508' : (isChaos ? '#050508' : '#f0ede8'),
                  border: 'none',
                  cursor: 'none',
                }}
              >
                {sent ? '✓ TRANSMISSION RECEIVED' : 'SEND TRANSMISSION'}
              </motion.button>
            </form>
          </motion.div>

          {/* Right: links + demo */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="space-y-8"
          >
            {/* Links */}
            <div className="space-y-0">
              {links.map((link, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="flex items-center justify-between py-4 group cursor-pointer"
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2 }}
                  style={{
                    borderBottom: `1px solid ${isChaos ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.06)'}`,
                  }}
                  data-hover
                >
                  <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.6rem', letterSpacing: '0.2em', color: isChaos ? '#555' : '#bbb' }}>
                    {link.label}
                  </span>
                  <span
                    className="transition-all duration-200 group-hover:translate-x-1"
                    style={{
                      fontFamily: 'DM Mono, monospace',
                      fontSize: '0.75rem',
                      color: isChaos ? '#888' : '#555',
                      letterSpacing: '0.05em',
                    }}
                  >
                    {link.value} ↗
                  </span>
                </motion.div>
              ))}
            </div>

            {/* AI Demo shortcut */}
            <div>
              <div
                style={{
                  fontFamily: 'DM Mono, monospace',
                  fontSize: '0.6rem',
                  letterSpacing: '0.2em',
                  color: isChaos ? '#444' : '#bbb',
                  marginBottom: '0.75rem',
                }}
              >
                // LIVE DEMO — TRY THE SYSTEM
              </div>
              <AIDemo />
            </div>
          </motion.div>
        </motion.div>

        {/* Footer */}
        <div
          className="mt-24 pt-8 flex flex-wrap items-center justify-between gap-4"
          style={{ borderTop: `1px solid ${isChaos ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.06)'}` }}
        >
          <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.6rem', letterSpacing: '0.15em', color: isChaos ? '#333' : '#ccc' }}>
            © 2025 BIPOLAR FACTORY — ALL SYSTEMS RUNNING
          </span>
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-[#00ff88]" />
            <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.6rem', letterSpacing: '0.15em', color: isChaos ? '#333' : '#ccc' }}>
              SYSTEMS NOMINAL
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
