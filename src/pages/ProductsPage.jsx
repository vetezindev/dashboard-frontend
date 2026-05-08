import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import GlassCard from '../components/GlassCard'
import { Plus, TrendingUp, TrendingDown, Package, Star, Edit2, Trash2, Eye } from 'lucide-react'

const products = [
  {
    id: 1, name: 'Vetezin Pro', category: 'SaaS', price: '$49/mo', revenue: '$48,200',
    users: 1842, growth: '+24%', trend: 'up', rating: 4.9, stock: '∞',
    color: '#6366f1', badge: 'Mais vendido',
    desc: 'Plano completo com todas as features premium e suporte prioritário.',
  },
  {
    id: 2, name: 'Enterprise Suite', category: 'SaaS', price: '$199/mo', revenue: '$36,800',
    users: 423, growth: '+18%', trend: 'up', rating: 4.8, stock: '∞',
    color: '#a855f7', badge: 'Premium',
    desc: 'Solução corporativa com SSO, SLA garantido e onboarding dedicado.',
  },
  {
    id: 3, name: 'Starter Pack', category: 'SaaS', price: '$9/mo', revenue: '$22,400',
    users: 5621, growth: '+31%', trend: 'up', rating: 4.6, stock: '∞',
    color: '#10b981', badge: 'Popular',
    desc: 'Perfeito para quem está começando. Recursos essenciais sem complicação.',
  },
  {
    id: 4, name: 'API Access', category: 'Add-on', price: '$29/mo', revenue: '$18,900',
    users: 892, growth: '-4%', trend: 'down', rating: 4.3, stock: '∞',
    color: '#06b6d4', badge: null,
    desc: 'Acesso completo à API REST com rate limit elevado e webhooks.',
  },
  {
    id: 5, name: 'Analytics Add-on', category: 'Add-on', price: '$19/mo', revenue: '$14,200',
    users: 2104, growth: '+12%', trend: 'up', rating: 4.7, stock: '∞',
    color: '#ec4899', badge: 'Novo',
    desc: 'Dashboards avançados, funis de conversão e relatórios customizados.',
  },
  {
    id: 6, name: 'White Label', category: 'Enterprise', price: '$499/mo', revenue: '$9,980',
    users: 20, growth: '+60%', trend: 'up', rating: 5.0, stock: '∞',
    color: '#f97316', badge: 'Exclusivo',
    desc: 'Plataforma completa com sua marca. Ideal para agências e revendedores.',
  },
]

const categories = ['Todos', 'SaaS', 'Add-on', 'Enterprise']

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState('Todos')
  const [view, setView] = useState('grid')
  const [selected, setSelected] = useState(null)

  const filtered = products.filter(p => activeCategory === 'Todos' || p.category === activeCategory)

  return (
    <div className="space-y-4">
      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Produtos Ativos', value: '6', color: '#6366f1' },
          { label: 'Receita Total', value: '$150.5K', color: '#a855f7' },
          { label: 'Usuários Totais', value: '10,902', color: '#10b981' },
          { label: 'Rating Médio', value: '4.72 ★', color: '#f59e0b' },
        ].map((s, i) => (
          <GlassCard key={s.label} delay={i * 0.08}>
            <p className="text-white/40 text-xs uppercase tracking-wider mb-3">{s.label}</p>
            <p className="text-2xl font-bold" style={{ color: s.color }}>{s.value}</p>
          </GlassCard>
        ))}
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-3">
        <div className="flex gap-1 p-1 rounded-xl" style={{ background: 'rgba(255,255,255,0.04)' }}>
          {categories.map(c => (
            <motion.button
              key={c}
              onClick={() => setActiveCategory(c)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium"
              style={{
                background: activeCategory === c ? 'linear-gradient(135deg, #6366f1, #a855f7)' : 'transparent',
                color: activeCategory === c ? '#fff' : 'rgba(255,255,255,0.4)',
              }}
              whileTap={{ scale: 0.95 }}
            >
              {c}
            </motion.button>
          ))}
        </div>
        <div className="flex gap-1 p-1 rounded-xl ml-auto" style={{ background: 'rgba(255,255,255,0.04)' }}>
          {['grid', 'list'].map(v => (
            <motion.button
              key={v}
              onClick={() => setView(v)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium"
              style={{
                background: view === v ? 'rgba(255,255,255,0.1)' : 'transparent',
                color: view === v ? '#fff' : 'rgba(255,255,255,0.4)',
              }}
              whileTap={{ scale: 0.95 }}
            >
              {v === 'grid' ? '⊞ Grid' : '☰ Lista'}
            </motion.button>
          ))}
        </div>
        <motion.button
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white"
          style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}
          whileHover={{ scale: 1.03, boxShadow: '0 0 20px rgba(99,102,241,0.4)' }}
          whileTap={{ scale: 0.97 }}
        >
          <Plus size={15} />
          Novo produto
        </motion.button>
      </div>

      {/* Products grid */}
      <AnimatePresence mode="wait">
        {view === 'grid' ? (
          <motion.div
            key="grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-3 gap-4"
          >
            {filtered.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="rounded-2xl p-5 relative overflow-hidden cursor-pointer group"
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
                whileHover={{ y: -4, border: `1px solid ${p.color}30` }}
                onClick={() => setSelected(selected?.id === p.id ? null : p)}
              >
                {/* Top glow */}
                <motion.div
                  className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ background: `linear-gradient(90deg, transparent, ${p.color}, transparent)` }}
                />
                {/* BG orb */}
                <div className="absolute -top-6 -right-6 w-20 h-20 rounded-full opacity-10" style={{ background: `radial-gradient(circle, ${p.color}, transparent)` }} />

                <div className="flex items-start justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${p.color}20`, border: `1px solid ${p.color}30` }}>
                    <Package size={18} style={{ color: p.color }} />
                  </div>
                  {p.badge && (
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-lg" style={{ background: `${p.color}20`, color: p.color, border: `1px solid ${p.color}30` }}>
                      {p.badge}
                    </span>
                  )}
                </div>

                <h3 className="text-white font-semibold mb-1">{p.name}</h3>
                <p className="text-white/40 text-xs mb-4 leading-relaxed">{p.desc}</p>

                <div className="flex items-center justify-between mb-3">
                  <span className="text-white font-bold text-lg">{p.price}</span>
                  <div className="flex items-center gap-1">
                    <Star size={12} className="text-yellow-400 fill-yellow-400" />
                    <span className="text-white/60 text-xs">{p.rating}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-white/40 text-xs">{p.users.toLocaleString()} usuários</span>
                  <span className="text-xs font-semibold flex items-center gap-1" style={{ color: p.trend === 'up' ? '#34d399' : '#f87171' }}>
                    {p.trend === 'up' ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
                    {p.growth}
                  </span>
                </div>

                {/* Expanded detail */}
                <AnimatePresence>
                  {selected?.id === p.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-4 pt-4 overflow-hidden"
                      style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}
                    >
                      <div className="flex gap-2">
                        <button className="flex-1 py-1.5 rounded-lg text-xs font-medium flex items-center justify-center gap-1" style={{ background: 'rgba(99,102,241,0.15)', color: '#818cf8', border: '1px solid rgba(99,102,241,0.2)' }}>
                          <Edit2 size={11} /> Editar
                        </button>
                        <button className="flex-1 py-1.5 rounded-lg text-xs font-medium flex items-center justify-center gap-1" style={{ background: 'rgba(6,182,212,0.15)', color: '#22d3ee', border: '1px solid rgba(6,182,212,0.2)' }}>
                          <Eye size={11} /> Ver
                        </button>
                        <button className="py-1.5 px-3 rounded-lg text-xs font-medium flex items-center justify-center gap-1" style={{ background: 'rgba(239,68,68,0.12)', color: '#f87171', border: '1px solid rgba(239,68,68,0.2)' }}>
                          <Trash2 size={11} />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <GlassCard delay={0}>
              <div className="space-y-1">
                {filtered.map((p, i) => (
                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="flex items-center gap-4 p-3 rounded-xl group"
                    whileHover={{ background: 'rgba(255,255,255,0.04)' }}
                  >
                    <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${p.color}20` }}>
                      <Package size={15} style={{ color: p.color }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-medium">{p.name}</p>
                      <p className="text-white/30 text-xs">{p.category}</p>
                    </div>
                    <span className="text-white/60 text-sm">{p.price}</span>
                    <span className="text-white font-semibold text-sm">{p.revenue}</span>
                    <span className="text-white/40 text-xs">{p.users.toLocaleString()} users</span>
                    <span className="text-xs font-semibold" style={{ color: p.trend === 'up' ? '#34d399' : '#f87171' }}>{p.growth}</span>
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 rounded-lg" style={{ background: 'rgba(99,102,241,0.15)', color: '#818cf8' }}><Edit2 size={12} /></button>
                      <button className="p-1.5 rounded-lg" style={{ background: 'rgba(239,68,68,0.12)', color: '#f87171' }}><Trash2 size={12} /></button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
