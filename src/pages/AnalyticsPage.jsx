import { motion } from 'framer-motion'
import {
  AreaChart, Area, LineChart, Line, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'recharts'
import GlassCard from '../components/GlassCard'
import { Eye, MousePointer, Clock, TrendingUp, ArrowUpRight } from 'lucide-react'

const pageViewsData = [
  { hour: '00h', views: 1200, unique: 800 },
  { hour: '02h', views: 800,  unique: 500 },
  { hour: '04h', views: 600,  unique: 400 },
  { hour: '06h', views: 1800, unique: 1200 },
  { hour: '08h', views: 4200, unique: 2800 },
  { hour: '10h', views: 6800, unique: 4500 },
  { hour: '12h', views: 7200, unique: 4800 },
  { hour: '14h', views: 6500, unique: 4200 },
  { hour: '16h', views: 7800, unique: 5100 },
  { hour: '18h', views: 8200, unique: 5400 },
  { hour: '20h', views: 6200, unique: 4100 },
  { hour: '22h', views: 3800, unique: 2500 },
]

const retentionData = [
  { week: 'S1', d1: 100, d7: 68, d30: 42 },
  { week: 'S2', d1: 100, d7: 71, d30: 45 },
  { week: 'S3', d1: 100, d7: 65, d30: 39 },
  { week: 'S4', d1: 100, d7: 74, d30: 48 },
  { week: 'S5', d1: 100, d7: 78, d30: 52 },
  { week: 'S6', d1: 100, d7: 80, d30: 55 },
]

const deviceData = [
  { name: 'Desktop', value: 52 },
  { name: 'Mobile',  value: 36 },
  { name: 'Tablet',  value: 12 },
]

const topPages = [
  { page: '/dashboard',  views: 24820, bounce: '18%', time: '4m 32s' },
  { page: '/analytics',  views: 18340, bounce: '22%', time: '3m 15s' },
  { page: '/products',   views: 14200, bounce: '31%', time: '2m 48s' },
  { page: '/pricing',    views: 11800, bounce: '45%', time: '1m 52s' },
  { page: '/blog',       views: 9400,  bounce: '62%', time: '2m 10s' },
]

const TT = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{ background: 'var(--bg-overlay)', border: '1px solid var(--border-default)', borderRadius: 8, padding: '10px 14px', boxShadow: '0 8px 24px rgba(0,0,0,0.5)' }}>
      <p style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)', marginBottom: 8, letterSpacing: '0.06em', textTransform: 'uppercase' }}>{label}</p>
      {payload.map(e => (
        <div key={e.name} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
          <div style={{ width: 6, height: 6, borderRadius: 2, background: e.color || e.stroke, flexShrink: 0 }} />
          <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>{e.name}</span>
          <span style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--text-primary)', marginLeft: 'auto', paddingLeft: 16, fontFamily: 'Sora, sans-serif' }}>{e.value?.toLocaleString()}</span>
        </div>
      ))}
    </div>
  )
}

const metrics = [
  { label: 'Page Views',    value: '2.4M',   change: '+22%', icon: Eye,         color: 'var(--accent)' },
  { label: 'Sessões Únicas',value: '1.1M',   change: '+18%', icon: TrendingUp,  color: '#3ba55c' },
  { label: 'Taxa de Clique',value: '8.4%',   change: '+3.2%',icon: MousePointer,color: '#faa61a' },
  { label: 'Tempo Médio',   value: '3m 42s', change: '+0:28',icon: Clock,       color: '#4f8ef7' },
]

export default function AnalyticsPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>

      {/* Métricas */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr 1fr 1fr', gap: '12px' }}>
        {metrics.map((m, i) => {
          const Icon = m.icon
          return (
            <GlassCard key={m.label} delay={i * 0.07}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 14 }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: `${m.color}15`, border: `1px solid ${m.color}25`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={14} style={{ color: m.color }} />
                </div>
                <span className="badge badge-ok">{m.change}</span>
              </div>
              <p className="font-display" style={{ fontSize: '22px', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: 1 }}>{m.value}</p>
              <p className="label" style={{ marginTop: 6 }}>{m.label}</p>
            </GlassCard>
          )
        })}
      </div>

      {/* Gráfico de views */}
      <GlassCard delay={0.25}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 20 }}>
          <div>
            <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--text-primary)', marginBottom: 3 }}>Visualizações por Hora</h3>
            <p style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)' }}>Hoje — tráfego em tempo real</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <motion.div style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--ok)' }} animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 2, repeat: Infinity }} />
            <span style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Ao vivo</span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={pageViewsData} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
            <defs>
              <linearGradient id="gV" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#5865f2" stopOpacity={0.2} />
                <stop offset="100%" stopColor="#5865f2" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gU" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3ba55c" stopOpacity={0.15} />
                <stop offset="100%" stopColor="#3ba55c" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="2 4" stroke="rgba(255,255,255,0.04)" vertical={false} />
            <XAxis dataKey="hour" tick={{ fill: 'var(--text-muted)', fontSize: 11, fontFamily: 'DM Sans, sans-serif' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11, fontFamily: 'DM Sans, sans-serif' }} axisLine={false} tickLine={false} tickFormatter={v => `${(v/1000).toFixed(0)}k`} />
            <Tooltip content={<TT />} cursor={{ stroke: 'rgba(255,255,255,0.06)' }} />
            <Area type="monotone" dataKey="views" stroke="#5865f2" strokeWidth={1.5} fill="url(#gV)" dot={false} activeDot={{ r: 3, fill: '#5865f2', stroke: 'var(--bg-surface)', strokeWidth: 2 }} />
            <Area type="monotone" dataKey="unique" stroke="#3ba55c" strokeWidth={1.5} fill="url(#gU)" dot={false} activeDot={{ r: 3, fill: '#3ba55c', stroke: 'var(--bg-surface)', strokeWidth: 2 }} />
          </AreaChart>
        </ResponsiveContainer>
      </GlassCard>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '12px' }}>
        {/* Retenção */}
        <GlassCard delay={0.3}>
          <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--text-primary)', marginBottom: 3 }}>Retenção de Usuários</h3>
          <p style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)', marginBottom: 16 }}>D1 / D7 / D30</p>
          <ResponsiveContainer width="100%" height={160}>
            <LineChart data={retentionData} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
              <CartesianGrid strokeDasharray="2 4" stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="week" tick={{ fill: 'var(--text-muted)', fontSize: 11, fontFamily: 'DM Sans, sans-serif' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11, fontFamily: 'DM Sans, sans-serif' }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} />
              <Tooltip content={<TT />} cursor={{ stroke: 'rgba(255,255,255,0.06)' }} />
              <Line type="monotone" dataKey="d1"  stroke="#5865f2" strokeWidth={1.5} dot={false} />
              <Line type="monotone" dataKey="d7"  stroke="#3ba55c" strokeWidth={1.5} dot={false} />
              <Line type="monotone" dataKey="d30" stroke="#faa61a" strokeWidth={1.5} dot={false} strokeDasharray="4 2" />
            </LineChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', gap: 14, marginTop: 10 }}>
            {[{ l: 'Dia 1', c: '#5865f2' }, { l: 'Dia 7', c: '#3ba55c' }, { l: 'Dia 30', c: '#faa61a' }].map(d => (
              <div key={d.l} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <div style={{ width: 8, height: 3, borderRadius: 1, background: d.c }} />
                <span style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)' }}>{d.l}</span>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Top páginas */}
        <GlassCard delay={0.35}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <div>
              <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--text-primary)', marginBottom: 3 }}>Top Páginas</h3>
              <p style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)' }}>Mais acessadas hoje</p>
            </div>
            <button className="btn-ghost" style={{ padding: '4px 10px', fontSize: 'var(--text-2xs)', display: 'flex', alignItems: 'center', gap: 4 }}>
              Ver todas <ArrowUpRight size={11} />
            </button>
          </div>

          {/* Header da tabela */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 60px 50px 60px', gap: 8, padding: '0 10px 8px', borderBottom: '1px solid var(--border-subtle)' }}>
            {['Página', 'Views', 'Bounce', 'Tempo'].map(h => (
              <span key={h} className="label">{h}</span>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 1, marginTop: 4 }}>
            {topPages.map((p, i) => (
              <motion.div
                key={p.page}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.06 }}
                className="list-item"
                style={{ display: 'grid', gridTemplateColumns: '1fr 60px 50px 60px', gap: 8, padding: '7px 10px', borderRadius: 6, cursor: 'pointer' }}
              >
                <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', fontFamily: 'monospace', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.page}</span>
                <span className="font-display" style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--text-primary)' }}>{p.views.toLocaleString()}</span>
                <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{p.bounce}</span>
                <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{p.time}</span>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Dispositivos */}
      <GlassCard delay={0.4}>
        <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--text-primary)', marginBottom: 16 }}>Dispositivos</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
          {deviceData.map((d, i) => (
            <motion.div
              key={d.name}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.45 + i * 0.08 }}
              style={{ padding: '16px', borderRadius: 8, background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)', textAlign: 'center' }}
            >
              <div className="font-display" style={{ fontSize: '28px', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.03em', lineHeight: 1 }}>{d.value}<span style={{ fontSize: '16px', fontWeight: 500, color: 'var(--text-muted)' }}>%</span></div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginTop: 6, marginBottom: 10 }}>{d.name}</div>
              <div style={{ height: 3, background: 'rgba(255,255,255,0.06)', borderRadius: 2, overflow: 'hidden' }}>
                <motion.div style={{ height: '100%', background: 'var(--accent)', borderRadius: 2 }} initial={{ width: 0 }} animate={{ width: `${d.value}%` }} transition={{ delay: 0.55 + i * 0.1, duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }} />
              </div>
            </motion.div>
          ))}
        </div>
      </GlassCard>
    </div>
  )
}
