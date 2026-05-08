import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import BackgroundEffects from './components/BackgroundEffects'

import OverviewPage from './pages/OverviewPage'
import AnalyticsPage from './pages/AnalyticsPage'
import CustomersPage from './pages/CustomersPage'
import ProductsPage from './pages/ProductsPage'
import RevenuePage from './pages/RevenuePage'
import CampaignsPage from './pages/CampaignsPage'
import ReportsPage from './pages/ReportsPage'

const pages = {
  Overview:  OverviewPage,
  Analytics: AnalyticsPage,
  Customers: CustomersPage,
  Products:  ProductsPage,
  Revenue:   RevenuePage,
  Campaigns: CampaignsPage,
  Reports:   ReportsPage,
}

const pageVariants = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit:    { opacity: 0, y: -4 },
}

export default function App() {
  const [activePage, setActivePage] = useState('Overview')
  const PageComponent = pages[activePage] || OverviewPage

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)' }}>
      <BackgroundEffects />
      <Sidebar activePage={activePage} onNavigate={setActivePage} />

      <main style={{ marginLeft: '228px', minHeight: '100vh', position: 'relative', zIndex: 1 }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '28px 32px' }}>
          <Header activePage={activePage} onNavigate={setActivePage} />

          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <PageComponent />
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  )
}
