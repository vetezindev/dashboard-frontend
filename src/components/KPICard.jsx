import { motion } from 'framer-motion'
import { ArrowUpRight, ArrowDownRight } from 'lucide-react'

function Sparkline({ data, color }) {
  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min || 1
  const W = 64, H = 24
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * W
    const y = H - ((v - min) / range) * (H - 2) - 1
    return `${x},${y}`
  }).join(' ')
  const lastX = W
  const lastY = H - ((data[data.length - 1] - min) / range) * (H - 2) - 1

  return (
    <svg width={W} height={H} style={{ overflow: 'visible', flexShrink: 0 }}>
      <polyline
        points={pts}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.7"
      />
      <circle cx={lastX} cy={lastY} r="2" fill={color} />
    </svg>
  )
}

const cardVariants = ['sparkline', 'ring', 'bar', 'sparkline']

function RingProgress({ value, color }) {
  const r = 18, circ = 2 * Math.PI * r
  const offset = circ * (1 - value / 100)
  return (
    <svg width={44} height={44} style={{ flexShrink: 0 }}>
      <circle cx={22} cy={22} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={3} />
      <motion.circle
        cx={22} cy={22} r={r}
        fill="none"
        stroke={color}
        strokeWidth={3}
        strokeLinecap="round"
        strokeDasharray={circ}
        initial={{ strokeDashoffset: circ }}
        animate={{ strokeDashoffset: offset }}
        transition={{ delay: 0.5, duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        style={{ transformOrigin: '22px 22px', transform: 'rotate(-90deg)' }}
      />
      <text x={22} y={26} textAnchor="middle" fill={color} fontSize="9" fontWeight="700" fontFamily="Sora, sans-serif">
        {value}%
      </text>
    </svg>
  )
}

function HBar({ value, color }) {
  return (
    <div style={{ width: 64, flexShrink: 0 }}>
      <div style={{ height: 3, background: 'rgba(255,255,255,0.06)', borderRadius: 2, overflow: 'hidden' }}>
        <motion.div
          style={{ height: '100%', background: color, borderRadius: 2 }}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ delay: 0.4, duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
        />
      </div>
      <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.3)', marginTop: 4, textAlign: 'right', fontFamily: 'Sora, sans-serif' }}>
        {value}%
      </p>
    </div>
  )
}

export default function KPICard({ data, index }) {
  const isPositive = data.trend === 'up' || data.trend === 'down-good'
  const variant = cardVariants[index % cardVariants.length]

  const match = data.value.match(/^([^\d]*)(\d[\d,.]+)(.*)$/)
  const prefix = match?.[1] || ''
  const number = match?.[2] || data.value
  const suffix = match?.[3] || ''

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 + index * 0.07, duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="relative overflow-hidden noise-overlay"
      style={{
        background: 'var(--bg-surface)',
        border: '1px solid var(--border-subtle)',
        borderRadius: '10px',
        padding: '18px 18px 16px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.35)',
        cursor: 'default',
      }}
      whileHover={{
        borderColor: `${data.color}30`,
        boxShadow: `0 2px 12px rgba(0,0,0,0.4), 0 0 0 1px ${data.color}15`,
      }}
    >
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 1,
        background: `linear-gradient(90deg, transparent, ${data.color}40, transparent)`,
        pointerEvents: 'none',
      }} />

      <p className="label" style={{ marginBottom: '12px' }}>{data.label}</p>

      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '2px' }}>
          {prefix && (
            <span className="font-display" style={{ fontSize: '18px', fontWeight: 600, color: 'var(--text-muted)', lineHeight: 1 }}>
              {prefix}
            </span>
          )}
          <span className="font-display" style={{ fontSize: '28px', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1, letterSpacing: '-0.03em' }}>
            {number}
          </span>
          {suffix && (
            <span className="font-display" style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-muted)', lineHeight: 1, marginLeft: '1px' }}>
              {suffix}
            </span>
          )}
        </div>

        {variant === 'sparkline' && <Sparkline data={data.sparkline} color={data.color} />}
        {variant === 'ring'      && <RingProgress value={Math.round(data.sparkline[data.sparkline.length - 1])} color={data.color} />}
        {variant === 'bar'       && <HBar value={Math.round(data.sparkline[data.sparkline.length - 1])} color={data.color} />}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
        <span
          className="badge"
          style={{
            background: isPositive ? 'rgba(59,165,92,0.12)' : 'rgba(237,66,69,0.12)',
            color: isPositive ? '#57f287' : '#f87171',
            borderColor: isPositive ? 'rgba(59,165,92,0.2)' : 'rgba(237,66,69,0.2)',
          }}
        >
          {isPositive
            ? <ArrowUpRight size={9} strokeWidth={2.5} />
            : <ArrowDownRight size={9} strokeWidth={2.5} />
          }
          {data.change}
        </span>
        <span style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)' }}>
          vs mês anterior
        </span>
      </div>
    </motion.div>
  )
}
