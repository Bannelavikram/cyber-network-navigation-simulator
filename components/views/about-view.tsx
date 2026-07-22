'use client'

import { motion } from 'framer-motion'
import { Network, Cpu, Shield, BookOpen, Target, Code2, Lightbulb, ChevronRight } from 'lucide-react'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
}
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
}

const technologies = [
  { name: 'React 19', color: '#61dafb', category: 'Frontend' },
  { name: 'Next.js 16', color: '#ffffff', category: 'Framework' },
  { name: 'TypeScript', color: '#3178c6', category: 'Language' },
  { name: 'Tailwind CSS', color: '#38bdf8', category: 'Styling' },
  { name: 'Framer Motion', color: '#ff0080', category: 'Animation' },
  { name: 'Recharts', color: '#00d4ff', category: 'Charts' },
  { name: 'Graph Theory', color: '#00ff9f', category: 'DSA' },
  { name: 'BFS / DFS', color: '#00ff9f', category: 'DSA' },
  { name: "Dijkstra's", color: '#3b82f6', category: 'DSA' },
]

const dsaConcepts = [
  { concept: 'Graph Representation', detail: 'Adjacency list for O(1) neighbor lookup' },
  { concept: 'BFS (Queue)', detail: 'FIFO queue for level-order traversal' },
  { concept: 'DFS (Recursion)', detail: 'Stack-based depth-first exploration' },
  { concept: "Dijkstra's (Min-Heap)", detail: 'Priority queue for greedy shortest path' },
  { concept: 'Visited Tracking', detail: 'Set data structure for O(1) lookup' },
  { concept: 'Path Reconstruction', detail: 'Parent map backtracking from destination' },
]

const futureScope = [
  'Bellman-Ford algorithm for negative weights',
  'A* algorithm with heuristic for faster routing',
  'Floyd-Warshall for all-pairs shortest paths',
  'Real-time packet loss simulation',
  'VLAN and subnet visualization',
  'Import/export custom network topologies',
  'Multiplayer collaborative simulation',
  'Mobile-responsive touch interface',
]

const objectives = [
  'Visualize how data packets traverse network topologies',
  'Compare BFS, DFS, and Dijkstra in real graph scenarios',
  'Demonstrate graph theory in an enterprise context',
  'Build intuition for algorithm trade-offs in routing',
]

export default function AboutView() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="h-full overflow-y-auto p-6 space-y-6"
    >
      {/* Hero */}
      <motion.div
        variants={itemVariants}
        className="glass rounded-xl p-6 flex items-start gap-5"
        style={{ borderColor: 'rgba(0,212,255,0.2)' }}
      >
        <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 glow-cyan">
          <Shield size={24} className="text-primary" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-foreground mb-1">Cyber Network Navigation Simulator</h1>
          <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">
            A graph-based network routing simulator that visualizes how data packets travel through enterprise computer networks
            using fundamental Data Structures and Algorithms. Built to demonstrate BFS, DFS, and Dijkstra in a real-world
            cybersecurity and network engineering context.
          </p>
          <div className="flex items-center gap-2 mt-3">
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-primary/10 text-primary border border-primary/20">v2.0</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-accent/10 text-accent border border-accent/20">Educational</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-500/10 text-blue-400 border border-blue-500/20">DSA Project</span>
          </div>
        </div>
      </motion.div>

      {/* Objectives + Technologies */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Objectives */}
        <motion.div variants={itemVariants} className="glass rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <Target size={14} className="text-primary" />
            <h2 className="text-sm font-semibold text-foreground">Project Objectives</h2>
          </div>
          <ul className="space-y-2.5">
            {objectives.map((obj, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm text-foreground/80">
                <ChevronRight size={14} className="text-primary mt-0.5 shrink-0" />
                {obj}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Technologies */}
        <motion.div variants={itemVariants} className="glass rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <Code2 size={14} className="text-accent" />
            <h2 className="text-sm font-semibold text-foreground">Technologies Used</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {technologies.map((tech) => (
              <span
                key={tech.name}
                className="px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-default transition-all hover:scale-105"
                style={{
                  background: `${tech.color}12`,
                  color: tech.color,
                  border: `1px solid ${tech.color}30`,
                }}
              >
                {tech.name}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* DSA Concepts */}
      <motion.div variants={itemVariants} className="glass rounded-xl p-5">
        <div className="flex items-center gap-2 mb-4">
          <Cpu size={14} className="text-primary" />
          <h2 className="text-sm font-semibold text-foreground">DSA Concepts Applied</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {dsaConcepts.map((item, i) => (
            <div
              key={i}
              className="p-3 rounded-lg bg-muted/30 border border-border hover:border-primary/30 transition-colors"
            >
              <p className="text-xs font-semibold text-foreground mb-1">{item.concept}</p>
              <p className="text-[11px] text-muted-foreground">{item.detail}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Network breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {[
          {
            icon: <Network size={16} />,
            title: 'Graph-Based Simulation',
            desc: 'The network is modeled as an undirected weighted graph. Each device is a node with (x,y) coordinates, and each link is an edge with a cost weight representing latency or bandwidth.',
            color: '#00d4ff',
          },
          {
            icon: <Cpu size={16} />,
            title: 'Algorithm Visualization',
            desc: 'Each algorithm traverses the graph differently. BFS explores breadth-wise, DFS dives deep, and Dijkstra picks the lowest-cost node at each step. The simulator shows the traversal order live.',
            color: '#00ff9f',
          },
          {
            icon: <Shield size={16} />,
            title: 'Cyber Security Context',
            desc: 'The topology reflects a real enterprise network with PCs, laptops, routers, switches, firewalls, VPN gateways, servers, DNS, DHCP, and surveillance devices.',
            color: '#3b82f6',
          },
        ].map((card, i) => (
          <motion.div
            key={i}
            variants={itemVariants}
            className="glass glass-hover rounded-xl p-5"
            style={{ borderColor: `${card.color}22` }}
          >
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center mb-3"
              style={{ background: `${card.color}12`, color: card.color, border: `1px solid ${card.color}30` }}
            >
              {card.icon}
            </div>
            <h3 className="text-sm font-semibold text-foreground mb-2">{card.title}</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">{card.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Future Scope */}
      <motion.div variants={itemVariants} className="glass rounded-xl p-5">
        <div className="flex items-center gap-2 mb-4">
          <Lightbulb size={14} className="text-accent" />
          <h2 className="text-sm font-semibold text-foreground">Future Scope</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {futureScope.map((item, i) => (
            <div key={i} className="flex items-center gap-2 text-xs text-foreground/80">
              <span className="w-1 h-1 rounded-full bg-accent shrink-0" />
              {item}
            </div>
          ))}
        </div>
      </motion.div>

      {/* How to use */}
      <motion.div variants={itemVariants} className="glass rounded-xl p-5">
        <div className="flex items-center gap-2 mb-4">
          <BookOpen size={14} className="text-primary" />
          <h2 className="text-sm font-semibold text-foreground">How to Use</h2>
        </div>
        <ol className="space-y-2">
          {[
            'Navigate to Simulation using the sidebar or Dashboard quick actions.',
            'Select an algorithm: BFS, DFS, or Dijkstra.',
            'Choose a Source Device and a Destination Device from the dropdowns.',
            'Click Start Analysis to run the simulation and watch the packet travel.',
            'Review the Analysis Report for path, hop count, and execution time.',
            'Use Reset to clear and try different configurations.',
            'Visit Algorithms to learn the theory behind each method.',
          ].map((step, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-foreground/80">
              <span className="w-5 h-5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                {i + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
      </motion.div>
    </motion.div>
  )
}
