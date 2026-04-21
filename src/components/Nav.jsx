import { motion } from 'framer-motion'
import { useMode } from '../context/ModeContext'

const navLinks = ['HOME', 'ABOUT', 'SYSTEM', 'CONTACT']

export default function Nav({ activeSection, onNav }) {
  const { isChaos, toggle } = useMode()

  const scrollTo = (id) => {
    const el = document.getElementById(id.toLowerCase())
    if (el) el.scrollIntoView({ behavior: 'smooth' })
    if (onNav) onNav(id)
  }

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-40 px-8 py-5 flex items-center justify-between"
      style={{
        backdropFilter: 'blur(20px)',
        background: isChaos
          ? 'rgba(5,5,8,0.85)'
          : 'rgba(240,237,232,0.85)',
        borderBottom: `1px solid ${isChaos ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'}`,
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3" data-hover>
        <div className="relative w-7 h-7 cursor-pointer" onClick={() => scrollTo('home')}>
          <div className="absolute inset-0 border rotate-45" style={{ borderColor: isChaos ? '#ff2d55' : '#0a0a0a' }} />
          <div className="absolute inset-1.5 border" style={{ borderColor: isChaos ? '#00ff88' : '#888' }} />
          <div className="absolute inset-2.5" style={{ background: isChaos ? '#fff' : '#0a0a0a' }} />
        </div>
        <span
          style={{
            fontFamily: 'Syne, sans-serif',
            fontWeight: 900,
            fontSize: '0.85rem',
            letterSpacing: '0.2em',
            color: isChaos ? '#f0ede8' : '#0a0a0a',
          }}
        >
          B/F
        </span>
      </div>

      {/* Nav links */}
      <div className="hidden md:flex items-center gap-8">
        {navLinks.map(link => (
          <button
            key={link}
            data-hover
            onClick={() => scrollTo(link === 'HOME' ? 'home' : link.toLowerCase())}
            className="relative group"
            style={{
              fontFamily: 'DM Mono, monospace',
              fontSize: '0.7rem',
              letterSpacing: '0.15em',
              color: isChaos ? '#666' : '#888',
              background: 'none',
              border: 'none',
              cursor: 'none',
              transition: 'color 0.2s',
            }}
          >
            <span className="group-hover:opacity-100 transition-all duration-200"
              style={{ color: isChaos ? '#f0ede8' : '#0a0a0a' }}>
              {link}
            </span>
            <span
              className="absolute -bottom-1 left-0 h-px w-0 group-hover:w-full transition-all duration-300"
              style={{ background: isChaos ? '#ff2d55' : '#0a0a0a' }}
            />
          </button>
        ))}
      </div>

      {/* Toggle */}
      <motion.button
        data-hover
        onClick={toggle}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        className="relative overflow-hidden px-4 py-2 text-xs tracking-widest transition-all duration-500"
        style={{
          fontFamily: 'DM Mono, monospace',
          fontSize: '0.65rem',
          letterSpacing: '0.15em',
          border: `1px solid ${isChaos ? '#ff2d55' : '#0a0a0a'}`,
          color: isChaos ? '#ff2d55' : '#0a0a0a',
          background: 'transparent',
          cursor: 'none',
        }}
      >
        <motion.span
          key={isChaos ? 'factory' : 'chaos'}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -10, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="flex items-center gap-2"
        >
          <span
            className="inline-block w-1.5 h-1.5 rounded-full"
            style={{ background: isChaos ? '#ff2d55' : '#0a0a0a' }}
          />
          {isChaos ? 'FACTORY MODE' : 'CHAOS MODE'}
        </motion.span>
      </motion.button>
    </motion.nav>
  )
}
