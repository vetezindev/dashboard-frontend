import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import GlassCard from '../components/GlassCard'
import { Plus, Play, Pause, BarChart2, Mail, MessageSquare, Globe, Megaphone, Target, Eye, MousePointer, TrendingUp } from 'lucide-react'

const campaigns = [
  {
    id: 1, name: 'Black Friday 2026', type: 'Email', status: 'active',
    sent: 48200, opened: 18900, clicked: 4200, converted: 842,
    budget: '$2,400', spent: '$1,820', roi: '+340%',
    color: '#6366f1', icon: Mail, startDate: '01 Nov', endDate: '30 Nov',
    progress: 76,
  },
  {
    id: 2, name: 'Product Launch — Pro v2', type: 'Multi-canal', status: 'active',
    sent: 22400, opened: 9800, clicked: 2100, converted: 380,
    budget: '$5,000', spent: '$3,200', roi: '+180%',
    color: '#a855f7', icon: Megaphone, startDate: '15 Out', endDate: '15 Nov',
    progress: 64,
  },
  {
    id: 3, name: 'Reativação de Churns', type: 'Email', status: 'paused',
    sent: 8400, opened: 2100, clicked: 380, converted: 42,
    budget: '$800', spent: '$420', roi: '+52%',
    color: '#f97316', icon: Mail, startDate: '01 Out', endDate: '31 Out',
    progress: 52,
  },
  {
    id: 4, name: 'Google Ads — Awareness', type: 'Paid', status: 'active',
    sent: 120000, opened: 8400, clicked: 3200, converted: 210,
    budget: '$8,000', spent: '$5,600', roi: '+95%',
    color: '#06b6d4', icon: Globe, startDate: '01 Nov', endDate: '30 Nov',
    progress: 70,
  },
  {
    id: 5, name: 'Onboarding Sequence', type: 'Email', status: 'active',
    sent: 5200, opened: 4100, clicked: 2800, converted: 1920,
    budget: '$0', spent: '$0', roi: '+∞',
    color: '#10b981', icon: MessageSquare, startDate: 'Sempre', endDate: 'Sempre',
    progress: 100,
  },
]

const funnelData = [
  { stage: 'Alcance', value: 204200, color: '#6366f1' },
  { stage: 'Abertos', value: 43300, color: '#a855f7' },
  { stage: 'Cliques', value: 12680, color: '#06b6d4' },
  { stage: 'Conversões', value: 3394, color: '#10b981' },
]

const statusConfig = {
  active: { label: 'Ativo', bg: 'rgba(16,185,129,0.12)', color: '#34d399', border: 'rgba(16,185,129,0.2)' },
  paused: { label: 'Pausado', bg: 'rgba(249,115,22,0.12)', color: '#fb923c', border: 'rgba(249,115,22,0.2)' },
  draft: { label: 'Rascunho', bg: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.4)', border: 'rgba(255,255,255,0.1)' },
}

export default function CampaignsPage() {
  const [activeFilter, setActiveFilter] = useState('all')

  const filtered = campaigns.filter(c => activeFilter === 'all' || c.status === activeFilter)

  return (
    <div className="space-y-4">
      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Campanhas Ativas', value: '4', icon: Target, color: '#6366f1' },
          { label: 'Alcance Total', value: '204K', icon: Eye, color: '#a855f7' },
          { label: 'Taxa de Clique', value: '6.2%', icon: MousePointer, color: '#06b6d4' },
          { label: 'ROI Médio', value: '+166%', icon: TrendingUp, color: '#10b981' },
        ].map((s, i) => {
          const Icon = s.icon
          return (
            <GlassCard key={s.label} delay={i * 0.08}>
              <div className="flex items-start justify-between mb-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: `${s.color}20`, border: `1px solid ${s.color}30` }}>
                  <Icon size={16} style={{ color: s.color }} />
                </div>
              </div>
              <p className="text-white text-2xl font-bold">{s.value}</p>
              <p className="text-white/40 text-xs mt-1">{s.label}</p>
            </GlassCard>
          )
        })}
      </div>

      {/* Funnel */}
      <GlassCard delay={0.3}>
        <h3 className="text-white font-semibold mb-1">Funil de Conversão</h3>
        <p className="text-white/40 text-sm mb-6">Todas as campanhas combinadas</p>
        <div className="space-y-3">
          {funnelData.map((f, i) => {
            const pct = Math.round((f.value / funnelData[0].value) * 100)
            return (
              <motion.div
                key={f.stage}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35 + i * 0.08 }}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-white/60 text-sm">{f.stage}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-white/30 text-xs">{pct}%</span>
                    <span className="text-white font-semibold text-sm">{f.value.toLocaleString()}</span>
                  </div>
                </div>
                <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: `linear-gradient(90deg, ${f.color}, ${f.color}80)` }}
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ delay: 0.4 + i * 0.1, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </motion.div>
            )
          })}
        </div>
      </GlassCard>

      {/* Campaigns list */}
      <div>
        <div className="flex items-center gap-3 mb-4">
          <div className="flex gap-1 p-1 rounded-xl" style={{ background: 'rgba(255,255,255,0.04)' }}>
            {['all', 'active', 'paused'].map(f => (
              <motion.button
                key={f}
                onClick={() => setActiveFilter(f)}
                className="px-3 py-1.5 rounded-lg text-xs font-medium"
                style={{
                  background: activeFilter === f ? 'linear-gradient(135deg, #6366f1, #a855f7)' : 'transparent',
                  color: activeFilter === f ? '#fff' : 'rgba(255,255,255,0.4)',
                }}
                whileTap={{ scale: 0.95 }}
              >
                {f === 'all' ? 'Todas' : f === 'active' ? 'Ativas' : 'Pausadas'}
              </motion.button>
            ))}
          </div>
          <motion.button
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white ml-auto"
            style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}
            whileHover={{ scale: 1.03, boxShadow: '0 0 20px rgba(99,102,241,0.4)' }}
            whileTap={{ scale: 0.97 }}
          >
            <Plus size={15} />
            Nova campanha
          </motion.button>
        </div>

        <div className="space-y-3">
          <AnimatePresence>
            {filtered.map((c, i) => {
              const Icon = c.icon
              const st = statusConfig[c.status]
              return (
                <motion.div
                  key={c.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ delay: i * 0.08 }}
                  className="rounded-2xl p-5 relative overflow-hidden"
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
                  whileHover={{ border: `1px solid ${c.color}25` }}
                >
                  <div className="absolute top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${c.color}40, transparent)` }} />

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${c.color}20`, border: `1px solid ${c.color}30` }}>
                      <Icon size={18} style={{ color: c.color }} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-1">
                        <h4 className="text-white font-semibold">{c.name}</h4>
                        <span className="text-xs font-semibold px-2 py-0.5 rounded-lg" style={{ background: st.bg, color: st.color, border: `1px solid ${st.border}` }}>
                          {st.label}
                        </span>
                        <span className="text-white/30 text-xs">{c.type}</span>
                      </div>

                      {/* Progress bar */}
                      <div className="flex items-center gap-3 mb-4">
                        <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
                          <motion.div
                            className="h-full rounded-full"
                            style={{ background: `linear-gradient(90deg, ${c.color}, ${c.color}80)` }}
                            initial={{ width: 0 }}
                            animate={{ width: `${c.progress}%` }}
                            transition={{ delay: 0.3 + i * 0.1, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                          />
                        </div>
                        <span className="text-white/40 text-xs">{c.progress}%</span>
                        <span className="text-white/30 text-xs">{c.startDate} → {c.endDate}</span>
                      </div>

                      {/* Metrics */}
                      <div className="grid grid-cols-6 gap-4">
                        {[
                          { label: 'Enviados', value: c.sent.toLocaleString() },
                          { label: 'Abertos', value: c.opened.toLocaleString() },
                          { label: 'Cliques', value: c.clicked.toLocaleString() },
                          { label: 'Conversões', value: c.converted.toLocaleString() },
                          { label: 'Budget', value: c.budget },
                          { label: 'ROI', value: c.roi, highlight: true },
                        ].map(m => (
                          <div key={m.label}>
                            <p className="text-white/30 text-xs mb-0.5">{m.label}</p>
                            <p className="text-sm font-semibold" style={{ color: m.highlight ? '#34d399' : '#fff' }}>{m.value}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 flex-shrink-0">
                      <motion.button
                        className="w-8 h-8 rounded-xl flex items-center justify-center"
                        style={{ background: c.status === 'active' ? 'rgba(249,115,22,0.15)' : 'rgba(16,185,129,0.15)', color: c.status === 'active' ? '#fb923c' : '#34d399' }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        {c.status === 'active' ? <Pause size={14} /> : <Play size={14} />}
                      </motion.button>
                      <motion.button
                        className="w-8 h-8 rounded-xl flex items-center justify-center"
                        style={{ background: 'rgba(99,102,241,0.15)', color: '#818cf8' }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <BarChart2 size={14} />
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
