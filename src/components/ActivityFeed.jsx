import { motion } from 'framer-motion'
import { recentActivity } from '../data/mockData'

export default function ActivityFeed() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35, duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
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
          Atividade Recente
        </h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <motion.div
            style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--ok)' }}
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <span style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)', letterSpacing: '0.04em' }}>
            AO VIVO
          </span>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
        {recentActivity.map((item, i) => (
          <motion.div
            key={item.user}
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + i * 0.06 }}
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
              className="avatar"
              style={{
                width: 28,
                height: 28,
                background: `${item.color}20`,
                border: `1px solid ${item.color}30`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '10px',
                fontWeight: 700,
                color: item.color,
                flexShrink: 0,
              }}
            >
              {item.avatar}
            </div>

            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ fontSize: 'var(--text-xs)', fontWeight: 500, color: 'var(--text-primary)', lineHeight: 1.3 }}>
                {item.user}
              </p>
              <p style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)', lineHeight: 1.3, marginTop: 1 }}>
                {item.action}
              </p>
            </div>

            <span style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)', flexShrink: 0 }}>
              {item.time}
            </span>
          </motion.div>
        ))}
      </div>

      <motion.button
        className="btn-ghost"
        style={{ width: '100%', justifyContent: 'center', marginTop: '12px', fontSize: 'var(--text-xs)' }}
        whileHover={{ background: 'var(--bg-elevated)' }}
        whileTap={{ scale: 0.98 }}
      >
        Ver todo histórico
      </motion.button>
    </motion.div>
  )
}
