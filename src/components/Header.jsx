import { motion } from 'framer-motion'
import { Search, Bell, Plus } from 'lucide-react'
import { useState } from 'react'

const pageMeta = {
  Overview:  { title: 'Visão Geral',  sub: 'Resumo do dia — atualizado agora' },
  Analytics: { title: 'Analytics',    sub: 'Performance e comportamento de usuários' },
  Customers: { title: 'Clientes',     sub: 'Base ativa, risco e crescimento' },
  Products:  { title: 'Produtos',     sub: 'Catálogo e performance por plano' },
  Revenue:   { title: 'Receita',      sub: 'MRR, ARR e saúde financeira' },
  Campaigns: { title: 'Campanhas',    sub: 'Alcance, conversão e ROI' },
  Reports:   { title: 'Relatórios',   sub: 'Exportações e análises históricas' },
}

export default function Header({ activePage }) {
  const [focused, setFocused] = useState(false)
  const meta = pageMeta[activePage] || { title: activePage, sub: '' }

  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        marginBottom: '28px',
        paddingBottom: '20px',
        borderBottom: '1px solid var(--border-subtle)',
      }}
    >
      <div>
        <motion.h1
          key={activePage + '-title'}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="font-display"
          style={{
            fontSize: 'var(--text-xl)',
            fontWeight: 700,
            color: 'var(--text-primary)',
            letterSpacing: '-0.02em',
            lineHeight: 1.2,
          }}
        >
          {meta.title}
        </motion.h1>
        <motion.p
          key={activePage + '-sub'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.08 }}
          style={{
            fontSize: 'var(--text-xs)',
            color: 'var(--text-muted)',
            marginTop: '4px',
            fontWeight: 400,
          }}
        >
          {meta.sub}
        </motion.p>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <motion.div
          style={{ position: 'relative', display: 'flex', alignItems: 'center' }}
          animate={{ width: focused ? 240 : 180 }}
          transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <Search
            size={13}
            style={{
              position: 'absolute',
              left: 10,
              color: focused ? 'var(--accent)' : 'var(--text-muted)',
              pointerEvents: 'none',
              transition: 'color 0.15s ease',
            }}
          />
          <input
            type="text"
            placeholder="Buscar..."
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            style={{
              width: '100%',
              padding: '6px 10px 6px 30px',
              borderRadius: '6px',
              fontSize: 'var(--text-xs)',
              background: focused ? 'var(--accent-muted)' : 'var(--bg-elevated)',
              border: `1px solid ${focused ? 'var(--accent)' : 'var(--border-default)'}`,
              color: 'var(--text-primary)',
              caretColor: 'var(--accent)',
              transition: 'all 0.15s ease',
            }}
          />
        </motion.div>

        <motion.button
          style={{
            width: 34,
            height: 34,
            borderRadius: '6px',
            background: 'var(--bg-elevated)',
            border: '1px solid var(--border-default)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            position: 'relative',
          }}
          whileHover={{ background: 'var(--bg-overlay)', borderColor: 'var(--border-strong)' }}
          whileTap={{ scale: 0.95 }}
        >
          <Bell size={14} style={{ color: 'var(--text-secondary)' }} />
          <span
            style={{
              position: 'absolute',
              top: 7,
              right: 7,
              width: 5,
              height: 5,
              borderRadius: '50%',
              background: 'var(--err)',
              border: '1.5px solid var(--bg-surface)',
            }}
          />
        </motion.button>

        <motion.button
          className="btn-primary"
          whileHover={{ background: 'var(--accent-hover)' }}
          whileTap={{ scale: 0.97, y: 1 }}
        >
          <Plus size={14} strokeWidth={2.5} />
          Novo
        </motion.button>
      </div>
    </motion.header>
  )
}
