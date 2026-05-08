import { motion } from 'framer-motion'

const regions = [
  { name: 'América do Norte', value: '34%', x: '22%', y: '35%', size: 10 },
  { name: 'Europa',           value: '28%', x: '48%', y: '28%', size: 8  },
  { name: 'Ásia-Pacífico',   value: '24%', x: '72%', y: '38%', size: 8  },
  { name: 'América Latina',  value: '8%',  x: '30%', y: '62%', size: 5  },
  { name: 'África',          value: '6%',  x: '52%', y: '55%', size: 5  },
]

export default function GlobeWidget() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.38, duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="noise-overlay"
      style={{
        background: 'var(--bg-surface)',
        border: '1px solid var(--border-subtle)',
        borderRadius: '10px',
        padding: '20px',
        gridColumn: 'span 2',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.05), transparent)', pointerEvents: 'none' }} />

      <div style={{
        position: 'absolute', inset: 0, opacity: 0.03,
        backgroundImage: 'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)',
        backgroundSize: '32px 32px',
        pointerEvents: 'none',
      }} />

      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '16px', position: 'relative' }}>
        <div>
          <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--text-primary)', marginBottom: 3 }}>
            Alcance Global
          </h3>
          <p style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)' }}>Receita por região</p>
        </div>
        <span className="badge badge-info">5 regiões</span>
      </div>

      <div style={{ position: 'relative', height: 120, marginBottom: 16 }}>
        {regions.map((r, i) => (
          <motion.div
            key={r.name}
            style={{ position: 'absolute', left: r.x, top: r.y, transform: 'translate(-50%, -50%)' }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.45 + i * 0.08, type: 'spring', stiffness: 300, damping: 20 }}
          >
            <motion.div
              style={{
                position: 'absolute',
                inset: -r.size,
                borderRadius: '50%',
                border: '1px solid rgba(88,101,242,0.3)',
              }}
              animate={{ scale: [1, 1.8, 1], opacity: [0.4, 0, 0.4] }}
              transition={{ duration: 3, repeat: Infinity, delay: i * 0.7 }}
            />
            <motion.div
              style={{
                width: r.size,
                height: r.size,
                borderRadius: '50%',
                background: 'var(--accent)',
                boxShadow: '0 0 8px rgba(88,101,242,0.6)',
                cursor: 'pointer',
              }}
              whileHover={{ scale: 1.6 }}
            />
            <div style={{
              position: 'absolute',
              top: '100%',
              left: '50%',
              transform: 'translateX(-50%)',
              marginTop: 4,
              fontSize: '10px',
              fontWeight: 700,
              color: 'var(--accent)',
              whiteSpace: 'nowrap',
              fontFamily: 'Sora, sans-serif',
            }}>
              {r.value}
            </div>
          </motion.div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 0, borderTop: '1px solid var(--border-subtle)', paddingTop: 14 }}>
        {regions.map((r, i) => (
          <motion.div
            key={r.name}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 + i * 0.06 }}
            style={{
              flex: 1,
              textAlign: 'center',
              borderRight: i < regions.length - 1 ? '1px solid var(--border-subtle)' : 'none',
              padding: '0 8px',
            }}
          >
            <div className="font-display" style={{ fontSize: '15px', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
              {r.value}
            </div>
            <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: 2, lineHeight: 1.3 }}>
              {r.name}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
