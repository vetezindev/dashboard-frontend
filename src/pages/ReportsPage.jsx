import { motion } from 'framer-motion'
import { useState } from 'react'
import GlassCard from '../components/GlassCard'
import { Download, FileText, BarChart3, TrendingUp, Users, DollarSign, Calendar, Clock, CheckCircle, ArrowUpRight } from 'lucide-react'

const reports = [
  {
    id: 1, name: 'Relatório Mensal — Outubro 2026', type: 'Financeiro',
    generated: 'Hoje, 09:00', size: '2.4 MB', format: 'PDF',
    status: 'ready', color: '#6366f1', icon: DollarSign,
    metrics: ['MRR: $125K', 'Crescimento: +18%', 'Churn: 1.2%'],
  },
  {
    id: 2, name: 'Análise de Clientes Q3 2026', type: 'Clientes',
    generated: 'Ontem, 14:30', size: '1.8 MB', format: 'PDF',
    status: 'ready', color: '#a855f7', icon: Users,
    metrics: ['Total: 8.2K', 'NPS: 72', 'LTV: $2,840'],
  },
  {
    id: 3, name: 'Performance de Campanhas', type: 'Marketing',
    generated: 'Ontem, 11:15', size: '3.1 MB', format: 'XLSX',
    status: 'ready', color: '#ec4899', icon: TrendingUp,
    metrics: ['ROI: +166%', 'CTR: 6.2%', 'Conv: 3.4K'],
  },
  {
    id: 4, name: 'Relatório de Produtos Nov 2026', type: 'Produtos',
    generated: 'Gerando...', size: '—', format: 'PDF',
    status: 'generating', color: '#f97316', icon: BarChart3,
    metrics: ['6 produtos', 'Top: Pro Plan', 'Rev: $150K'],
  },
  {
    id: 5, name: 'Cohort Analysis — 2026', type: 'Analytics',
    generated: '3 dias atrás', size: '4.2 MB', format: 'PDF',
    status: 'ready', color: '#06b6d4', icon: BarChart3,
    metrics: ['12 cohorts', 'Ret. D30: 48%', 'LTV: $3.1K'],
  },
  {
    id: 6, name: 'Forecast Q4 2026', type: 'Financeiro',
    generated: '5 dias atrás', size: '1.2 MB', format: 'PDF',
    status: 'ready', color: '#10b981', icon: DollarSign,
    metrics: ['Proj: $1.8M', 'Conf: 87%', 'Upside: $2.1M'],
  },
]

const scheduledReports = [
  { name: 'MRR Semanal', frequency: 'Toda segunda', next: 'Seg, 11 Nov', color: '#6366f1' },
  { name: 'Relatório de Clientes', frequency: 'Mensal', next: '1 Dez 2026', color: '#a855f7' },
  { name: 'Performance de Ads', frequency: 'Diário', next: 'Amanhã, 08:00', color: '#06b6d4' },
]

const typeColors = {
  Financeiro: { bg: 'rgba(99,102,241,0.12)', color: '#818cf8', border: 'rgba(99,102,241,0.2)' },
  Clientes: { bg: 'rgba(168,85,247,0.12)', color: '#c084fc', border: 'rgba(168,85,247,0.2)' },
  Marketing: { bg: 'rgba(236,72,153,0.12)', color: '#f472b6', border: 'rgba(236,72,153,0.2)' },
  Produtos: { bg: 'rgba(249,115,22,0.12)', color: '#fb923c', border: 'rgba(249,115,22,0.2)' },
  Analytics: { bg: 'rgba(6,182,212,0.12)', color: '#22d3ee', border: 'rgba(6,182,212,0.2)' },
}

export default function ReportsPage() {
  const [activeType, setActiveType] = useState('Todos')
  const types = ['Todos', 'Financeiro', 'Clientes', 'Marketing', 'Produtos', 'Analytics']

  const filtered = reports.filter(r => activeType === 'Todos' || r.type === activeType)

  return (
    <div className="space-y-4">
      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Relatórios Gerados', value: '142', sub: 'este mês', color: '#6366f1' },
          { label: 'Agendados', value: '3', sub: 'ativos', color: '#a855f7' },
          { label: 'Exportações', value: '89', sub: 'este mês', color: '#06b6d4' },
          { label: 'Tamanho Total', value: '1.2 GB', sub: 'armazenado', color: '#10b981' },
        ].map((s, i) => (
          <GlassCard key={s.label} delay={i * 0.08}>
            <p className="text-white/40 text-xs uppercase tracking-wider mb-3">{s.label}</p>
            <p className="text-2xl font-bold" style={{ color: s.color }}>{s.value}</p>
            <p className="text-white/30 text-xs mt-1">{s.sub}</p>
          </GlassCard>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* Reports list */}
        <div className="col-span-2 space-y-3">
          {/* Filter */}
          <div className="flex items-center gap-2 flex-wrap">
            {types.map(t => (
              <motion.button
                key={t}
                onClick={() => setActiveType(t)}
                className="px-3 py-1.5 rounded-xl text-xs font-medium"
                style={{
                  background: activeType === t ? 'linear-gradient(135deg, #6366f1, #a855f7)' : 'rgba(255,255,255,0.05)',
                  color: activeType === t ? '#fff' : 'rgba(255,255,255,0.4)',
                  border: activeType === t ? 'none' : '1px solid rgba(255,255,255,0.07)',
                }}
                whileTap={{ scale: 0.95 }}
              >
                {t}
              </motion.button>
            ))}
            <motion.button
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-medium ml-auto"
              style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)', color: '#fff' }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <FileText size={12} />
              Gerar relatório
            </motion.button>
          </div>

          {filtered.map((r, i) => {
            const Icon = r.icon
            const tc = typeColors[r.type] || typeColors.Financeiro
            return (
              <motion.div
                key={r.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                className="rounded-2xl p-5 relative overflow-hidden group"
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
                whileHover={{ border: `1px solid ${r.color}25`, y: -2 }}
              >
                <div className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: `linear-gradient(90deg, transparent, ${r.color}50, transparent)` }} />

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${r.color}20`, border: `1px solid ${r.color}30` }}>
                    <Icon size={18} style={{ color: r.color }} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-white font-semibold text-sm">{r.name}</h4>
                      {r.status === 'generating' && (
                        <motion.div
                          className="w-3 h-3 rounded-full border-2 border-t-transparent"
                          style={{ borderColor: r.color, borderTopColor: 'transparent' }}
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        />
                      )}
                      {r.status === 'ready' && <CheckCircle size={13} className="text-emerald-400" />}
                    </div>
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-xs font-medium px-2 py-0.5 rounded-lg" style={{ background: tc.bg, color: tc.color, border: `1px solid ${tc.border}` }}>
                        {r.type}
                      </span>
                      <span className="text-white/30 text-xs flex items-center gap-1">
                        <Clock size={10} /> {r.generated}
                      </span>
                      {r.size !== '—' && <span className="text-white/30 text-xs">{r.size} · {r.format}</span>}
                    </div>
                    <div className="flex gap-3">
                      {r.metrics.map(m => (
                        <span key={m} className="text-white/50 text-xs px-2 py-0.5 rounded-lg" style={{ background: 'rgba(255,255,255,0.05)' }}>{m}</span>
                      ))}
                    </div>
                  </div>

                  {r.status === 'ready' && (
                    <div className="flex gap-2 flex-shrink-0">
                      <motion.button
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium"
                        style={{ background: 'rgba(99,102,241,0.15)', color: '#818cf8', border: '1px solid rgba(99,102,241,0.2)' }}
                        whileHover={{ background: 'rgba(99,102,241,0.25)' }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <ArrowUpRight size={12} /> Ver
                      </motion.button>
                      <motion.button
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium"
                        style={{ background: 'rgba(16,185,129,0.12)', color: '#34d399', border: '1px solid rgba(16,185,129,0.2)' }}
                        whileHover={{ background: 'rgba(16,185,129,0.2)' }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Download size={12} /> Baixar
                      </motion.button>
                    </div>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Scheduled + Quick generate */}
        <div className="space-y-4">
          <GlassCard delay={0.3}>
            <h3 className="text-white font-semibold mb-1">Agendados</h3>
            <p className="text-white/40 text-sm mb-4">Geração automática</p>
            <div className="space-y-3">
              {scheduledReports.map((s, i) => (
                <motion.div
                  key={s.name}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.35 + i * 0.08 }}
                  className="flex items-center gap-3 p-3 rounded-xl"
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
                >
                  <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: s.color }} />
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-xs font-medium truncate">{s.name}</p>
                    <p className="text-white/30 text-xs">{s.frequency}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-white/40 text-xs flex items-center gap-1">
                      <Calendar size={9} /> {s.next}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </GlassCard>

          <GlassCard delay={0.4}>
            <h3 className="text-white font-semibold mb-1">Gerar Rápido</h3>
            <p className="text-white/40 text-sm mb-4">Relatórios instantâneos</p>
            <div className="space-y-2">
              {[
                { label: 'Resumo do Dia', color: '#6366f1' },
                { label: 'MRR Atual', color: '#a855f7' },
                { label: 'Top Clientes', color: '#10b981' },
                { label: 'Funil de Vendas', color: '#06b6d4' },
              ].map((q, i) => (
                <motion.button
                  key={q.label}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45 + i * 0.07 }}
                  className="w-full flex items-center gap-3 p-3 rounded-xl text-left"
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
                  whileHover={{ background: 'rgba(255,255,255,0.06)', border: `1px solid ${q.color}25` }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="w-2 h-2 rounded-full" style={{ background: q.color }} />
                  <span className="text-white/60 text-sm flex-1">{q.label}</span>
                  <ArrowUpRight size={13} className="text-white/20 group-hover:text-white/60" />
                </motion.button>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  )
}
