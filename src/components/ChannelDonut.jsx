import { motion } from 'framer-motion'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import { channelData } from '../data/mockData'

const palette = ['#5865f2', '#4752c4', '#7289da', '#3a3f8f']

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{
      background: 'var(--bg-overlay)',
      border: '1px solid var(--border-default)',
      borderRadius: '8px',
      padding: '8px 12px',
      boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ width: 6, height: 6, borderRadius: 2, background: payload[0].payload.color }} />
        <span style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--text-primary)' }}>{payload[0].name}</span>
        <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginLeft: 4 }}>{payload[0].value}%</span>
      </div>
    </div>
  )
}

export default function ChannelDonut() {
  const dataWithColors = channelData.map((d, i) => ({ ...d, color: palette[i] }))

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.28, duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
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

      <div style={{ marginBottom: '16px' }}>
        <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--text-primary)', marginBottom: 3 }}>
          Canais de Aquisição
        </h3>
        <p style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)' }}>Distribuição de tráfego</p>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <div style={{ position: 'relative', flexShrink: 0 }}>
          <ResponsiveContainer width={100} height={100}>
            <PieChart>
              <Pie data={dataWithColors} cx="50%" cy="50%" innerRadius={32} outerRadius={46} paddingAngle={2} dataKey="value" strokeWidth={0}>
                {dataWithColors.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
            <span className="font-display" style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1 }}>4</span>
            <span style={{ fontSize: '9px', color: 'var(--text-muted)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>canais</span>
          </div>
        </div>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
          {dataWithColors.map((d, i) => (
            <motion.div
              key={d.name}
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.35 + i * 0.07 }}
              style={{ display: 'flex', alignItems: 'center', gap: 8 }}
            >
              <div style={{ width: 5, height: 5, borderRadius: 1, background: d.color, flexShrink: 0 }} />
              <span style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-secondary)', flex: 1 }}>{d.name}</span>
              <div style={{ width: 48, height: 3, background: 'rgba(255,255,255,0.06)', borderRadius: 2, overflow: 'hidden' }}>
                <motion.div
                  style={{ height: '100%', background: d.color, borderRadius: 2 }}
                  initial={{ width: 0 }}
                  animate={{ width: `${d.value}%` }}
                  transition={{ delay: 0.4 + i * 0.08, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
                />
              </div>
              <span className="font-display" style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-primary)', width: 28, textAlign: 'right' }}>
                {d.value}%
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
