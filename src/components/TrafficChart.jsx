import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { trafficData } from '../data/mockData'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{
      background: 'var(--bg-overlay)',
      border: '1px solid var(--border-default)',
      borderRadius: '8px',
      padding: '10px 14px',
      boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
    }}>
      <p style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)', marginBottom: 8, letterSpacing: '0.06em', textTransform: 'uppercase' }}>{label}</p>
      {payload.map(e => (
        <div key={e.name} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
          <div style={{ width: 6, height: 6, borderRadius: 2, background: e.fill, flexShrink: 0 }} />
          <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>{e.name === 'users' ? 'Usuários' : 'Sessões'}</span>
          <span style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--text-primary)', marginLeft: 'auto', paddingLeft: 16, fontFamily: 'Sora, sans-serif' }}>
            {(e.value / 1000).toFixed(1)}k
          </span>
        </div>
      ))}
    </div>
  )
}

export default function TrafficChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.25, duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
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
          Tráfego Semanal
        </h3>
        <p style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)' }}>Usuários e sessões</p>
      </div>

      {/* Legenda discreta */}
      <div style={{ display: 'flex', gap: 14, marginBottom: 14 }}>
        {[{ label: 'Usuários', color: '#5865f2' }, { label: 'Sessões', color: '#3ba55c' }].map(l => (
          <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <div style={{ width: 8, height: 3, borderRadius: 1, background: l.color }} />
            <span style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)' }}>{l.label}</span>
          </div>
        ))}
      </div>

      <ResponsiveContainer width="100%" height={160}>
        <BarChart data={trafficData} barGap={3} margin={{ top: 0, right: 0, left: -24, bottom: 0 }}>
          <XAxis dataKey="day" tick={{ fill: 'var(--text-muted)', fontSize: 11, fontFamily: 'DM Sans, sans-serif' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11, fontFamily: 'DM Sans, sans-serif' }} axisLine={false} tickLine={false} tickFormatter={v => `${(v/1000).toFixed(0)}k`} />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.02)' }} />
          <Bar dataKey="users" radius={[3, 3, 0, 0]} maxBarSize={16}>
            {trafficData.map((_, i) => (
              <Cell key={i} fill={`rgba(88,101,242,${0.35 + (i / trafficData.length) * 0.55})`} />
            ))}
          </Bar>
          <Bar dataKey="sessions" radius={[3, 3, 0, 0]} maxBarSize={16}>
            {trafficData.map((_, i) => (
              <Cell key={i} fill={`rgba(59,165,92,${0.35 + (i / trafficData.length) * 0.55})`} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  )
}
