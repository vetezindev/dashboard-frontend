import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, TrendingUp, Users, ShoppingBag,
  BarChart3, Settings, Bell, Code2, CreditCard, Globe,
  ChevronUp
} from 'lucide-react'

const navGroups = [
  {
    label: 'Principal',
    items: [
      { icon: LayoutDashboard, label: 'Overview',   badge: null },
      { icon: TrendingUp,      label: 'Analytics',  badge: 'novo' },
      { icon: Users,           label: 'Customers',  badge: '3' },
    ],
  },
  {
    label: 'Negócio',
    items: [
      { icon: ShoppingBag, label: 'Products',  badge: null },
      { icon: CreditCard,  label: 'Revenue',   badge: null },
      { icon: Globe,       label: 'Campaigns', badge: null },
      { icon: BarChart3,   label: 'Reports',   badge: null },
    ],
  },
]

const bottomItems = [
  { icon: Bell,     label: 'Notificações', badge: '5' },
  { icon: Settings, label: 'Configurações', badge: null },
]

export default function Sidebar({ activePage, onNavigate }) {
  return (
    <motion.aside
      initial={{ x: -40, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="fixed left-0 top-0 h-full z-50 flex flex-col"
      style={{
        width: '228px',
        background: 'var(--bg-surface)',
        borderRight: '1px solid var(--border-subtle)',
        boxShadow: '1px 0 0 var(--border-subtle)',
      }}
    >
      <div style={{ padding: '20px 16px 12px' }}>
        <div className="flex items-center gap-2.5">
          <div
            className="flex items-center justify-center flex-shrink-0"
            style={{
              width: 32,
              height: 32,
              background: 'var(--accent)',
              borderRadius: '8px',
              boxShadow: '0 2px 8px rgba(88,101,242,0.4)',
            }}
          >
            <Code2 size={16} color="#fff" strokeWidth={2.5} />
          </div>
          <div>
            <span
              className="font-display"
              style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.01em' }}
            >
              vetezin
            </span>
            <span
              className="font-display"
              style={{ fontSize: '15px', fontWeight: 300, color: 'var(--text-muted)', letterSpacing: '-0.01em' }}
            >
              .dev
            </span>
          </div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto" style={{ padding: '4px 8px' }}>
        {navGroups.map((group, gi) => (
          <div key={group.label}>
            <span className="nav-group-label">{group.label}</span>

            {group.items.map((item, i) => {
              const isActive = activePage === item.label
              const Icon = item.icon
              return (
                <motion.button
                  key={item.label}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: gi * 0.08 + i * 0.04, duration: 0.3 }}
                  onClick={() => onNavigate(item.label)}
                  className="w-full flex items-center gap-2.5 relative"
                  style={{
                    padding: '7px 10px',
                    borderRadius: '6px',
                    marginBottom: '1px',
                    background: isActive ? 'var(--accent-dim)' : 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'background 0.12s ease',
                  }}
                  whileHover={{
                    background: isActive ? 'var(--accent-dim)' : 'rgba(255,255,255,0.04)',
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        layoutId="nav-indicator"
                        className="nav-active-bar"
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        exit={{ scaleY: 0 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                  </AnimatePresence>

                  <Icon
                    size={15}
                    style={{
                      color: isActive ? '#7289da' : 'var(--text-muted)',
                      flexShrink: 0,
                      transition: 'color 0.12s ease',
                    }}
                  />
                  <span
                    style={{
                      fontSize: 'var(--text-sm)',
                      fontWeight: isActive ? 500 : 400,
                      color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                      flex: 1,
                      transition: 'color 0.12s ease',
                    }}
                  >
                    {item.label}
                  </span>

                  {item.badge && (
                    <span
                      className="badge"
                      style={
                        item.badge === 'novo'
                          ? { background: 'var(--accent-dim)', color: '#7289da', borderColor: 'rgba(88,101,242,0.3)' }
                          : { background: 'rgba(237,66,69,0.12)', color: '#f87171', borderColor: 'rgba(237,66,69,0.25)' }
                      }
                    >
                      {item.badge}
                    </span>
                  )}
                </motion.button>
              )
            })}
          </div>
        ))}
      </nav>

      <div style={{ padding: '8px', borderTop: '1px solid var(--border-subtle)' }}>
        {bottomItems.map((item) => {
          const Icon = item.icon
          return (
            <motion.button
              key={item.label}
              className="w-full flex items-center gap-2.5"
              style={{
                padding: '7px 10px',
                borderRadius: '6px',
                marginBottom: '1px',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                textAlign: 'left',
              }}
              whileHover={{ background: 'rgba(255,255,255,0.04)' }}
              whileTap={{ scale: 0.98 }}
            >
              <Icon size={15} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
              <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', flex: 1 }}>
                {item.label}
              </span>
              {item.badge && (
                <span className="badge badge-err">{item.badge}</span>
              )}
            </motion.button>
          )
        })}

        <motion.div
          className="flex items-center gap-2.5"
          style={{ padding: '8px 10px', marginTop: '4px', borderRadius: '6px', cursor: 'pointer' }}
          whileHover={{ background: 'rgba(255,255,255,0.04)' }}
        >
          <div
            className="avatar flex items-center justify-center flex-shrink-0"
            style={{
              width: 30,
              height: 30,
              background: 'linear-gradient(135deg, #5865f2 0%, #4752c4 100%)',
              fontSize: '11px',
              fontWeight: 700,
              color: '#fff',
            }}
          >
            VD
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ fontSize: 'var(--text-sm)', fontWeight: 500, color: 'var(--text-primary)', lineHeight: 1.3 }}>
              Vetezin
            </p>
            <p style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)', lineHeight: 1.3 }}>
              Admin
            </p>
          </div>
          <ChevronUp size={13} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
        </motion.div>
      </div>
    </motion.aside>
  )
}
