import { motion } from 'framer-motion'
import KPICard from '../components/KPICard'
import RevenueChart from '../components/RevenueChart'
import TrafficChart from '../components/TrafficChart'
import ChannelDonut from '../components/ChannelDonut'
import TopProducts from '../components/TopProducts'
import ActivityFeed from '../components/ActivityFeed'
import GlobeWidget from '../components/GlobeWidget'
import { kpiData } from '../data/mockData'

export default function OverviewPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1fr', gap: '12px' }}>
        {kpiData.map((kpi, i) => (
          <KPICard key={kpi.label} data={kpi} index={i} />
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: '12px' }}>
        <RevenueChart />
        <TrafficChart />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr 1fr', gap: '12px' }}>
        <ChannelDonut />
        <TopProducts />
        <ActivityFeed />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '12px' }}>
        <GlobeWidget />
        <GoalsCard />
      </div>
    </div>
  )
}

function GoalsCard() {
  const goals = [
    { label: 'Receita',        current: 82, target: '$1.5M', color: 'var(--accent)' },
    { label: 'Novos Usuários', current: 67, target: '100K',  color: '#3ba55c' },
    { label: 'NPS Score',      current: 91, target: '90',    color: '#faa61a' },
    { label: 'Uptime',         current: 99, target: '99.9%', color: '#4f8ef7' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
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

      <div style={{ marginBottom: '18px' }}>
        <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--text-primary)', marginBottom: 3 }}>
          Metas Q2 2026
        </h3>
        <p style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)' }}>
          Progresso até 30 Jun
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {goals.map((g, i) => (
          <motion.div
            key={g.label}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.45 + i * 0.07 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
              <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', fontWeight: 400 }}>
                {g.label}
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)' }}>
                  meta {g.target}
                </span>
                <span className="font-display" style={{ fontSize: '13px', fontWeight: 700, color: g.color }}>
                  {g.current}%
                </span>
              </div>
            </div>
            <div style={{ height: 3, background: 'rgba(255,255,255,0.06)', borderRadius: 2, overflow: 'hidden' }}>
              <motion.div
                style={{ height: '100%', background: g.color, borderRadius: 2 }}
                initial={{ width: 0 }}
                animate={{ width: `${g.current}%` }}
                transition={{ delay: 0.5 + i * 0.08, duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
