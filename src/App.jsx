import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ModeProvider, useMode } from './context/ModeContext'
import CustomCursor from './components/CustomCursor'
import LoadingScreen from './components/LoadingScreen'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import System from './components/System'
import Contact from './components/Contact'

function AppContent() {
  const { isChaos } = useMode()
  return (
    <motion.div animate={{ opacity: 1 }} initial={{ opacity: 0 }} transition={{ duration: 0.5 }}>
      {isChaos && (
        <div
          className="fixed inset-0 pointer-events-none z-30 opacity-[0.025]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundSize: '256px 256px',
          }}
        />
      )}
      <Nav />
      <main>
        <Hero />
        <About />
        <System />
        <Contact />
      </main>
    </motion.div>
  )
}

export default function App() {
  const [loaded, setLoaded] = useState(false)
  return (
    <ModeProvider>
      <CustomCursor />
      <AnimatePresence>
        {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}
      </AnimatePresence>
      {loaded && <AppContent />}
    </ModeProvider>
  )
}
