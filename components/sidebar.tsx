'use client'

import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard,
  Network,
  Cpu,
  Play,
  BarChart3,
  Info,
  ChevronLeft,
  ChevronRight,
  Shield,
  Wifi,
} from 'lucide-react'
import { cn } from '@/lib/utils'

export type ViewId = 'dashboard' | 'network' | 'algorithms' | 'simulation' | 'statistics' | 'about'

interface NavItem {
  id: ViewId
  label: string
  icon: React.ReactNode
  badge?: string
}

const navItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
  { id: 'network', label: 'Network Map', icon: <Network size={18} /> },
  { id: 'algorithms', label: 'Algorithms', icon: <Cpu size={18} /> },
  { id: 'simulation', label: 'Simulation', icon: <Play size={18} />, badge: 'RUN' },
  { id: 'statistics', label: 'Statistics', icon: <BarChart3 size={18} /> },
  { id: 'about', label: 'About', icon: <Info size={18} /> },
]

interface SidebarProps {
  activeView: ViewId
  onNavigate: (view: ViewId) => void
  collapsed: boolean
  onToggleCollapse: () => void
}

export default function Sidebar({ activeView, onNavigate, collapsed, onToggleCollapse }: SidebarProps) {
  return (
    <motion.aside
      animate={{ width: collapsed ? 64 : 220 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="relative flex flex-col h-full bg-sidebar border-r border-sidebar-border overflow-hidden shrink-0"
      style={{ minWidth: collapsed ? 64 : 220 }}
    >
      {/* Top Brand */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-sidebar-border">
        <div className="relative shrink-0">
          <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/40 flex items-center justify-center glow-cyan">
            <Shield size={16} className="text-primary" />
          </div>
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-accent animate-pulse" />
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <p className="text-xs font-bold text-primary tracking-widest uppercase leading-tight text-glow-cyan">
                Cyber SIM
              </p>
              <p className="text-[10px] text-muted-foreground tracking-wide">Network Navigation</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 px-2 py-4 space-y-1">
        <AnimatePresence>
          {!collapsed && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="px-2 pb-2 text-[10px] font-semibold tracking-widest uppercase text-muted-foreground"
            >
              Navigation
            </motion.p>
          )}
        </AnimatePresence>

        {navItems.map((item) => {
          const isActive = activeView === item.id
          return (
            <motion.button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              whileHover={{ x: collapsed ? 0 : 2 }}
              whileTap={{ scale: 0.97 }}
              className={cn(
                'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 relative group',
                isActive
                  ? 'bg-primary/10 text-primary border border-primary/20'
                  : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground border border-transparent'
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute inset-0 rounded-lg bg-primary/5"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              {isActive && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-primary rounded-r-full glow-cyan" />
              )}
              <span className={cn('relative z-10 shrink-0', isActive ? 'text-primary' : '')}>
                {item.icon}
              </span>
              <AnimatePresence>
                {!collapsed && (
                  <motion.span
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -8 }}
                    transition={{ duration: 0.15 }}
                    className="relative z-10 text-sm font-medium whitespace-nowrap overflow-hidden flex-1 text-left"
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
              {!collapsed && item.badge && (
                <span className="relative z-10 text-[9px] font-bold px-1.5 py-0.5 rounded bg-accent/20 text-accent border border-accent/30 tracking-wider">
                  {item.badge}
                </span>
              )}
              {/* Tooltip when collapsed */}
              {collapsed && (
                <div className="absolute left-full ml-2 px-2 py-1 bg-card border border-border rounded text-xs text-foreground whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 shadow-lg">
                  {item.label}
                </div>
              )}
            </motion.button>
          )
        })}
      </nav>

      {/* Status */}
      <div className="px-4 py-4 border-t border-sidebar-border">
        <div className="flex items-center gap-2">
          <Wifi size={12} className="text-accent shrink-0" />
          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <p className="text-[10px] font-bold text-accent tracking-wider">NETWORK STATUS</p>
                <p className="text-[10px] text-muted-foreground">Connected</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Collapse Toggle */}
      <button
        onClick={onToggleCollapse}
        className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors z-10"
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>
    </motion.aside>
  )
}
