import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const logs = [
  '> Initializing Bipolar Factory OS...',
  '> Loading computer vision modules... [WORKFORCE, RETAIL, ELECTION]',
  '> Calibrating edge inference pipelines...',
  '> TensorRT runtime: READY  |  ONNX runtime: READY',
  '> IoT telemetry bridge: CONNECTED',
  '> Optimizing models for deployment...',
  '> All systems nominal. Pipelines active.',
  '> Bipolar Factory — online.',
]

export default function LoadingScreen({ onComplete }) {
  const [visibleLogs, setVisibleLogs] = useState([])
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    let i = 0
    const interval = setInterval(() => {
      if (i < logs.length) {
        setVisibleLogs(prev => [...prev, logs[i]])
        setProgress(Math.round(((i + 1) / logs.length) * 100))
        i++
      } else {
        clearInterval(interval)
        setTimeout(() => {
          setDone(true)
          setTimeout(onComplete, 600)
        }, 400)
      }
    }, 280)
    return () => clearInterval(interval)
  }, [onComplete])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center"
          style={{ background: '#050508' }}
        >
          {/* Scanlines */}
          <div className="absolute inset-0 scanline-overlay pointer-events-none" />

          {/* Center content */}
          <div className="relative z-10 w-full max-w-xl px-8">
            {/* Logo mark */}
            <div className="mb-10 flex items-center gap-4">
              <div className="relative w-12 h-12">
                <div className="absolute inset-0 border border-[#ff2d55] rotate-45" />
                <div className="absolute inset-2 border border-[#00ff88]" />
                <div className="absolute inset-4 bg-white" />
              </div>
              <div>
                <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 900, fontSize: '1.2rem', letterSpacing: '0.2em', color: '#f0ede8' }}>
                  BIPOLAR
                </div>
                <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.7rem', letterSpacing: '0.4em', color: '#555' }}>
                  FACTORY
                </div>
              </div>
            </div>

            {/* Terminal logs */}
            <div className="space-y-1 mb-8 min-h-[200px]">
              {visibleLogs.map((log, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2 }}
                  style={{
                    fontFamily: 'DM Mono, monospace',
                    fontSize: '0.75rem',
                    color: i === visibleLogs.length - 1 ? '#00ff88' : '#444',
                    letterSpacing: '0.05em',
                  }}
                  className={i === visibleLogs.length - 1 && visibleLogs.length < logs.length ? 'terminal-cursor' : ''}
                >
                  {log}
                </motion.div>
              ))}
            </div>

            {/* Progress bar */}
            <div className="w-full h-px bg-[#111] relative overflow-hidden">
              <motion.div
                className="absolute left-0 top-0 h-full"
                style={{ background: 'linear-gradient(90deg, #ff2d55, #4d9fff, #00ff88)' }}
                initial={{ width: '0%' }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
            <div className="flex justify-between mt-2">
              <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.65rem', color: '#333', letterSpacing: '0.1em' }}>
                BOOT SEQUENCE
              </span>
              <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.65rem', color: '#ff2d55', letterSpacing: '0.1em' }}>
                {progress}%
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
