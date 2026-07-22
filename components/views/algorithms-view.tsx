'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, CheckCircle, XCircle, Clock, MemoryStick, Zap, Network, ChevronRight } from 'lucide-react'
import type { ViewId } from '../sidebar'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
}
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
}

const algorithms = [
  {
    id: 'bfs',
    name: 'Breadth-First Search',
    abbr: 'BFS',
    color: '#00d4ff',
    bgColor: 'rgba(0,212,255,0.08)',
    borderColor: 'rgba(0,212,255,0.2)',
    tagColor: 'rgba(0,212,255,0.15)',
    description:
      'BFS explores all neighbor nodes at the current depth before moving on to nodes at the next depth level. It uses a FIFO queue to track nodes to visit next.',
    principle: [
      'Start at source node, add to queue',
      'Dequeue a node, mark as visited',
      'Add all unvisited neighbors to queue',
      'Repeat until destination is reached',
    ],
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V)',
    advantages: [
      'Guarantees shortest path in unweighted graphs',
      'Finds all nodes at a given distance',
      'Complete algorithm — always finds a solution',
    ],
    disadvantages: [
      'Memory-intensive — stores all nodes at current level',
      'Not optimal for weighted graphs',
      'Slow for deep graphs with few branches',
    ],
    applications: [
      'Peer-to-peer networks (finding nearest peers)',
      'Social network friend suggestions',
      'Web crawlers and indexing',
      'GPS navigation shortest routes',
    ],
    useCaseInNetwork: 'Finds the path with the fewest hops between two network devices, regardless of link weight.',
  },
  {
    id: 'dfs',
    name: 'Depth-First Search',
    abbr: 'DFS',
    color: '#00ff9f',
    bgColor: 'rgba(0,255,159,0.08)',
    borderColor: 'rgba(0,255,159,0.2)',
    tagColor: 'rgba(0,255,159,0.15)',
    description:
      'DFS explores as far as possible along each branch before backtracking. It uses a stack (or recursion) and is excellent for topological sorting and cycle detection.',
    principle: [
      'Start at source node, mark as visited',
      'Pick an unvisited neighbor and recurse',
      'If no unvisited neighbors, backtrack',
      'Continue until destination is found',
    ],
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V)',
    advantages: [
      'Memory-efficient — stores only current path',
      'Simple recursive implementation',
      'Good for detecting cycles in a graph',
    ],
    disadvantages: [
      'Does not guarantee shortest path',
      'Can get trapped in long paths first',
      'May not terminate without visited tracking',
    ],
    applications: [
      'Network topology discovery',
      'Routing table computation',
      'Detecting network loops',
      'Maze and puzzle solving',
    ],
    useCaseInNetwork: 'Explores all reachable devices from a source, useful for network discovery and topology mapping.',
  },
  {
    id: 'dijkstra',
    name: "Dijkstra's Algorithm",
    abbr: 'Dijkstra',
    color: '#3b82f6',
    bgColor: 'rgba(59,130,246,0.08)',
    borderColor: 'rgba(59,130,246,0.2)',
    tagColor: 'rgba(59,130,246,0.15)',
    description:
      "Dijkstra's algorithm finds the shortest path between nodes in a weighted graph. It greedily picks the nearest unvisited node, making it optimal for network routing.",
    principle: [
      'Assign distance 0 to source, ∞ to others',
      'Pick unvisited node with smallest distance',
      'Update neighbors if shorter path found',
      'Mark node visited, repeat until destination',
    ],
    timeComplexity: 'O((V + E) log V)',
    spaceComplexity: 'O(V)',
    advantages: [
      'Guarantees shortest path in weighted graphs',
      'Widely used in real routing protocols',
      'Handles varying link costs accurately',
    ],
    disadvantages: [
      'Cannot handle negative edge weights',
      'Slower than BFS for unweighted graphs',
      'Requires priority queue for efficiency',
    ],
    applications: [
      'OSPF routing protocol',
      'IS-IS routing protocol',
      'GPS and mapping applications',
      'Network QoS path optimization',
    ],
    useCaseInNetwork: 'Finds the lowest-cost path in weighted networks, where edge weights represent latency, bandwidth cost, or hop count.',
  },
]

interface AlgorithmsViewProps {
  onNavigate: (view: ViewId) => void
}

export default function AlgorithmsView({ onNavigate }: AlgorithmsViewProps) {
  const [selectedAlgo, setSelectedAlgo] = useState<string>('bfs')
  const algo = algorithms.find(a => a.id === selectedAlgo)!

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="h-full flex overflow-hidden"
    >
      {/* Left: Algorithm selector */}
      <div className="w-64 shrink-0 border-r border-border p-4 space-y-2 overflow-y-auto">
        <p className="text-[10px] font-semibold tracking-widest uppercase text-muted-foreground mb-3 px-1">
          Select Algorithm
        </p>
        {algorithms.map(a => (
          <motion.button
            key={a.id}
            onClick={() => setSelectedAlgo(a.id)}
            whileHover={{ x: 2 }}
            whileTap={{ scale: 0.98 }}
            className="w-full text-left p-3 rounded-xl transition-all"
            style={{
              background: selectedAlgo === a.id ? a.bgColor : 'transparent',
              border: `1px solid ${selectedAlgo === a.id ? a.borderColor : 'rgba(255,255,255,0.05)'}`,
            }}
          >
            <div className="flex items-center justify-between mb-1.5">
              <span
                className="text-[10px] font-bold font-mono px-2 py-0.5 rounded"
                style={{ background: a.tagColor, color: a.color }}
              >
                {a.abbr}
              </span>
              {selectedAlgo === a.id && <ChevronRight size={12} style={{ color: a.color }} />}
            </div>
            <p className="text-xs font-medium text-foreground">{a.name}</p>
            <p className="text-[10px] text-muted-foreground mt-0.5 font-mono">{a.timeComplexity}</p>
          </motion.button>
        ))}

        {/* Run in simulation button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => onNavigate('simulation')}
          className="w-full mt-4 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-all"
        >
          <Play size={13} />
          Run Simulation
        </motion.button>
      </div>

      {/* Right: Detail panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedAlgo}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="flex-1 overflow-y-auto p-6 space-y-5"
        >
          {/* Header */}
          <div className="flex items-start gap-4">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center text-xl font-black font-mono shrink-0"
              style={{ background: algo.bgColor, color: algo.color, border: `2px solid ${algo.borderColor}` }}
            >
              {algo.abbr.slice(0, 3)}
            </div>
            <div>
              <h2 className="text-xl font-bold text-foreground">{algo.name}</h2>
              <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{algo.description}</p>
            </div>
          </div>

          {/* Complexity badges */}
          <div className="flex gap-3">
            <div className="flex items-center gap-2 px-3 py-2 glass rounded-lg">
              <Clock size={13} style={{ color: algo.color }} />
              <div>
                <p className="text-[10px] text-muted-foreground">Time Complexity</p>
                <code className="text-sm font-mono font-bold" style={{ color: algo.color }}>{algo.timeComplexity}</code>
              </div>
            </div>
            <div className="flex items-center gap-2 px-3 py-2 glass rounded-lg">
              <MemoryStick size={13} style={{ color: algo.color }} />
              <div>
                <p className="text-[10px] text-muted-foreground">Space Complexity</p>
                <code className="text-sm font-mono font-bold" style={{ color: algo.color }}>{algo.spaceComplexity}</code>
              </div>
            </div>
          </div>

          {/* Working Principle */}
          <div className="glass rounded-xl p-5" style={{ borderColor: algo.borderColor }}>
            <div className="flex items-center gap-2 mb-3">
              <Zap size={14} style={{ color: algo.color }} />
              <h3 className="text-sm font-semibold text-foreground">Working Principle</h3>
            </div>
            <ol className="space-y-2">
              {algo.principle.map((step, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span
                    className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5"
                    style={{ background: algo.bgColor, color: algo.color, border: `1px solid ${algo.borderColor}` }}
                  >
                    {i + 1}
                  </span>
                  <span className="text-sm text-foreground/80">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Advantages & Disadvantages */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="glass rounded-xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <CheckCircle size={13} className="text-accent" />
                <h3 className="text-xs font-semibold text-foreground">Advantages</h3>
              </div>
              <ul className="space-y-1.5">
                {algo.advantages.map((a, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-foreground/80">
                    <span className="w-1 h-1 rounded-full bg-accent mt-1.5 shrink-0" />
                    {a}
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass rounded-xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <XCircle size={13} className="text-destructive" />
                <h3 className="text-xs font-semibold text-foreground">Disadvantages</h3>
              </div>
              <ul className="space-y-1.5">
                {algo.disadvantages.map((d, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-foreground/80">
                    <span className="w-1 h-1 rounded-full bg-destructive mt-1.5 shrink-0" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Real-world applications */}
          <div className="glass rounded-xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <Network size={13} style={{ color: algo.color }} />
              <h3 className="text-sm font-semibold text-foreground">Real-World Networking Applications</h3>
            </div>
            <div className="grid grid-cols-2 gap-2 mb-3">
              {algo.applications.map((app, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 text-xs px-3 py-2 rounded-lg"
                  style={{ background: algo.bgColor, border: `1px solid ${algo.borderColor}` }}
                >
                  <span className="w-1 h-1 rounded-full shrink-0" style={{ background: algo.color }} />
                  <span className="text-foreground/80">{app}</span>
                </div>
              ))}
            </div>
            <div className="p-3 rounded-lg bg-muted/50 border border-border">
              <p className="text-xs text-muted-foreground">
                <span className="font-semibold" style={{ color: algo.color }}>In this simulator: </span>
                {algo.useCaseInNetwork}
              </p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  )
}
