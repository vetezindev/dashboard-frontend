/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Sora', 'system-ui', 'sans-serif'],
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '2xs': ['11px', { lineHeight: '1.4', letterSpacing: '0.04em' }],
        xs:    ['13px', { lineHeight: '1.5' }],
        sm:    ['14px', { lineHeight: '1.55' }],
        base:  ['15px', { lineHeight: '1.6' }],
        lg:    ['18px', { lineHeight: '1.45' }],
        xl:    ['24px', { lineHeight: '1.3' }],
        '2xl': ['32px', { lineHeight: '1.15' }],
        '3xl': ['48px', { lineHeight: '1.05' }],
      },
      colors: {
        base:     '#0f1013',
        surface:  '#17181c',
        elevated: '#1e2025',
        overlay:  '#25272e',
        accent: {
          DEFAULT: '#5865f2',
          dim:     'rgba(88,101,242,0.15)',
          muted:   'rgba(88,101,242,0.08)',
          hover:   '#4752c4',
          strong:  '#7289da',
        },
        ink: {
          primary:   '#f2f3f5',
          secondary: '#9b9da4',
          muted:     '#5c5e66',
          ghost:     '#3a3c44',
        },
        line: {
          subtle:  'rgba(255,255,255,0.04)',
          default: 'rgba(255,255,255,0.08)',
          strong:  'rgba(255,255,255,0.16)',
        },
        ok:   { DEFAULT: '#3ba55c', dim: 'rgba(59,165,92,0.12)',  text: '#57f287' },
        warn: { DEFAULT: '#faa61a', dim: 'rgba(250,166,26,0.12)', text: '#faa61a' },
        err:  { DEFAULT: '#ed4245', dim: 'rgba(237,66,69,0.12)',  text: '#f87171' },
        info: { DEFAULT: '#4f8ef7', dim: 'rgba(79,142,247,0.12)', text: '#7eb3ff' },
      },
      borderRadius: {
        avatar: '30%',
        card:   '6px',
        panel:  '10px',
        pill:   '4px',
      },
      spacing: {
        sidebar: '228px',
      },
      boxShadow: {
        card:   '0 1px 3px rgba(0,0,0,0.4), 0 4px 16px rgba(0,0,0,0.25)',
        panel:  '0 2px 8px rgba(0,0,0,0.5), 0 8px 32px rgba(0,0,0,0.3)',
        accent: '0 0 0 2px rgba(88,101,242,0.5)',
        inset:  'inset 0 1px 0 rgba(255,255,255,0.06)',
      },
    },
  },
  plugins: [],
}
