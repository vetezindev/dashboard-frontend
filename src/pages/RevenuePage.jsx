import { motion } from 'framer-motion'
import { useState } from 'react'
import GlassCard from '../components/GlassCard'
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie
} from 'recharts'
import { TrendingUp, DollarSign, CreditCard, ArrowDownRight, ArrowUpRight, Download } from 'lucide-react'

const monthlyRevenue = [
  { month: 'Jan', mrr: 42000, arr: 504000, expansion: 3200, churn: 1800 },
  { month: 'Fev', mrr: 58000, arr: 696000, expansion: 5100, churn: 2100 },
  { month: 'Mar', mrr: 51000, arr: 612000, expansion: 4200, churn: 2800 },
  { month: 'Abr', mrr: 74000, arr: 888000, expansion: 7800, churn: 1900 },
  { month: 'Mai', mrr: 68000, arr: 816000, expansion: 6200, churn: 2400 },
  { month: 'Jun', mrr: 92000, arr: 1104000, expansion: 9800, churn: 2100 },
  { month: 'Jul', mrr: 87000, arr: 1044000, expansion: 8400, churn: 2600 },
  { month: 'Ago', mrr: 110000, arr: 1320000, expansion: 12000, churn: 2200 },
  { month: 'Set', mrr: 98000, arr: 1176000, expansion: 10200, churn: 2800 },
  { month: 'Out', mrr: 125000, arr: 1500000, expansion: 14800, churn: 2400 },
  { month: 'Nov', mrr: 118000, arr: 1416000, expansion: 13200, churn: 3100 },
  { month: 'Dez', mrr: 142000, arr: 1704000, expansion: 16800, churn: 2600 },
]

const revenueByPlan = [
  { name: 'Enterprise', value: 58, color: '#6366f1', amount: '$71.9K' },
  { name: 'Pro', value: 28, color: '#a855f7', amount: '$34.7K' },
  { name: 'Starter', value: 14, color: '#06b6d4', amount: '$17.4K' },
]

const transactions = [
  { id: '#VD-8821', customer: 'TechCorp Inc.', plan: 'Enterprise', amount: '+$2,400', date: 'Hoje, 14:32', type: 'payment', color: '#10b981' },
  { id: '#VD-8820', customer: 'StartupXYZ', plan: 'Pro', amount: '+$480', date: 'Hoje, 11:18', type: 'payment', color: '#10b981' },
  { id: '#VD-8819', customer: 'DevAgency', plan: 'Pro', amount: '-$480', date: 'Hoje, 09:45', type: 'refund', color: '#ef4444' },
  { id: '#VD-8818', customer: 'Vetezin Labs', plan: 'Enterprise', amount: '+$2,400', date: 'Ontem, 18:22', type: 'payment', color: '#10b981' },
  { id: '#VD-8817', customer: 'CodeFactory', plan: 'Starter', amount: '+$99', date: 'Ontem, 15:10', type: 'payment', color: '#10b981' },
  { id: '#VD-8816', customer: 'PixelStudio', plan: 'Pro', amount: '+$480', date: 'Ontem, 12:05', type: 'payment', color: '#10b981' },
]

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div className="rounded-xl p-3 text-xs" style={{ background: 'rgba(10,10,25,0.95)', border: '1px solid rgba(255,255,255,0.1)' }}>
        <p className="text-white/50 mb-2">{label}</p>
        {payload.map(e => (
          <div key={e.name} className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full" style={{ background: e.color || e.stroke }} />
            <span className="text-white/60">{e.name}</span>
            <span className="text-white font-semibold ml-2">${(e.value / 1000).toFixed(0)}k</span>
          </div>
        ))}
      </div>
    )
  }
  return null
}

export default function RevenuePage() {
  const [period, setPeriod] = useState('12M')

  const sliceMap = { '3M': 9, '6M': 6, '12M': 0 }
  const data = monthlyRevenue.slice(sliceMap[period])

  return (
    <div className="space-y-4">
      {/* KPIs */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'MRR Atual', value: '$142K', change: '+20.3%', icon: DollarSign, color: '#6366f1' },
          { label: 'ARR Projetado', value: '$1.7M', change: '+20.3%', icon: TrendingUp, color: '#a855f7' },
          { label: 'Expansion MRR', value: '$16.8K', change: '+27%', icon: ArrowUpRight, color: '#10b981' },
          { label: 'Churn MRR', value: '$2.6K', change: '-16%', icon: ArrowDownRight, color: '#f97316' },
        ].map((k, i) => {
          const Icon = k.icon
          return (
            <GlassCard key={k.label} delay={i * 0.08}>
              <div className="flex items-start justify-between mb-4">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: `${k.color}20`, border: `1px solid ${k.color}30` }}>
                  <Icon size={16} style={{ color: k.color }} />
                </div>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-lg" style={{ background: 'rgba(16,185,129,0.12)', color: '#34d399', border: '1px solid rgba(16,185,129,0.2)' }}>
                  {k.change}
                </span>
              </div>
              <p className="text-white text-2xl font-bold">{k.value}</p>
              <p className="text-white/40 text-xs mt-1">{k.label}</p>
            </GlassCard>
          )
        })}
      </div>

      {/* MRR Chart */}
      <GlassCard delay={0.3}>
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="text-white font-semibold">Evolução do MRR</h3>
            <p className="text-white/40 text-sm mt-0.5">Receita mensal recorrente</p>
          </div>
          <div className="flex gap-1 p-1 rounded-xl" style={{ background: 'rgba(255,255,255,0.05)' }}>
            {['3M', '6M', '12M'].map(p => (
              <motion.button
                key={p}
                onClick={() => setPeriod(p)}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold"
                style={{
                  background: period === p ? 'linear-gradient(135deg, #6366f1, #a855f7)' : 'transparent',
                  color: period === p ? '#fff' : 'rgba(255,255,255,0.4)',
                }}
                whileTap={{ scale: 0.95 }}
              >
                {p}
              </motion.button>
            ))}
          </div>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={data} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="gMrr" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
            <XAxis dataKey="month" tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${v / 1000}k`} />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(255,255,255,0.08)' }} />
            <Area type="monotone" dataKey="mrr" stroke="#6366f1" strokeWidth={2.5} fill="url(#gMrr)" dot={false} activeDot={{ r: 5, fill: '#6366f1', stroke: '#fff', strokeWidth: 2 }} />
          </AreaChart>
        </ResponsiveContainer>
      </GlassCard>

      <div className="grid grid-cols-3 gap-4">
        {/* Revenue by plan */}
        <GlassCard delay={0.4}>
          <h3 className="text-white font-semibold mb-1">Receita por Plano</h3>
          <p className="text-white/40 text-sm mb-5">Distribuição mensal</p>
          <div className="flex justify-center mb-4">
            <div className="relative">
              <PieChart width={140} height={140}>
                <Pie data={revenueByPlan} cx="50%" cy="50%" innerRadius={42} outerRadius={62} paddingAngle={3} dataKey="value" strokeWidth={0}>
                  {revenueByPlan.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
              </PieChart>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-white font-bold text-base">$124K</span>
                <span className="text-white/30 text-xs">MRR</span>
              </div>
            </div>
          </div>
          <div className="space-y-2.5">
            {revenueByPlan.map(p => (
              <div key={p.name} className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: p.color }} />
                <span className="text-white/50 text-xs flex-1">{p.name}</span>
                <span className="text-white text-xs font-semibold">{p.amount}</span>
                <span className="text-white/30 text-xs">{p.value}%</span>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Expansion vs Churn */}
        <GlassCard delay={0.45}>
          <h3 className="text-white font-semibold mb-1">Expansion vs Churn</h3>
          <p className="text-white/40 text-sm mb-5">Últimos 6 meses</p>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={monthlyRevenue.slice(6)} barGap={4} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <XAxis dataKey="month" tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${v / 1000}k`} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
              <Bar dataKey="expansion" fill="#10b981" radius={[4, 4, 0, 0]} maxBarSize={18} />
              <Bar dataKey="churn" fill="#ef4444" radius={[4, 4, 0, 0]} maxBarSize={18} />
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* Net Revenue Retention */}
        <GlassCard delay={0.5}>
          <h3 className="text-white font-semibold mb-1">Net Revenue Retention</h3>
          <p className="text-white/40 text-sm mb-5">NRR mensal</p>
          <div className="flex flex-col items-center justify-center h-40">
            <motion.div
              className="relative w-32 h-32"
              initial={{ rotate: -90 }}
              animate={{ rotate: -90 }}
            >
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
                <motion.circle
                  cx="50" cy="50" r="40"
                  fill="none"
                  stroke="url(#nrrGrad)"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray="251.2"
                  initial={{ strokeDashoffset: 251.2 }}
                  animate={{ strokeDashoffset: 251.2 * (1 - 1.18) < 0 ? 0 : 251.2 * (1 - 1.18) }}
                  transition={{ delay: 0.6, duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                />
                <defs>
                  <linearGradient id="nrrGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#6366f1" />
                    <stop offset="100%" stopColor="#10b981" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-white font-bold text-2xl">118%</span>
                <span className="text-white/30 text-xs">NRR</span>
              </div>
            </motion.div>
            <p className="text-emerald-400 text-sm font-semibold mt-2">Excelente 🎉</p>
            <p className="text-white/30 text-xs mt-0.5">Acima de 100% = crescimento</p>
          </div>
        </GlassCard>
      </div>

      {/* Transactions */}
      <GlassCard delay={0.55}>
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="text-white font-semibold">Transações Recentes</h3>
            <p className="text-white/40 text-sm mt-0.5">Últimos pagamentos e reembolsos</p>
          </div>
          <motion.button
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-medium"
            style={{ background: 'rgba(99,102,241,0.15)', color: '#818cf8', border: '1px solid rgba(99,102,241,0.2)' }}
            whileHover={{ background: 'rgba(99,102,241,0.25)' }}
          >
            <Download size={12} /> Exportar
          </motion.button>
        </div>
        <div className="space-y-1">
          {transactions.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + i * 0.06 }}
              className="flex items-center gap-4 p-3 rounded-xl"
              whileHover={{ background: 'rgba(255,255,255,0.04)' }}
            >
              <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${t.color}15`, border: `1px solid ${t.color}25` }}>
                <CreditCard size={14} style={{ color: t.color }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-medium">{t.customer}</p>
                <p className="text-white/30 text-xs">{t.plan} · {t.id}</p>
              </div>
              <span className="text-white/30 text-xs">{t.date}</span>
              <span className="font-bold text-sm" style={{ color: t.color }}>{t.amount}</span>
            </motion.div>
          ))}
        </div>
      </GlassCard>
    </div>
  )
}
