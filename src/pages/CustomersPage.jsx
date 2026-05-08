import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import GlassCard from '../components/GlassCard'
import { Search, Filter, UserPlus, TrendingUp, TrendingDown, Star, MoreHorizontal, Mail, Phone } from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const customers = [
  { id: 1, name: 'Sarah Chen', email: 'sarah@techcorp.io', plan: 'Enterprise', mrr: '$2,400', status: 'active', joined: 'Jan 2025', avatar: 'SC', color: '#6366f1', score: 98, growth: '+12%' },
  { id: 2, name: 'Marcus Webb', email: 'marcus@startup.co', plan: 'Pro', mrr: '$480', status: 'active', joined: 'Mar 2025', avatar: 'MW', color: '#a855f7', score: 87, growth: '+8%' },
  { id: 3, name: 'Priya Sharma', email: 'priya@devstudio.in', plan: 'Pro', mrr: '$480', status: 'active', joined: 'Feb 2025', avatar: 'PS', color: '#ec4899', score: 92, growth: '+21%' },
  { id: 4, name: 'James Liu', email: 'james@agency.com', plan: 'Starter', mrr: '$99', status: 'at-risk', joined: 'Apr 2025', avatar: 'JL', color: '#f97316', score: 34, growth: '-5%' },
  { id: 5, name: 'Ana Rodrigues', email: 'ana@vetezin.dev', plan: 'Enterprise', mrr: '$2,400', status: 'active', joined: 'Dec 2024', avatar: 'AR', color: '#10b981', score: 95, growth: '+18%' },
  { id: 6, name: 'Tom Fischer', email: 'tom@design.de', plan: 'Pro', mrr: '$480', status: 'churned', joined: 'May 2025', avatar: 'TF', color: '#ef4444', score: 12, growth: '-100%' },
  { id: 7, name: 'Yuki Tanaka', email: 'yuki@labs.jp', plan: 'Enterprise', mrr: '$2,400', status: 'active', joined: 'Nov 2024', avatar: 'YT', color: '#06b6d4', score: 91, growth: '+14%' },
  { id: 8, name: 'Carlos Mendes', email: 'carlos@br.dev', plan: 'Starter', mrr: '$99', status: 'active', joined: 'Jun 2025', avatar: 'CM', color: '#84cc16', score: 76, growth: '+3%' },
]

const growthData = [
  { month: 'Jan', new: 420, churned: 38 },
  { month: 'Fev', new: 580, churned: 42 },
  { month: 'Mar', new: 510, churned: 35 },
  { month: 'Abr', new: 740, churned: 48 },
  { month: 'Mai', new: 890, churned: 52 },
  { month: 'Jun', new: 1020, churned: 44 },
]

const statusConfig = {
  active: { label: 'Ativo', bg: 'rgba(16,185,129,0.12)', color: '#34d399', border: 'rgba(16,185,129,0.2)' },
  'at-risk': { label: 'Em risco', bg: 'rgba(249,115,22,0.12)', color: '#fb923c', border: 'rgba(249,115,22,0.2)' },
  churned: { label: 'Cancelou', bg: 'rgba(239,68,68,0.12)', color: '#f87171', border: 'rgba(239,68,68,0.2)' },
}

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div className="rounded-xl p-3 text-xs" style={{ background: 'rgba(10,10,25,0.95)', border: '1px solid rgba(255,255,255,0.1)' }}>
        <p className="text-white/50 mb-2">{label}</p>
        {payload.map(e => (
          <div key={e.name} className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full" style={{ background: e.stroke }} />
            <span className="text-white/60">{e.name === 'new' ? 'Novos' : 'Cancelamentos'}</span>
            <span className="text-white font-semibold ml-2">{e.value}</span>
          </div>
        ))}
      </div>
    )
  }
  return null
}

export default function CustomersPage() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')

  const filtered = customers.filter(c => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'all' || c.status === filter
    return matchSearch && matchFilter
  })

  return (
    <div className="space-y-4">
      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Total Clientes', value: '8,291', change: '+12%', color: '#6366f1' },
          { label: 'Ativos', value: '7,842', change: '+14%', color: '#10b981' },
          { label: 'Em Risco', value: '312', change: '-8%', color: '#f97316' },
          { label: 'MRR Total', value: '$48.2K', change: '+18%', color: '#a855f7' },
        ].map((s, i) => (
          <GlassCard key={s.label} delay={i * 0.08}>
            <p className="text-white/40 text-xs uppercase tracking-wider mb-3">{s.label}</p>
            <p className="text-white text-2xl font-bold">{s.value}</p>
            <span className="text-xs font-semibold mt-2 inline-block px-2 py-0.5 rounded-lg" style={{ background: 'rgba(16,185,129,0.12)', color: '#34d399', border: '1px solid rgba(16,185,129,0.2)' }}>
              {s.change}
            </span>
          </GlassCard>
        ))}
      </div>

      {/* Growth chart */}
      <GlassCard delay={0.3}>
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="text-white font-semibold">Crescimento de Clientes</h3>
            <p className="text-white/40 text-sm mt-0.5">Novos vs. cancelamentos</p>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={160}>
          <AreaChart data={growthData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="gNew" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gChurned" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
            <XAxis dataKey="month" tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(255,255,255,0.08)' }} />
            <Area type="monotone" dataKey="new" stroke="#10b981" strokeWidth={2} fill="url(#gNew)" dot={false} />
            <Area type="monotone" dataKey="churned" stroke="#ef4444" strokeWidth={2} fill="url(#gChurned)" dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </GlassCard>

      {/* Customer table */}
      <GlassCard delay={0.4}>
        {/* Toolbar */}
        <div className="flex items-center gap-3 mb-5">
          <div className="relative flex-1 max-w-xs">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
            <input
              type="text"
              placeholder="Buscar cliente..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-8 pr-4 py-2 rounded-xl text-sm outline-none"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', color: '#fff', caretColor: '#818cf8' }}
            />
          </div>
          <div className="flex gap-1 p-1 rounded-xl" style={{ background: 'rgba(255,255,255,0.04)' }}>
            {['all', 'active', 'at-risk', 'churned'].map(f => (
              <motion.button
                key={f}
                onClick={() => setFilter(f)}
                className="px-3 py-1.5 rounded-lg text-xs font-medium capitalize"
                style={{
                  background: filter === f ? 'linear-gradient(135deg, #6366f1, #a855f7)' : 'transparent',
                  color: filter === f ? '#fff' : 'rgba(255,255,255,0.4)',
                }}
                whileTap={{ scale: 0.95 }}
              >
                {f === 'all' ? 'Todos' : f === 'active' ? 'Ativos' : f === 'at-risk' ? 'Em risco' : 'Cancelados'}
              </motion.button>
            ))}
          </div>
          <motion.button
            className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium ml-auto"
            style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)', color: '#fff' }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <UserPlus size={14} />
            Novo cliente
          </motion.button>
        </div>

        {/* Table header */}
        <div className="grid grid-cols-12 gap-3 px-3 mb-2">
          {['Cliente', 'Plano', 'MRR', 'Status', 'Score', 'Crescimento', ''].map((h, i) => (
            <div key={i} className={`text-white/30 text-xs font-semibold uppercase tracking-wider ${i === 0 ? 'col-span-3' : i === 6 ? 'col-span-1 text-right' : 'col-span-2'}`}>{h}</div>
          ))}
        </div>

        {/* Rows */}
        <div className="space-y-1">
          <AnimatePresence>
            {filtered.map((c, i) => {
              const st = statusConfig[c.status]
              const isPositive = !c.growth.startsWith('-')
              return (
                <motion.div
                  key={c.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ delay: i * 0.04 }}
                  className="grid grid-cols-12 gap-3 items-center px-3 py-3 rounded-xl group"
                  whileHover={{ background: 'rgba(255,255,255,0.04)' }}
                >
                  {/* Customer */}
                  <div className="col-span-3 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold flex-shrink-0" style={{ background: `${c.color}25`, color: c.color, border: `1px solid ${c.color}30` }}>
                      {c.avatar}
                    </div>
                    <div className="min-w-0">
                      <p className="text-white text-sm font-medium truncate">{c.name}</p>
                      <p className="text-white/30 text-xs truncate">{c.email}</p>
                    </div>
                  </div>
                  {/* Plan */}
                  <div className="col-span-2">
                    <span className="text-white/60 text-xs px-2 py-0.5 rounded-lg" style={{ background: 'rgba(255,255,255,0.06)' }}>{c.plan}</span>
                  </div>
                  {/* MRR */}
                  <div className="col-span-2">
                    <span className="text-white text-sm font-semibold">{c.mrr}</span>
                  </div>
                  {/* Status */}
                  <div className="col-span-2">
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-lg" style={{ background: st.bg, color: st.color, border: `1px solid ${st.border}` }}>
                      {st.label}
                    </span>
                  </div>
                  {/* Score */}
                  <div className="col-span-2">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
                        <div className="h-full rounded-full" style={{ width: `${c.score}%`, background: c.score > 70 ? '#10b981' : c.score > 40 ? '#f97316' : '#ef4444' }} />
                      </div>
                      <span className="text-white/60 text-xs w-6">{c.score}</span>
                    </div>
                  </div>
                  {/* Growth */}
                  <div className="col-span-1 text-right">
                    <span className="text-xs font-semibold" style={{ color: isPositive ? '#34d399' : '#f87171' }}>
                      {c.growth}
                    </span>
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>
      </GlassCard>
    </div>
  )
}

// recharts CartesianGrid already imported above
