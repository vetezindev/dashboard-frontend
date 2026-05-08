import { motion } from 'framer-motion'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from 'recharts'
import { revenueData } from '../data/mockData'
import { useState } from 'react'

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
      <p style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)', marginBottom: 8, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
        {label}
      </p>
      {payload.map(e => (
        <div key={e.name} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
          <div style={{ width: 6, height: 6, borderRadius: 2, background: e.stroke, flexShrink: 0 }} />
          <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', textTransform: 'capitalize' }}>{e.name}</span>
          <span style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--text-primary)', marginLeft: 'auto', paddingLeft: 16, fontFamily: 'Sora, sans-serif' }}>
            ${(e.value / 1000).toFixed(0)}k
          </span>
        </div>
      ))}
    </div>
  )
}

const periods = ['3M', '6M', '1A', 'Tudo']
const sliceMap = { '3M': 9, '6M': 6, '1A': 0, 'Tudo': 0 }

export default function RevenueChart() {
  const [period, setPeriod] = useState('1A')
  const data = revenueData.slice(sliceMap[period])

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="noise-overlay"
      style={{
        background: 'var(--bg-surface)',
        border: '1px solid var(--border-subtle)',
        borderRadius: '10px',
        padding: '20px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.35)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.05), transparent)', pointerEvents: 'none' }} />

      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '20px' }}>
        <div>
          <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--text-primary)', marginBottom: 3 }}>
            Receita Mensal
          </h3>
          <p style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)' }}>
            Receita, despesas e lucro
          </p>
        </div>
        <div style={{ display: 'flex', gap: 2, padding: '3px', background: 'var(--bg-elevated)', borderRadius: '6px', border: '1px solid var(--border-subtle)' }}>
          {periods.map(p => (
            <motion.button
              key={p}
              onClick={() => setPeriod(p)}
              style={{
                padding: '4px 10px',
                borderRadius: '4px',
                fontSize: 'var(--text-2xs)',
                fontWeight: period === p ? 600 : 400,
                background: period === p ? 'var(--accent)' : 'transparent',
                color: period === p ? '#fff' : 'var(--text-muted)',
                border: 'none',
                cursor: 'pointer',
                letterSpacing: '0.02em',
                transition: 'all 0.12s ease',
              }}
              whileTap={{ scale: 0.96 }}
            >
              {p}
            </motion.button>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', gap: 24, marginBottom: 20 }}>
        {[
          { label: 'Receita', value: '$1.06M', color: 'var(--accent)' },
          { label: 'Despesas', value: '$497K', color: 'var(--text-muted)' },
          { label: 'Lucro', value: '$562K', color: '#3ba55c' },
        ].map(s => (
          <div key={s.label}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 2 }}>
              <div style={{ width: 5, height: 5, borderRadius: 1, background: s.color }} />
              <span style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)', letterSpacing: '0.04em', textTransform: 'uppercase' }}>{s.label}</span>
            </div>
            <span className="font-display" style={{ fontSize: '18px', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
              {s.value}
            </span>
          </div>
        ))}
      </div>

      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={data} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
          <defs>
            <linearGradient id="gRev" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#5865f2" stopOpacity={0.2} />
              <stop offset="100%" stopColor="#5865f2" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gExp" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#9b9da4" stopOpacity={0.1} />
              <stop offset="100%" stopColor="#9b9da4" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gPro" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3ba55c" stopOpacity={0.15} />
              <stop offset="100%" stopColor="#3ba55c" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="2 4" stroke="rgba(255,255,255,0.04)" vertical={false} />
          <XAxis dataKey="month" tick={{ fill: 'var(--text-muted)', fontSize: 11, fontFamily: 'DM Sans, sans-serif' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11, fontFamily: 'DM Sans, sans-serif' }} axisLine={false} tickLine={false} tickFormatter={v => `${v/1000}k`} />
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(255,255,255,0.06)', strokeWidth: 1 }} />
          <Area type="monotone" dataKey="revenue" stroke="#5865f2" strokeWidth={1.5} fill="url(#gRev)" dot={false} activeDot={{ r: 3, fill: '#5865f2', stroke: 'var(--bg-surface)', strokeWidth: 2 }} />
          <Area type="monotone" dataKey="expenses" stroke="#5c5e66" strokeWidth={1.5} fill="url(#gExp)" dot={false} activeDot={{ r: 3, fill: '#5c5e66', stroke: 'var(--bg-surface)', strokeWidth: 2 }} />
          <Area type="monotone" dataKey="profit" stroke="#3ba55c" strokeWidth={1.5} fill="url(#gPro)" dot={false} activeDot={{ r: 3, fill: '#3ba55c', stroke: 'var(--bg-surface)', strokeWidth: 2 }} />
        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  )
}
