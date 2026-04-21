import { useRef, useState, useEffect } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useMode } from '../context/ModeContext'

// ─── GLOBAL PIPELINE ──────────────────────────────────────────────────────────
const globalPipeline = [
  {
    id: 'DATA', label: 'DATA INGEST', desc: 'Camera / IoT / Sensor', color: '#4d9fff',
    tooltip: 'RTSP streams, RFID readers, smart bins,\nweight sensors, GPS telemetry, edge cameras',
  },
  {
    id: 'MODEL', label: 'MODEL LAYER', desc: 'CV / NLP / Anomaly', color: '#b44dff',
    tooltip: 'YOLOv8 detection, EfficientNet classification,\ncrowd density estimation, anomaly scoring',
  },
  {
    id: 'OPT', label: 'OPTIMIZE', desc: 'TensorRT / Quantize', color: '#ff2d55',
    tooltip: 'INT8 quantization via TensorRT — 48ms → 9ms\nONNX export, pruning, batch optimization',
  },
  {
    id: 'DEPLOY', label: 'DEPLOY', desc: 'Edge / Cloud / Hybrid', color: '#ffaa00',
    tooltip: 'NVIDIA Jetson Orin, edge containers,\nDocker registry, cloud sync, OTA updates',
  },
  {
    id: 'OUTPUT', label: 'OUTPUT', desc: 'API / Dashboard / Alert', color: '#00ff88',
    tooltip: 'REST / WebSocket APIs, Grafana dashboards,\nreal-time alerts, HR/ops integrations',
  },
]


// ─── TOOLTIP ─────────────────────────────────────────────────────────────────
function Tooltip({ text, color, children }) {
  const [visible, setVisible] = useState(false)
  return (
    <div
      className="relative"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      {children}
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.97 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="absolute z-50 pointer-events-none"
            style={{
              bottom: 'calc(100% + 10px)',
              left: '50%',
              transform: 'translateX(-50%)',
              whiteSpace: 'pre-line',
              minWidth: '200px',
              maxWidth: '240px',
            }}
          >
            <div
              style={{
                fontFamily: 'DM Mono, monospace',
                fontSize: '0.6rem',
                lineHeight: 1.7,
                letterSpacing: '0.04em',
                padding: '8px 12px',
                background: '#0a0a12',
                border: `1px solid ${color}55`,
                color: '#aaa',
                boxShadow: `0 4px 24px rgba(0,0,0,0.5), 0 0 12px ${color}22`,
              }}
            >
              <div style={{ color, fontSize: '0.55rem', letterSpacing: '0.2em', marginBottom: '4px', fontWeight: 600 }}>
                INFO
              </div>
              {text}
            </div>
            {/* Arrow */}
            <div style={{
              position: 'absolute', bottom: -5, left: '50%', transform: 'translateX(-50%)',
              width: 8, height: 8, background: '#0a0a12',
              border: `1px solid ${color}55`, borderTop: 'none', borderLeft: 'none',
              rotate: '45deg',
            }} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function GlobalPipeline({ isChaos }) {
  const [activeIdx, setActiveIdx] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    const t = setInterval(() => setActiveIdx(i => (i + 1) % globalPipeline.length), 1400)
    return () => clearInterval(t)
  }, [])

  return (
    <div ref={ref} className="w-full overflow-x-auto pb-4">
      <div className="flex items-center min-w-max mx-auto px-4 py-6">
        {globalPipeline.map((step, i) => (
          <div key={step.id} className="flex items-center">
            <Tooltip text={step.tooltip} color={step.color}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12 }}
              className="flex flex-col items-center cursor-pointer"
              onClick={() => setActiveIdx(i)}
              data-hover
            >
              <motion.div
                className="w-20 h-20 flex flex-col items-center justify-center gap-1 relative"
                style={{
                  border: `1px solid ${activeIdx === i ? step.color : isChaos ? '#1c1c24' : '#e0ddd8'}`,
                  background: activeIdx === i
                    ? `${step.color}0f`
                    : isChaos ? '#0c0c12' : '#f8f5f0',
                  transition: 'all 0.3s',
                }}
                animate={activeIdx === i ? {
                  boxShadow: [`0 0 0px ${step.color}00`, `0 0 24px ${step.color}33`, `0 0 0px ${step.color}00`]
                } : { boxShadow: 'none' }}
                transition={{ duration: 1.6, repeat: Infinity }}
              >
                <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.6rem', letterSpacing: '0.15em', color: activeIdx === i ? step.color : isChaos ? '#333' : '#bbb', fontWeight: 600 }}>
                  {step.id}
                </span>
                {activeIdx === i && (
                  <motion.div
                    className="absolute"
                    style={{ inset: -5, border: `1px solid ${step.color}44` }}
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 1.2, repeat: Infinity }}
                  />
                )}
              </motion.div>
              <div className="mt-3 text-center w-20">
                <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.58rem', letterSpacing: '0.1em', color: activeIdx === i ? step.color : isChaos ? '#444' : '#aaa', fontWeight: 600 }}>
                  {step.label}
                </div>
                <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.52rem', color: isChaos ? '#2a2a2a' : '#ccc', marginTop: 2 }}>
                  {step.desc}
                </div>
              </div>
            </motion.div>
            </Tooltip>

            {i < globalPipeline.length - 1 && (
              <div className="relative w-14 h-px mx-2 mt-[-1.8rem]" style={{ background: isChaos ? '#151520' : '#e8e5e0' }}>
                <motion.div
                  className="absolute top-0 left-0 h-full w-4 rounded-full"
                  style={{ background: globalPipeline[i].color }}
                  animate={{ x: ['-100%', '380%'] }}
                  transition={{ duration: 1.4, delay: i * 0.25, repeat: Infinity, ease: 'linear' }}
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── PROJECT MODULES ─────────────────────────────────────────────────────────
const projects = [
  {
    id: 'SYS-001',
    name: 'WORKFORCE TRACKING',
    tagline: 'AI + IoT for real-time workforce intelligence',
    desc: 'Tracks worker presence, movement, and productivity across large facilities using computer vision and IoT sensors. Edge inference for zero-latency alerts.',
    flow: ['CCTV / RFID', 'Detection Model', 'Attendance Engine', 'HR Dashboard'],
    tags: ['COMPUTER VISION', 'IoT', 'EDGE', 'REALTIME'],
    status: 'LIVE',
    metric: '~98%',
    metricLabel: 'detection accuracy',
    color: '#00ff88',
    tech: ['YOLOv8', 'TensorRT', 'MQTT', 'TimescaleDB'],
  },
  {
    id: 'SYS-002',
    name: 'ELECTION SURVEILLANCE',
    tagline: 'Large-scale video analytics for election integrity',
    desc: 'Multi-feed video analytics pipeline monitoring polling stations across hundreds of locations simultaneously. Anomaly detection with <5s alert latency.',
    flow: ['Multi-cam Feed', 'Crowd Analytics', 'Anomaly Detection', 'Control Room'],
    tags: ['LARGE-SCALE', 'VIDEO ANALYTICS', 'ANOMALY', 'MULTI-FEED'],
    status: 'LIVE',
    metric: '500+',
    metricLabel: 'concurrent feeds',
    color: '#4d9fff',
    tech: ['OpenCV', 'DeepStream', 'Kafka', 'GIS'],
  },
  {
    id: 'SYS-003',
    name: 'RETAIL ANALYTICS',
    tagline: 'Computer vision intelligence for retail spaces',
    desc: 'Footfall counting, shelf occupancy detection, customer heatmaps, and checkout queue optimization using in-store cameras with on-device inference.',
    flow: ['In-Store Cameras', 'CV Pipeline', 'Behavior Analysis', 'Retail BI'],
    tags: ['FOOTFALL', 'HEATMAPS', 'CV', 'ON-DEVICE'],
    status: 'BETA',
    metric: '<12ms',
    metricLabel: 'inference latency',
    color: '#ffaa00',
    tech: ['ONNX', 'NVIDIA Jetson', 'PostgreSQL', 'Grafana'],
  },
  {
    id: 'SYS-004',
    name: 'WASTE MANAGEMENT',
    tagline: 'Automated waste classification and fleet routing',
    desc: 'Computer vision classifies waste types at collection points. AI-optimized routing reduces fleet fuel costs. Contamination alerts in real time.',
    flow: ['Smart Bins / Cameras', 'Waste Classifier', 'Route Optimizer', 'Ops Platform'],
    tags: ['CLASSIFICATION', 'ROUTING', 'EDGE AI', 'AUTOMATION'],
    status: 'LIVE',
    metric: '31%',
    metricLabel: 'cost reduction',
    color: '#b44dff',
    tech: ['EfficientNet', 'OR-Tools', 'FastAPI', 'React'],
  },
]

function FlowPill({ label, isLast, isChaos, color }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="px-2.5 py-1" style={{
        fontFamily: 'DM Mono, monospace', fontSize: '0.58rem', letterSpacing: '0.1em',
        color: isChaos ? '#888' : '#666',
        border: `1px solid ${isChaos ? '#1c1c24' : '#e0ddd8'}`,
        background: isChaos ? '#0c0c12' : '#f4f1ec',
        whiteSpace: 'nowrap',
      }}>
        {label}
      </div>
      {!isLast && (
        <span style={{ color: isChaos ? '#333' : '#ccc', fontSize: '0.65rem' }}>→</span>
      )}
    </div>
  )
}

function ProjectModule({ project, isChaos, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })
  const [hovered, setHovered] = useState(false)
  const [expanded, setExpanded] = useState(false)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ y: -3 }}
      className="relative"
      style={{
        border: `1px solid ${hovered
          ? project.color + '55'
          : isChaos ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.08)'}`,
        background: hovered
          ? (isChaos ? project.color + '08' : project.color + '05')
          : 'transparent',
        transition: 'background 0.3s, border-color 0.3s',
      }}
      data-hover
    >
      {/* Color accent bar */}
      <div className="h-px w-full" style={{ background: `linear-gradient(90deg, ${project.color}, transparent)`, opacity: hovered ? 1 : 0.3, transition: 'opacity 0.3s' }} />

      <div className="p-6 md:p-8">
        {/* Header */}
        <div className="flex items-start justify-between mb-5">
          <div>
            <div className="flex items-center gap-3 mb-1.5">
              <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.6rem', letterSpacing: '0.2em', color: isChaos ? '#333' : '#bbb' }}>
                {project.id}
              </span>
              <span className="px-2 py-0.5" style={{
                fontFamily: 'DM Mono, monospace', fontSize: '0.52rem', letterSpacing: '0.15em',
                color: project.color, border: `1px solid ${project.color}44`, background: `${project.color}11`,
              }}>
                {project.status}
              </span>
            </div>
            <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(1rem, 2vw, 1.2rem)', letterSpacing: '0.05em', color: isChaos ? '#f0ede8' : '#0a0a0a' }}>
              {project.name}
            </h3>
            <p style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.68rem', color: isChaos ? '#555' : '#aaa', marginTop: 4, letterSpacing: '0.03em' }}>
              {project.tagline}
            </p>
          </div>
          <div className="text-right flex-shrink-0">
            <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 900, fontSize: '1.8rem', color: project.color, lineHeight: 1 }}>
              {project.metric}
            </div>
            <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.52rem', letterSpacing: '0.1em', color: isChaos ? '#444' : '#bbb', marginTop: 3 }}>
              {project.metricLabel}
            </div>
          </div>
        </div>

        {/* Flow pipeline */}
        <div className="flex flex-wrap items-center gap-1 mb-5">
          {project.flow.map((step, i) => (
            <FlowPill key={i} label={step} isLast={i === project.flow.length - 1} isChaos={isChaos} color={project.color} />
          ))}
        </div>

        <p style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.72rem', lineHeight: 1.75, color: isChaos ? '#666' : '#888', marginBottom: '1rem' }}>
          {project.desc}
        </p>

        {/* Tech stack + tags */}
        <div className="flex flex-wrap gap-2">
          {project.tech.map(t => (
            <span key={t} style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.55rem', letterSpacing: '0.12em', color: project.color, padding: '2px 8px', border: `1px solid ${project.color}33`, background: `${project.color}08` }}>
              {t}
            </span>
          ))}
          {project.tags.map(tag => (
            <span key={tag} style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.55rem', letterSpacing: '0.12em', color: isChaos ? '#444' : '#bbb', padding: '2px 8px', border: `1px solid ${isChaos ? '#1a1a1a' : '#e8e5e0'}` }}>
              {tag}
            </span>
          ))}
        </div>

        {/* Hover arrow */}
        <motion.div
          className="absolute bottom-6 right-6"
          animate={{ x: hovered ? 4 : 0, opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.2 }}
          style={{ color: project.color, fontSize: '1.2rem' }}
        >
          ↗
        </motion.div>
      </div>
    </motion.div>
  )
}

export default function System() {
  const { isChaos } = useMode()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="system"
      className="relative py-32 px-6 md:px-16 overflow-hidden"
      style={{ background: isChaos ? '#050508' : '#f0ede8', transition: 'background 0.8s ease' }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-8 h-px" style={{ background: isChaos ? '#ff2d55' : '#ccc' }} />
            <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.65rem', letterSpacing: '0.3em', color: isChaos ? '#ff2d55' : '#999' }}>
              SYSTEM / DEPLOYED WORK
            </span>
          </div>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 900, fontSize: 'clamp(2.5rem, 8vw, 7rem)', lineHeight: 0.9, letterSpacing: '-0.02em', color: isChaos ? '#f0ede8' : '#0a0a0a' }}>
            SYSTEMS IN
            <br />
            <span style={{ color: 'transparent', WebkitTextStroke: `2px ${isChaos ? '#f0ede8' : '#0a0a0a'}` }}>
              PRODUCTION
            </span>
          </h2>
        </motion.div>

        {/* Global pipeline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mb-16 p-6 md:p-10"
          style={{
            border: `1px solid ${isChaos ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.08)'}`,
            background: isChaos ? 'rgba(255,255,255,0.01)' : 'rgba(0,0,0,0.01)',
          }}
        >
          <div className="flex items-center justify-between mb-2">
            <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.65rem', letterSpacing: '0.2em', color: isChaos ? '#444' : '#bbb' }}>
              END-TO-END SYSTEM ARCHITECTURE
            </span>
            <div className="flex items-center gap-2">
              <motion.div className="w-1.5 h-1.5 rounded-full bg-[#00ff88]"
                animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.5, repeat: Infinity }} />
              <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.6rem', letterSpacing: '0.15em', color: '#00ff88' }}>RUNNING</span>
            </div>
          </div>
          <GlobalPipeline isChaos={isChaos} />
        </motion.div>

        {/* Project modules grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          {projects.map((p, i) => (
            <ProjectModule key={p.id} project={p} isChaos={isChaos} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
