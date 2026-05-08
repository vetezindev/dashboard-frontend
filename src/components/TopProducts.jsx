import { motion } from 'framer-motion'
import { ArrowUpRight, ArrowDownRight } from 'lucide-react'
import { topProducts } from '../data/mockData'

const rankStyles = [
  { bg: 'rgba(250,166,26,0.15)', color: '#faa61a', border: 'rgba(250,166,26,0.25)' },
  { bg: 'rgba(155,157,164,0.12)', color: '#9b9da4', border: 'rgba(155,157,164,0.2)' },
  { bg: 'rgba(180,83,9,0.12)', color: '#b45309', border: 'rgba(180,83,9,0.2)' },
]

export default function TopProducts() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="noise-overlay"
      style={{
        background: 'var(--bg-surface)',
        border: '1px solid var(--border-subtle)',
        borderRadius: '10px',
        padding: '20px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.05), transparent)', pointerEvents: 'none' }} />

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
        <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--text-primary)' }}>
          Top Produtos
        </h3>
        <button
          className="btn-ghost"
          style={{ padding: '4px 10px', fontSize: 'var(--text-2xs)', display: 'flex', alignItems: 'center', gap: 4 }}
        >
          Ver todos <ArrowUpRight size={11} />
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
        {topProducts.map((p, i) => {
          const rs = rankStyles[i] || { bg: 'rgba(255,255,255,0.05)', color: 'var(--text-muted)', border: 'var(--border-default)' }
          const isUp = p.trend === 'up'
          return (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.35 + i * 0.06 }}
              className="list-item"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '8px 10px',
                borderRadius: '6px',
                cursor: 'pointer',
              }}
            >
              <div
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: '4px',
                  background: rs.bg,
                  border: `1px solid ${rs.border}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '10px',
                  fontWeight: 700,
                  color: rs.color,
                  flexShrink: 0,
                  fontFamily: 'Sora, sans-serif',
                }}
              >
                {i + 1}
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: 'var(--text-xs)', fontWeight: 500, color: 'var(--text-primary)', lineHeight: 1.3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {p.name}
                </p>
                <p style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)', lineHeight: 1.3, marginTop: 1 }}>
                  {p.users.toLocaleString()} usuários
                </p>
              </div>

              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                <p className="font-display" style={{ fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.3 }}>
                  {p.revenue}
                </p>
                <p style={{ fontSize: 'var(--text-2xs)', color: isUp ? '#57f287' : '#f87171', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 2, marginTop: 1 }}>
                  {isUp ? <ArrowUpRight size={9} /> : <ArrowDownRight size={9} />}
                  {p.growth}
                </p>
              </div>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}
