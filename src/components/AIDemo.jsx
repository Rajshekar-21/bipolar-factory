import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useMode } from '../context/ModeContext'

// ─── SCENARIOS ───────────────────────────────────────────────────────────────
const scenarios = {
  workforce: {
    trigger: ['workforce', 'employee', 'attendance', 'factory floor', 'worker', 'rfid'],
    steps: [
      { type: 'analysis', text: '> classifying input... WORKFORCE INTELLIGENCE' },
      { type: 'process', text: '> ingesting CCTV + IoT / RFID sensor feeds...' },
      { type: 'process', text: '> running YOLOv8 person-detection @ 7.3ms/frame [TensorRT]' },
      { type: 'process', text: '> cross-referencing visual bounding box ↔ RFID signal... confidence: 99.1%' },
      { type: 'output', text: '> 47 workers on-site  |  3 anomalies flagged  |  compliance: 94.2%' },
      { type: 'output', text: '> alert dispatched → HR dashboard  [latency: 1.2s]  ✓ done' },
    ],
  },
  election: {
    trigger: ['election', 'surveillance', 'polling', 'crowd', 'vote', 'monitor'],
    steps: [
      { type: 'analysis', text: '> classifying input... ELECTION SURVEILLANCE' },
      { type: 'process', text: '> ingesting 512 concurrent RTSP camera streams...' },
      { type: 'process', text: '> initializing DeepStream pipeline... crowd density model: ACTIVE' },
      { type: 'process', text: '> running anomaly detection... alert threshold: 0.82' },
      { type: 'output', text: '> 510 feeds nominal  |  anomaly @ booth #114, #287  |  latency: 3.8s' },
      { type: 'output', text: '> ops team notified  |  evidence clips archived  ✓ done' },
    ],
  },
  retail: {
    trigger: ['retail', 'store', 'shelf', 'customer', 'footfall', 'queue', 'heatmap'],
    steps: [
      { type: 'analysis', text: '> classifying input... RETAIL ANALYTICS' },
      { type: 'process', text: '> loading ONNX model on Jetson Orin... [INT8 quantized]' },
      { type: 'process', text: '> counting footfall... generating customer heatmap...' },
      { type: 'process', text: '> clustering dwell zones... queue depth estimation running...' },
      { type: 'output', text: '> footfall: 1,240  |  hotspot: Aisle 3  |  checkout avg wait: 2.1min' },
      { type: 'output', text: '> restock alert: Zone B  |  inference latency: 11.8ms  ✓ done' },
    ],
  },
  waste: {
    trigger: ['waste', 'bin', 'garbage', 'route', 'recycl', 'fleet', 'collection'],
    steps: [
      { type: 'analysis', text: '> classifying input... WASTE MANAGEMENT' },
      { type: 'process', text: '> running EfficientNet classifier on bin images...' },
      { type: 'process', text: '> waste types detected: MIXED  RECYCLABLE  ORGANIC' },
      { type: 'process', text: '> OR-Tools route optimizer: 12 vehicles, 340 stops, traffic layer...' },
      { type: 'output', text: '> route optimized  |  fuel saving: 31% vs baseline  |  ETA 07:42' },
      { type: 'output', text: '> 4 contamination alerts flagged → ops dashboard  ✓ done' },
    ],
  },
  model: {
    trigger: ['model', 'deploy', 'inference', 'latency', 'optimize', 'edge', 'quantiz', 'tensorrt'],
    steps: [
      { type: 'analysis', text: '> classifying input... MODEL DEPLOYMENT' },
      { type: 'process', text: '> profiling model... FP32 baseline latency: 48ms' },
      { type: 'process', text: '> applying INT8 quantization via TensorRT...' },
      { type: 'process', text: '> post-quant accuracy delta: -0.3%  |  new latency: 9.2ms  ↑ 420%' },
      { type: 'output', text: '> docker image built  |  target: Jetson Orin  |  pushing to edge registry...' },
      { type: 'output', text: '> deployment complete  |  rollout: 12 edge nodes  ✓ done' },
    ],
  },
  default: {
    steps: [
      { type: 'analysis', text: '> input received. routing through BF inference engine...' },
      { type: 'process', text: '> dual-mode processing: logic layer ↔ adaptive reasoning... converging' },
      { type: 'output', text: '> we build AI that ships. try: workforce / election / retail / waste / model' },
    ],
  },
}

function classify(input) {
  const lower = input.toLowerCase()
  for (const [key, val] of Object.entries(scenarios)) {
    if (key === 'default') continue
    if (val.trigger.some(t => lower.includes(t))) return val
  }
  return scenarios.default
}

const suggestions = [
  'workforce tracking',
  'election surveillance',
  'retail analytics',
  'waste management',
  'model deployment',
]

// ─── TYPEWRITER LOG LINE ──────────────────────────────────────────────────────
function TypewriterLine({ text, color, prefix, prefixColor, onDone }) {
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    let i = 0
    // Slight initial delay so the row appears before text starts
    const startDelay = setTimeout(() => {
      const interval = setInterval(() => {
        i++
        setDisplayed(text.slice(0, i))
        if (i >= text.length) {
          clearInterval(interval)
          setDone(true)
          if (onDone) onDone()
        }
      }, 18) // ~18ms per char ≈ fast but visible
      return () => clearInterval(interval)
    }, 60)
    return () => clearTimeout(startDelay)
  }, [text, onDone])

  return (
    <motion.div
      initial={{ opacity: 0, x: -6 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.15 }}
      className="flex gap-3"
    >
      <span style={{
        fontFamily: 'DM Mono, monospace', fontSize: '0.58rem', letterSpacing: '0.08em',
        color: prefixColor, flexShrink: 0, paddingTop: 2, minWidth: '78px',
      }}>
        {prefix}
      </span>
      <span style={{
        fontFamily: 'DM Mono, monospace', fontSize: '0.7rem', lineHeight: 1.65, color,
      }}>
        {displayed}
        {!done && (
          <span style={{ animation: 'blink 0.8s step-end infinite', opacity: 1 }}>▋</span>
        )}
      </span>
    </motion.div>
  )
}

// ─── MAIN COMPONENT ───────────────────────────────────────────────────────────
export default function AIDemo() {
  const { isChaos } = useMode()
  const [input, setInput] = useState('')
  const [logs, setLogs] = useState([])       // { type, text, revealed: bool }
  const [running, setRunning] = useState(false)
  const [revealIdx, setRevealIdx] = useState(-1)  // which log index is currently typing
  const logsRef = useRef(null)
  const queueRef = useRef([])
  const runningRef = useRef(false)

  const typeColors = {
    user:     isChaos ? '#4d9fff'  : '#0a0a0a',
    analysis: isChaos ? '#b44dff'  : '#777',
    process:  isChaos ? '#ffaa00'  : '#555',
    output:   isChaos ? '#00ff88'  : '#1a8a4a',
  }
  const typePrefixes = {
    user:     '> INPUT  ',
    analysis: '  CLASSIFY',
    process:  '  PROCESS ',
    output:   '  OUTPUT  ',
  }

  // Drain the queue one step at a time, waiting for each typewriter to finish
  const drainQueue = useCallback(() => {
    if (queueRef.current.length === 0) {
      setRunning(false)
      runningRef.current = false
      setRevealIdx(-1)
      return
    }
    const next = queueRef.current.shift()
    // Add log entry (not yet revealed = typewriter pending)
    setLogs(prev => {
      const updated = [...prev, { ...next, id: Date.now() + Math.random() }]
      setRevealIdx(updated.length - 1)
      return updated
    })
  }, [])

  const run = useCallback((customInput) => {
    const text = (customInput ?? input).trim()
    if (!text || runningRef.current) return
    const scenario = classify(text)

    // Push user line immediately (no typewriter for user input)
    setLogs(prev => [...prev, { type: 'user', text, id: Date.now(), instant: true }])
    setInput('')
    setRunning(true)
    runningRef.current = true

    // Build queue with staggered delays baked in
    queueRef.current = scenario.steps.map((s, i) => ({
      ...s,
      delay: 380 + i * 120 + Math.random() * 120,
    }))

    // Kick off first step after a short pause
    setTimeout(drainQueue, 400)
  }, [input, drainQueue])

  // When a TypewriterLine finishes, pause briefly then reveal the next queued line
  const onLineDone = useCallback((delay = 320) => {
    setTimeout(drainQueue, delay)
  }, [drainQueue])

  useEffect(() => {
    if (logsRef.current) logsRef.current.scrollTop = logsRef.current.scrollHeight
  }, [logs])

  // Clear logs helper
  const clearLogs = () => {
    if (running) return
    setLogs([])
    setRevealIdx(-1)
  }

  return (
    <div
      className="relative overflow-hidden"
      style={{
        border: `1px solid ${isChaos ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.1)'}`,
        background: isChaos ? '#07070b' : '#faf8f5',
      }}
    >
      {/* Terminal header */}
      <div
        className="flex items-center justify-between px-5 py-3"
        style={{
          borderBottom: `1px solid ${isChaos ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}`,
          background: isChaos ? '#0a0a0f' : '#f0ede8',
        }}
      >
        <div className="flex items-center gap-3">
          {/* Traffic lights — red clears the log */}
          <motion.div
            className="w-2.5 h-2.5 rounded-full cursor-pointer"
            style={{ background: '#ff2d55', opacity: 0.85 }}
            whileHover={{ scale: 1.3, opacity: 1 }}
            whileTap={{ scale: 0.9 }}
            onClick={clearLogs}
            title="Clear"
            data-hover
          />
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#ffaa00', opacity: 0.7 }} />
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#00ff88', opacity: 0.7 }} />
          <span style={{
            fontFamily: 'DM Mono, monospace', fontSize: '0.58rem',
            letterSpacing: '0.2em', color: isChaos ? '#444' : '#bbb', marginLeft: '0.5rem',
          }}>
            BF_INFERENCE_SHELL — v2.1.0
          </span>
        </div>
        <div className="flex items-center gap-2">
          <motion.div
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: running ? '#ffaa00' : '#00ff88' }}
            animate={{ opacity: running ? [1, 0.2, 1] : 1 }}
            transition={{ duration: 0.55, repeat: running ? Infinity : 0 }}
          />
          <span style={{
            fontFamily: 'DM Mono, monospace', fontSize: '0.55rem',
            letterSpacing: '0.1em', color: running ? '#ffaa00' : '#00ff88',
            transition: 'color 0.3s',
          }}>
            {running ? 'PROCESSING' : 'READY'}
          </span>
        </div>
      </div>

      {/* Log output area */}
      <div
        ref={logsRef}
        className="p-5 space-y-2.5 overflow-y-auto"
        style={{ minHeight: '220px', maxHeight: '300px' }}
      >
        {logs.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
            style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.68rem', color: isChaos ? '#252530' : '#d0ccc6', lineHeight: 2 }}
          >
            {'// Bipolar Factory inference shell'}<br />
            {'// Click a system below or type your own query'}
          </motion.div>
        )}

        {logs.map((log, i) => {
          const isTyping = i === revealIdx
          const isInstant = log.instant || log.type === 'user'
          const textColor = log.type === 'user'
            ? (isChaos ? '#f0ede8' : '#0a0a0a')
            : (isChaos ? (typeColors[log.type]) : (typeColors[log.type]))

          if (isInstant) {
            return (
              <motion.div key={log.id} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.15 }} className="flex gap-3">
                <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.58rem', letterSpacing: '0.08em', color: typeColors[log.type], flexShrink: 0, paddingTop: 2, minWidth: '78px' }}>
                  {typePrefixes[log.type]}
                </span>
                <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.7rem', lineHeight: 1.65, color: textColor }}>
                  {log.text}
                </span>
              </motion.div>
            )
          }

          return (
            <TypewriterLine
              key={log.id}
              text={log.text}
              color={textColor}
              prefix={typePrefixes[log.type]}
              prefixColor={typeColors[log.type]}
              onDone={isTyping ? () => onLineDone(log.delay ?? 320) : undefined}
            />
          )
        })}

        {/* Blinking cursor when actively running but no typewriter yet */}
        {running && revealIdx === -1 && (
          <motion.div className="flex gap-3" animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 0.9, repeat: Infinity }}>
            <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.58rem', color: isChaos ? '#2a2a2a' : '#ddd', minWidth: '78px' }}>{'  ROUTE  '}</span>
            <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.7rem', color: isChaos ? '#333' : '#ccc' }}>routing input...</span>
          </motion.div>
        )}
      </div>

      {/* Suggestion chips — always visible, dim when running */}
      <div
        className="px-5 pb-3 flex flex-wrap gap-2"
        style={{
          borderTop: `1px solid ${isChaos ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)'}`,
          paddingTop: '0.75rem',
          opacity: running ? 0.4 : 1,
          transition: 'opacity 0.3s',
          pointerEvents: running ? 'none' : 'auto',
        }}
      >
        {suggestions.map((s, i) => (
          <motion.button
            key={i}
            onClick={() => run(s)}
            data-hover
            whileHover={{ scale: 1.04, borderColor: isChaos ? '#ff2d55' : '#0a0a0a' }}
            whileTap={{ scale: 0.97 }}
            className="px-3 py-1.5"
            style={{
              fontFamily: 'DM Mono, monospace', fontSize: '0.58rem', letterSpacing: '0.05em',
              color: isChaos ? '#555' : '#999', cursor: 'none',
              border: `1px solid ${isChaos ? '#1a1a1a' : '#e0ddd8'}`,
              background: 'transparent',
              transition: 'color 0.2s, border-color 0.2s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.color = isChaos ? '#f0ede8' : '#0a0a0a'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.color = isChaos ? '#555' : '#999'
            }}
          >
            {s}
          </motion.button>
        ))}
      </div>

      {/* Input row */}
      <div
        className="flex items-center gap-3 px-5 py-4"
        style={{ borderTop: `1px solid ${isChaos ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}` }}
      >
        <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.8rem', color: isChaos ? '#ff2d55' : '#bbb', flexShrink: 0 }}>$</span>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && run()}
          placeholder="type a system query..."
          className="flex-1 bg-transparent outline-none"
          style={{
            fontFamily: 'DM Mono, monospace', fontSize: '0.75rem',
            color: isChaos ? '#f0ede8' : '#0a0a0a', letterSpacing: '0.04em', cursor: 'none',
          }}
        />
        <motion.button
          onClick={() => run()}
          disabled={running || !input.trim()}
          data-hover
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-4 py-1.5 disabled:opacity-30 transition-opacity"
          style={{
            fontFamily: 'DM Mono, monospace', fontSize: '0.6rem', letterSpacing: '0.15em',
            background: isChaos ? '#ff2d55' : '#0a0a0a',
            color: isChaos ? '#050508' : '#f0ede8',
            border: 'none', cursor: 'none',
          }}
        >
          RUN
        </motion.button>
      </div>
    </div>
  )
}
