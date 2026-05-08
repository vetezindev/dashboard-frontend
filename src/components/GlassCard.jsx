import { motion } from 'framer-motion'

export default function GlassCard({
  children,
  className = '',
  delay = 0,
  style = {},
  onClick,
  variant = 'default',
  noPadding = false,
}) {
  const variants = {
    default: {
      background: 'var(--bg-surface)',
      border: '1px solid var(--border-subtle)',
      borderRadius: '10px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.35), 0 4px 12px rgba(0,0,0,0.2)',
    },
    elevated: {
      background: 'var(--bg-elevated)',
      border: '1px solid var(--border-default)',
      borderRadius: '10px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.5), 0 8px 24px rgba(0,0,0,0.3)',
    },
    flush: {
      background: 'var(--bg-surface)',
      border: '1px solid var(--border-subtle)',
      borderRadius: '10px',
    },
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={onClick ? { y: -2 } : undefined}
      onClick={onClick}
      className={`relative overflow-hidden noise-overlay ${onClick ? 'cursor-pointer' : ''} ${className}`}
      style={{
        ...variants[variant],
        padding: noPadding ? 0 : '20px',
        ...style,
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '1px',
          background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.06) 50%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />
      {children}
    </motion.div>
  )
}
