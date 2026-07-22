'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Sidebar, { type ViewId } from '@/components/sidebar'
import Header from '@/components/header'
import DashboardView from '@/components/views/dashboard-view'
import NetworkView from '@/components/views/network-view'
import AlgorithmsView from '@/components/views/algorithms-view'
import SimulationView from '@/components/views/simulation-view'
import StatisticsView from '@/components/views/statistics-view'
import AboutView from '@/components/views/about-view'

const pageVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? 32 : -32,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction < 0 ? 32 : -32,
  }),
}

const VIEW_ORDER: ViewId[] = ['dashboard', 'network', 'algorithms', 'simulation', 'statistics', 'about']

export default function Page() {
  const [activeView, setActiveView] = useState<ViewId>('dashboard')
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [direction, setDirection] = useState(1)

  const navigate = (view: ViewId) => {
    const currentIndex = VIEW_ORDER.indexOf(activeView)
    const nextIndex = VIEW_ORDER.indexOf(view)
    setDirection(nextIndex >= currentIndex ? 1 : -1)
    setActiveView(view)
  }

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-background">
      {/* Subtle scan line overlay */}
      <div
        className="pointer-events-none fixed inset-0 z-50"
        style={{
          background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,212,255,0.008) 2px, rgba(0,212,255,0.008) 4px)',
        }}
      />

      {/* Sidebar */}
      <Sidebar
        activeView={activeView}
        onNavigate={navigate}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(c => !c)}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header activeView={activeView} />

        {/* View transition area */}
        <main className="flex-1 overflow-hidden relative">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={activeView}
              custom={direction}
              variants={pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="absolute inset-0"
            >
              {activeView === 'dashboard' && <DashboardView onNavigate={navigate} />}
              {activeView === 'network' && <NetworkView />}
              {activeView === 'algorithms' && <AlgorithmsView onNavigate={navigate} />}
              {activeView === 'simulation' && <SimulationView />}
              {activeView === 'statistics' && <StatisticsView />}
              {activeView === 'about' && <AboutView />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}
