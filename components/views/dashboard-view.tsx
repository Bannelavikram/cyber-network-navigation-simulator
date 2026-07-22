'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Server, Network, Cpu, Activity, Shield, AlertTriangle,
  ArrowUpRight, Zap, Clock, BarChart2, Play
} from 'lucide-react'
import type { ViewId } from '../sidebar'
import { NODES, EDGES } from '@/lib/network-data'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
}
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
}

function useCounter(target: number, duration = 1200) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    let start = 0
    const step = target / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= target) { setValue(target); clearInterval(timer) }
      else setValue(Math.floor(start))
    }, 16)
    return () => clearInterval(timer)
  }, [target, duration])
  return value
}

interface StatCardProps {
  icon: React.ReactNode
  label: string
  value: number
  suffix?: string
  color: string
  bgColor: string
  borderColor: string
  change?: string
}

function StatCard({ icon, label, value, suffix = '', color, bgColor, borderColor, change }: StatCardProps) {
  const count = useCounter(value)
  return (
    <motion.div
      variants={itemVariants}
      className="glass glass-hover rounded-xl p-5 flex flex-col gap-3"
      style={{ borderColor }}
    >
      <div className="flex items-start justify-between">
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center"
          style={{ background: bgColor, color }}
        >
          {icon}
        </div>
        {change && (
          <span className="flex items-center gap-1 text-xs text-accent font-mono">
            <ArrowUpRight size={12} />
            {change}
          </span>
        )}
      </div>
      <div>
        <p className="text-2xl font-bold font-mono tabular-nums" style={{ color }}>
          {count}{suffix}
        </p>
        <p className="text-xs text-muted-foreground mt-0.5">{label}</p>
      </div>
    </motion.div>
  )
}

const recentActivity = [
  { time: '08:42:11', msg: 'Dijkstra path found: PC1 → DATABASE', type: 'success' },
  { time: '08:41:05', msg: 'BFS traversal completed — 8 nodes visited', type: 'info' },
  { time: '08:39:50', msg: 'Firewall rule updated on FW node', type: 'warning' },
  { time: '08:37:22', msg: 'Server-01 connection established', type: 'success' },
  { time: '08:35:14', msg: 'DFS path found: LAP1 → DNS', type: 'success' },
  { time: '08:33:00', msg: 'VPN-GW session timeout — reconnecting', type: 'warning' },
]

const networkHealth = [
  { label: 'Packet Loss', value: 0.3, unit: '%', status: 'good' },
  { label: 'Avg Latency', value: 12, unit: 'ms', status: 'good' },
  { label: 'Bandwidth Used', value: 68, unit: '%', status: 'warn' },
  { label: 'Uptime', value: 99.97, unit: '%', status: 'good' },
]

interface DashboardViewProps {
  onNavigate: (view: ViewId) => void
}

export default function DashboardView({ onNavigate }: DashboardViewProps) {
  const activeNodes = NODES.filter(n => n.status === 'active').length

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="h-full overflow-y-auto p-6 space-y-6"
    >
      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={<Server size={18} />}
          label="Total Devices"
          value={NODES.length}
          color="#00d4ff"
          bgColor="rgba(0,212,255,0.1)"
          borderColor="rgba(0,212,255,0.2)"
          change="+2 new"
        />
        <StatCard
          icon={<Network size={18} />}
          label="Active Connections"
          value={EDGES.length}
          color="#00ff9f"
          bgColor="rgba(0,255,159,0.1)"
          borderColor="rgba(0,255,159,0.2)"
          change="stable"
        />
        <StatCard
          icon={<Cpu size={18} />}
          label="Algorithms Ready"
          value={3}
          color="#3b82f6"
          bgColor="rgba(59,130,246,0.1)"
          borderColor="rgba(59,130,246,0.2)"
        />
        <StatCard
          icon={<Activity size={18} />}
          label="Active Nodes"
          value={activeNodes}
          suffix={`/${NODES.length}`}
          color="#a78bfa"
          bgColor="rgba(167,139,250,0.1)"
          borderColor="rgba(167,139,250,0.2)"
          change="online"
        />
      </div>

      {/* Middle row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Recent Activity */}
        <motion.div variants={itemVariants} className="lg:col-span-2 glass rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Activity size={15} className="text-primary" />
              <h2 className="text-sm font-semibold text-foreground">Recent Activity</h2>
            </div>
            <span className="text-[10px] font-mono text-muted-foreground">LIVE</span>
          </div>
          <div className="space-y-2">
            {recentActivity.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * i }}
                className="flex items-start gap-3 py-2 border-b border-border last:border-0"
              >
                <span className="font-mono text-[10px] text-muted-foreground mt-0.5 shrink-0">{item.time}</span>
                <span
                  className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${
                    item.type === 'success' ? 'bg-accent' :
                    item.type === 'warning' ? 'bg-yellow-400' : 'bg-primary'
                  }`}
                />
                <span className="text-xs text-foreground/80">{item.msg}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Network Health */}
        <motion.div variants={itemVariants} className="glass rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <Shield size={15} className="text-accent" />
            <h2 className="text-sm font-semibold text-foreground">Network Health</h2>
          </div>
          <div className="space-y-4">
            {networkHealth.map((metric, i) => (
              <div key={i}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-muted-foreground">{metric.label}</span>
                  <span className={`font-mono font-bold ${metric.status === 'good' ? 'text-accent' : 'text-yellow-400'}`}>
                    {metric.value}{metric.unit}
                  </span>
                </div>
                <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(metric.value, 100)}%` }}
                    transition={{ duration: 1, delay: 0.2 * i }}
                    className="h-full rounded-full"
                    style={{
                      background: metric.status === 'good'
                        ? 'linear-gradient(90deg, #00d4ff, #00ff9f)'
                        : 'linear-gradient(90deg, #f59e0b, #ef4444)',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Warnings */}
          <div className="mt-5 p-3 rounded-lg bg-yellow-400/5 border border-yellow-400/20">
            <div className="flex items-center gap-2 mb-1">
              <AlertTriangle size={12} className="text-yellow-400" />
              <span className="text-xs font-semibold text-yellow-400">1 Warning</span>
            </div>
            <p className="text-[11px] text-muted-foreground">File-Server reporting elevated latency</p>
          </div>
        </motion.div>
      </div>

      {/* Bottom row: Quick Actions + Algorithm cards */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Quick actions */}
        <motion.div variants={itemVariants} className="glass rounded-xl p-5 lg:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <Zap size={15} className="text-primary" />
            <h2 className="text-sm font-semibold text-foreground">Quick Actions</h2>
          </div>
          <div className="space-y-2">
            {[
              { label: 'Start Simulation', view: 'simulation' as ViewId, color: 'primary', icon: <Play size={13} /> },
              { label: 'View Network Map', view: 'network' as ViewId, color: 'accent', icon: <Network size={13} /> },
              { label: 'View Statistics', view: 'statistics' as ViewId, color: 'blue', icon: <BarChart2 size={13} /> },
            ].map((action) => (
              <motion.button
                key={action.label}
                onClick={() => onNavigate(action.view)}
                whileHover={{ scale: 1.02, x: 2 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-medium transition-all ${
                  action.color === 'primary'
                    ? 'bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20'
                    : action.color === 'accent'
                    ? 'bg-accent/10 text-accent border border-accent/20 hover:bg-accent/20'
                    : 'bg-blue-500/10 text-blue-400 border border-blue-500/20 hover:bg-blue-500/20'
                }`}
              >
                {action.icon}
                {action.label}
                <ArrowUpRight size={11} className="ml-auto" />
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Algorithm overview */}
        {[
          { name: 'Breadth-First Search', abbr: 'BFS', desc: 'Explores nodes level by level, guarantees shortest path in unweighted graphs.', time: 'O(V+E)', color: '#00d4ff' },
          { name: 'Depth-First Search', abbr: 'DFS', desc: 'Explores as deep as possible before backtracking. Memory efficient.', time: 'O(V+E)', color: '#00ff9f' },
          { name: "Dijkstra's Algorithm", abbr: 'Dijkstra', desc: 'Finds shortest path in weighted graphs. Optimal for network routing.', time: 'O((V+E)logV)', color: '#3b82f6' },
        ].map((algo, i) => (
          <motion.div
            key={algo.abbr}
            variants={itemVariants}
            whileHover={{ y: -2 }}
            className="glass glass-hover rounded-xl p-5 cursor-pointer"
            style={{ borderColor: `${algo.color}22` }}
            onClick={() => onNavigate('algorithms')}
          >
            <div className="flex items-center justify-between mb-3">
              <div
                className="px-2 py-0.5 rounded text-[10px] font-bold font-mono"
                style={{ background: `${algo.color}18`, color: algo.color, border: `1px solid ${algo.color}40` }}
              >
                {algo.abbr}
              </div>
              <Clock size={12} className="text-muted-foreground" />
            </div>
            <h3 className="text-xs font-semibold text-foreground mb-1">{algo.name}</h3>
            <p className="text-[11px] text-muted-foreground leading-relaxed mb-3">{algo.desc}</p>
            <div className="flex items-center gap-1">
              <span className="text-[10px] text-muted-foreground">Time:</span>
              <code className="text-[10px] font-mono" style={{ color: algo.color }}>{algo.time}</code>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
