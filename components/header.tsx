'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Search, Bell, User, ChevronRight, Wifi, Clock } from 'lucide-react'
import type { ViewId } from './sidebar'

const viewLabels: Record<ViewId, string> = {
  dashboard: 'Dashboard',
  network: 'Network Map',
  algorithms: 'Algorithms',
  simulation: 'Route Simulation',
  statistics: 'Statistics',
  about: 'About',
}

const viewDescriptions: Record<ViewId, string> = {
  dashboard: 'System Overview & Health Monitor',
  network: 'Interactive Enterprise Topology',
  algorithms: 'BFS • DFS • Dijkstra Visualization',
  simulation: 'Packet Routing & Path Analysis',
  statistics: 'Performance Metrics & Analytics',
  about: 'Project Overview & Documentation',
}

interface HeaderProps {
  activeView: ViewId
}

export default function Header({ activeView }: HeaderProps) {
  const [time, setTime] = useState('')
  const [searchValue, setSearchValue] = useState('')

  useEffect(() => {
    const update = () => {
      const now = new Date()
      setTime(
        now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })
      )
    }
    update()
    const id = setInterval(update, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <header className="h-14 flex items-center justify-between px-5 border-b border-border bg-card/40 backdrop-blur-md shrink-0">
      {/* Left: breadcrumb */}
      <div className="flex flex-col">
        <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground font-mono">
          <span>CYBER SIM</span>
          <ChevronRight size={10} />
          <span className="text-primary">{viewLabels[activeView]}</span>
        </div>
        <h1 className="text-sm font-bold text-foreground tracking-wide">
          {viewDescriptions[activeView]}
        </h1>
      </div>

      {/* Right: search + clock + status + user */}
      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="relative hidden md:flex items-center">
          <Search size={13} className="absolute left-2.5 text-muted-foreground" />
          <input
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            placeholder="Search nodes..."
            className="h-7 pl-7 pr-3 text-xs bg-input border border-border rounded-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 w-40 transition-all"
          />
        </div>

        {/* Clock */}
        <div className="hidden md:flex items-center gap-1.5 text-[11px] font-mono text-muted-foreground">
          <Clock size={12} className="text-primary" />
          <span className="text-foreground tabular-nums">{time}</span>
        </div>

        {/* Status badge */}
        <motion.div
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-accent/30 bg-accent/10"
          animate={{ opacity: [1, 0.7, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Wifi size={10} className="text-accent" />
          <span className="text-[10px] font-bold text-accent tracking-wider">ONLINE</span>
        </motion.div>

        {/* Bell */}
        <button className="relative w-7 h-7 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors">
          <Bell size={13} />
          <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-accent" />
        </button>

        {/* User */}
        <button className="w-7 h-7 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary hover:bg-primary/20 transition-colors">
          <User size={13} />
        </button>
      </div>
    </header>
  )
}
