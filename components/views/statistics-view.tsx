'use client'

import { motion } from 'framer-motion'
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  RadarChart, Radar, PolarGrid, PolarAngleAxis,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer
} from 'recharts'
import { TrendingUp, BarChart2, PieChart as PieIcon, Activity } from 'lucide-react'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
}
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
}

const ALGO_USAGE_DATA = [
  { name: 'Mon', BFS: 12, DFS: 7, Dijkstra: 18 },
  { name: 'Tue', BFS: 9, DFS: 14, Dijkstra: 22 },
  { name: 'Wed', BFS: 15, DFS: 11, Dijkstra: 16 },
  { name: 'Thu', BFS: 18, DFS: 9, Dijkstra: 24 },
  { name: 'Fri', BFS: 10, DFS: 13, Dijkstra: 20 },
  { name: 'Sat', BFS: 6, DFS: 5, Dijkstra: 12 },
  { name: 'Sun', BFS: 8, DFS: 4, Dijkstra: 10 },
]

const HOP_COUNT_DATA = [
  { route: 'PC1→DB', BFS: 6, DFS: 9, Dijkstra: 5 },
  { route: 'PC2→DNS', BFS: 7, DFS: 11, Dijkstra: 6 },
  { route: 'LAP1→WEB', BFS: 5, DFS: 8, Dijkstra: 5 },
  { route: 'PC3→VPN', BFS: 4, DFS: 6, Dijkstra: 4 },
  { route: 'LAP2→APP', BFS: 6, DFS: 10, Dijkstra: 6 },
]

const EXEC_TIME_DATA = [
  { sim: 1, BFS: 0.8, DFS: 0.6, Dijkstra: 1.2 },
  { sim: 2, BFS: 1.1, DFS: 0.9, Dijkstra: 1.5 },
  { sim: 3, BFS: 0.7, DFS: 0.7, Dijkstra: 1.1 },
  { sim: 4, BFS: 1.3, DFS: 1.1, Dijkstra: 1.8 },
  { sim: 5, BFS: 0.9, DFS: 0.8, Dijkstra: 1.3 },
  { sim: 6, BFS: 1.0, DFS: 0.7, Dijkstra: 1.4 },
  { sim: 7, BFS: 1.2, DFS: 1.0, Dijkstra: 1.6 },
]

const PIE_DATA = [
  { name: 'Dijkstra', value: 122, color: '#3b82f6' },
  { name: 'BFS', value: 78, color: '#00d4ff' },
  { name: 'DFS', value: 63, color: '#00ff9f' },
]

const RADAR_DATA = [
  { subject: 'Speed', BFS: 80, DFS: 90, Dijkstra: 65 },
  { subject: 'Accuracy', BFS: 85, DFS: 65, Dijkstra: 95 },
  { subject: 'Memory', BFS: 55, DFS: 90, Dijkstra: 70 },
  { subject: 'Scalability', BFS: 70, DFS: 80, Dijkstra: 75 },
  { subject: 'Reliability', BFS: 90, DFS: 75, Dijkstra: 92 },
]

const TOOLTIP_STYLE = {
  backgroundColor: '#0d1526',
  border: '1px solid rgba(0,212,255,0.2)',
  borderRadius: 8,
  fontSize: 11,
  color: '#e2eaf7',
}

const summaryStats = [
  { label: 'Total Simulations', value: '263', color: '#00d4ff' },
  { label: 'Avg Hop Count', value: '5.8', color: '#00ff9f' },
  { label: 'Avg Exec Time', value: '1.1ms', color: '#3b82f6' },
  { label: 'Success Rate', value: '97.3%', color: '#a78bfa' },
]

export default function StatisticsView() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="h-full overflow-y-auto p-6 space-y-6"
    >
      {/* Summary stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryStats.map((s, i) => (
          <motion.div
            key={s.label}
            variants={itemVariants}
            className="glass rounded-xl p-4 flex flex-col gap-1"
          >
            <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{s.label}</p>
            <p className="text-2xl font-bold font-mono" style={{ color: s.color }}>{s.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Algorithm Usage Bar Chart */}
        <motion.div variants={itemVariants} className="lg:col-span-2 glass rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <BarChart2 size={14} className="text-primary" />
            <h3 className="text-sm font-semibold text-foreground">Algorithm Usage (Last 7 Days)</h3>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={ALGO_USAGE_DATA} barSize={8}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,212,255,0.06)" />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#5a7a9a' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#5a7a9a' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={TOOLTIP_STYLE} cursor={{ fill: 'rgba(0,212,255,0.04)' }} />
              <Legend wrapperStyle={{ fontSize: 11, color: '#8ca3c0' }} />
              <Bar dataKey="BFS" fill="#00d4ff" radius={[2, 2, 0, 0]} />
              <Bar dataKey="DFS" fill="#00ff9f" radius={[2, 2, 0, 0]} />
              <Bar dataKey="Dijkstra" fill="#3b82f6" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Pie chart */}
        <motion.div variants={itemVariants} className="glass rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <PieIcon size={14} className="text-accent" />
            <h3 className="text-sm font-semibold text-foreground">Total Usage Share</h3>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={PIE_DATA}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={70}
                paddingAngle={4}
                dataKey="value"
              >
                {PIE_DATA.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={TOOLTIP_STYLE} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-col gap-1 mt-1">
            {PIE_DATA.map(d => (
              <div key={d.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full" style={{ background: d.color }} />
                  <span className="text-muted-foreground">{d.name}</span>
                </div>
                <span className="font-mono font-bold" style={{ color: d.color }}>{d.value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Charts row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Hop count comparison */}
        <motion.div variants={itemVariants} className="glass rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp size={14} className="text-primary" />
            <h3 className="text-sm font-semibold text-foreground">Avg Hop Count by Route</h3>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={HOP_COUNT_DATA} layout="vertical" barSize={7}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,212,255,0.06)" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 10, fill: '#5a7a9a' }} axisLine={false} tickLine={false} />
              <YAxis dataKey="route" type="category" tick={{ fontSize: 10, fill: '#5a7a9a' }} axisLine={false} tickLine={false} width={80} />
              <Tooltip contentStyle={TOOLTIP_STYLE} cursor={{ fill: 'rgba(0,212,255,0.04)' }} />
              <Legend wrapperStyle={{ fontSize: 11, color: '#8ca3c0' }} />
              <Bar dataKey="BFS" fill="#00d4ff" radius={[0, 2, 2, 0]} />
              <Bar dataKey="DFS" fill="#00ff9f" radius={[0, 2, 2, 0]} />
              <Bar dataKey="Dijkstra" fill="#3b82f6" radius={[0, 2, 2, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Execution time line chart */}
        <motion.div variants={itemVariants} className="glass rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <Activity size={14} className="text-accent" />
            <h3 className="text-sm font-semibold text-foreground">Execution Time (ms)</h3>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={EXEC_TIME_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,212,255,0.06)" />
              <XAxis dataKey="sim" tick={{ fontSize: 10, fill: '#5a7a9a' }} axisLine={false} tickLine={false} label={{ value: 'Simulation #', fill: '#5a7a9a', fontSize: 10, position: 'insideBottomRight', offset: 0 }} />
              <YAxis tick={{ fontSize: 10, fill: '#5a7a9a' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={TOOLTIP_STYLE} />
              <Legend wrapperStyle={{ fontSize: 11, color: '#8ca3c0' }} />
              <Line type="monotone" dataKey="BFS" stroke="#00d4ff" strokeWidth={2} dot={{ fill: '#00d4ff', r: 3 }} />
              <Line type="monotone" dataKey="DFS" stroke="#00ff9f" strokeWidth={2} dot={{ fill: '#00ff9f', r: 3 }} />
              <Line type="monotone" dataKey="Dijkstra" stroke="#3b82f6" strokeWidth={2} dot={{ fill: '#3b82f6', r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Radar */}
      <motion.div variants={itemVariants} className="glass rounded-xl p-5">
        <div className="flex items-center gap-2 mb-4">
          <Activity size={14} className="text-primary" />
          <h3 className="text-sm font-semibold text-foreground">Algorithm Performance Comparison</h3>
        </div>
        <ResponsiveContainer width="100%" height={240}>
          <RadarChart data={RADAR_DATA}>
            <PolarGrid stroke="rgba(0,212,255,0.1)" />
            <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: '#8ca3c0' }} />
            <Radar name="BFS" dataKey="BFS" stroke="#00d4ff" fill="#00d4ff" fillOpacity={0.1} strokeWidth={2} />
            <Radar name="DFS" dataKey="DFS" stroke="#00ff9f" fill="#00ff9f" fillOpacity={0.1} strokeWidth={2} />
            <Radar name="Dijkstra" dataKey="Dijkstra" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.1} strokeWidth={2} />
            <Legend wrapperStyle={{ fontSize: 11, color: '#8ca3c0' }} />
            <Tooltip contentStyle={TOOLTIP_STYLE} />
          </RadarChart>
        </ResponsiveContainer>
      </motion.div>
    </motion.div>
  )
}
