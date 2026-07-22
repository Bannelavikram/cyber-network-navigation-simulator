'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Play, RotateCcw, Shuffle, Download, ChevronDown,
  ArrowRight, Zap, Activity, CheckCircle2, XCircle,
  Clock, Route, Server, Database, Shield, Router,
  Monitor, Laptop, Wifi, Printer, Video, RefreshCw,
} from 'lucide-react'
import { NODES, EDGES, buildAdjacencyList, bfs, dfs, dijkstra } from '@/lib/network-data'

const adj = buildAdjacencyList(EDGES)

type AlgoId = 'bfs' | 'dfs' | 'dijkstra'

const algoColors: Record<AlgoId, string> = {
  bfs: '#00d4ff',
  dfs: '#00ff9f',
  dijkstra: '#3b82f6',
}

function getNodeIcon(type: string, size = 14) {
  switch (type) {
    case 'pc': return <Monitor size={size} />
    case 'laptop': return <Laptop size={size} />
    case 'router': return <Router size={size} />
    case 'switch': return <RefreshCw size={size} />
    case 'firewall': return <Shield size={size} />
    case 'server': return <Server size={size} />
    case 'database': return <Database size={size} />
    case 'dns':
    case 'dhcp': return <Server size={size} />
    case 'vpn': return <Shield size={size} />
    case 'ap': return <Wifi size={size} />
    case 'printer': return <Printer size={size} />
    case 'camera': return <Video size={size} />
    default: return <Monitor size={size} />
  }
}

function getNodeColors(type: string) {
  switch (type) {
    case 'router': return '#00d4ff'
    case 'firewall': return '#ef4444'
    case 'switch': return '#3b82f6'
    case 'server':
    case 'dns':
    case 'dhcp': return '#00ff9f'
    case 'database': return '#a78bfa'
    case 'vpn': return '#f59e0b'
    default: return '#8ca3c0'
  }
}

const NODE_R = 26

interface SimResult {
  algorithm: AlgoId
  source: string
  destination: string
  path: string[]
  visited: string[]
  cost: number
  found: boolean
  execTime: number
}

function SelectBox({ label, value, options, onChange }: { label: string; value: string; options: { value: string; label: string }[]; onChange: (v: string) => void }) {
  return (
    <div>
      <label className="block text-[10px] font-semibold tracking-wider uppercase text-muted-foreground mb-1">{label}</label>
      <div className="relative">
        <select
          value={value}
          onChange={e => onChange(e.target.value)}
          className="w-full h-9 pl-3 pr-8 text-xs bg-input border border-border rounded-lg text-foreground appearance-none focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all cursor-pointer"
        >
          {options.map(o => (
            <option key={o.value} value={o.value} className="bg-card">{o.label}</option>
          ))}
        </select>
        <ChevronDown size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
      </div>
    </div>
  )
}

export default function SimulationView() {
  const [algorithm, setAlgorithm] = useState<AlgoId>('dijkstra')
  const [source, setSource] = useState('PC1')
  const [destination, setDestination] = useState('DATABASE')
  const [result, setResult] = useState<SimResult | null>(null)
  const [isRunning, setIsRunning] = useState(false)
  const [animationStep, setAnimationStep] = useState(-1)
  const [activeEdgeIndex, setActiveEdgeIndex] = useState(-1)

  const nodeOptions = NODES.map(n => ({ value: n.id, label: `${n.label} (${n.id})` }))
  const algoOptions = [
    { value: 'bfs', label: 'BFS — Breadth-First Search' },
    { value: 'dfs', label: 'DFS — Depth-First Search' },
    { value: 'dijkstra', label: "Dijkstra's Algorithm" },
  ]

  const runSimulation = useCallback(async () => {
    if (source === destination) return
    setIsRunning(true)
    setResult(null)
    setAnimationStep(-1)
    setActiveEdgeIndex(-1)

    const t0 = performance.now()
    let res: { path: string[]; visited: string[]; cost: number }
    if (algorithm === 'bfs') res = bfs(source, destination, adj)
    else if (algorithm === 'dfs') res = dfs(source, destination, adj)
    else res = dijkstra(source, destination, adj)
    const execTime = +(performance.now() - t0).toFixed(3)

    const simResult: SimResult = {
      algorithm,
      source,
      destination,
      path: res.path,
      visited: res.visited,
      cost: res.cost,
      found: res.path.length > 0,
      execTime,
    }

    // Animate visited nodes
    for (let i = 0; i < res.visited.length; i++) {
      await new Promise(r => setTimeout(r, 120))
      setAnimationStep(i)
    }
    await new Promise(r => setTimeout(r, 300))

    // Animate path edges
    for (let i = 0; i < res.path.length - 1; i++) {
      await new Promise(r => setTimeout(r, 250))
      setActiveEdgeIndex(i)
    }

    setResult(simResult)
    setIsRunning(false)
  }, [algorithm, source, destination])

  const reset = () => {
    setResult(null)
    setAnimationStep(-1)
    setActiveEdgeIndex(-1)
    setIsRunning(false)
  }

  const randomPath = () => {
    const ids = NODES.map(n => n.id)
    const src = ids[Math.floor(Math.random() * ids.length)]
    let dst = ids[Math.floor(Math.random() * ids.length)]
    while (dst === src) dst = ids[Math.floor(Math.random() * ids.length)]
    setSource(src)
    setDestination(dst)
    setResult(null)
    setAnimationStep(-1)
    setActiveEdgeIndex(-1)
  }

  const exportResult = () => {
    if (!result) return
    const data = JSON.stringify(result, null, 2)
    const blob = new Blob([data], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `simulation-${result.algorithm}-${Date.now()}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const algoColor = algoColors[algorithm]
  const visitedSet = new Set(result ? result.visited : animationStep >= 0 && !result ? [] : [])
  // Build visited set for animation
  const currentVisited = new Set<string>()
  if (!result && animationStep >= 0) {
    // during animation, track which nodes we ran the algo with
  }

  // Determine which nodes are "visited" so far during animation
  const allVisited = result
    ? new Set(result.visited)
    : (() => {
        const set = new Set<string>()
        return set
      })()

  // path node set
  const pathSet = result ? new Set(result.path) : new Set<string>()

  const SVG_W = 1140
  const SVG_H = 700

  return (
    <div className="h-full flex overflow-hidden">
      {/* Left panel: controls */}
      <div className="w-72 shrink-0 border-r border-border flex flex-col overflow-y-auto">
        {/* Route Simulator header */}
        <div className="px-5 py-4 border-b border-border">
          <div className="flex items-center gap-2">
            <Zap size={14} className="text-primary" />
            <h2 className="text-sm font-bold text-foreground">Route Simulator</h2>
          </div>
        </div>

        <div className="p-4 space-y-4 flex-1">
          <SelectBox
            label="Algorithm"
            value={algorithm}
            options={algoOptions}
            onChange={v => { setAlgorithm(v as AlgoId); reset() }}
          />
          <SelectBox
            label="Source Device"
            value={source}
            options={nodeOptions}
            onChange={v => { setSource(v); reset() }}
          />
          <SelectBox
            label="Destination Device"
            value={destination}
            options={nodeOptions}
            onChange={v => { setDestination(v); reset() }}
          />

          {/* Algorithm badge */}
          <div className="flex items-center gap-2 p-3 rounded-lg" style={{ background: `${algoColor}10`, border: `1px solid ${algoColor}30` }}>
            <Activity size={12} style={{ color: algoColor }} />
            <span className="text-xs font-bold font-mono" style={{ color: algoColor }}>
              {algorithm.toUpperCase()}
            </span>
            <span className="text-[10px] text-muted-foreground ml-auto">
              {algorithm === 'dijkstra' ? 'Weighted' : 'Unweighted'}
            </span>
          </div>

          {/* Action buttons */}
          <div className="space-y-2">
            <motion.button
              onClick={runSimulation}
              disabled={isRunning || source === destination}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                background: isRunning ? `${algoColor}20` : `${algoColor}15`,
                color: algoColor,
                border: `1px solid ${algoColor}40`,
              }}
            >
              {isRunning ? (
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}>
                  <RefreshCw size={13} />
                </motion.div>
              ) : (
                <Play size={13} />
              )}
              {isRunning ? 'Simulating...' : 'Start Analysis'}
            </motion.button>

            <div className="grid grid-cols-2 gap-2">
              <motion.button
                onClick={reset}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-medium bg-destructive/10 text-destructive border border-destructive/20 hover:bg-destructive/20 transition-all"
              >
                <RotateCcw size={12} /> Reset
              </motion.button>
              <motion.button
                onClick={randomPath}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-medium bg-accent/10 text-accent border border-accent/20 hover:bg-accent/20 transition-all"
              >
                <Shuffle size={12} /> Random
              </motion.button>
            </div>

            {result && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={exportResult}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="w-full flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-medium bg-muted/50 text-muted-foreground border border-border hover:text-foreground transition-all"
              >
                <Download size={12} /> Export Result
              </motion.button>
            )}
          </div>
        </div>

        {/* Analysis Report */}
        <div className="border-t border-border p-4">
          <div className="flex items-center gap-2 mb-3">
            <Route size={13} className="text-primary" />
            <h3 className="text-xs font-semibold text-foreground">Analysis Report</h3>
          </div>

          <div className="grid grid-cols-2 gap-2 mb-3">
            <div className="p-2.5 rounded-lg bg-muted/30 border border-border">
              <p className="text-[10px] text-muted-foreground">Algorithm</p>
              <p className="text-xs font-bold font-mono" style={{ color: algoColor }}>
                {algorithm.toUpperCase()}
              </p>
            </div>
            <div className="p-2.5 rounded-lg bg-muted/30 border border-border">
              <p className="text-[10px] text-muted-foreground">Nodes Visited</p>
              <p className="text-xs font-bold text-foreground">{result ? result.visited.length : '—'}</p>
            </div>
            <div className="p-2.5 rounded-lg bg-muted/30 border border-border">
              <p className="text-[10px] text-muted-foreground">Distance / Hops</p>
              <p className="text-xs font-bold text-foreground">{result ? result.cost : '—'}</p>
            </div>
            <div className="p-2.5 rounded-lg bg-muted/30 border border-border">
              <p className="text-[10px] text-muted-foreground">Exec Time</p>
              <p className="text-xs font-bold font-mono text-foreground">
                {result ? `${result.execTime}ms` : '—'}
              </p>
            </div>
          </div>

          {/* Status */}
          <div className="flex items-center gap-2 mb-3">
            {!result ? (
              <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Clock size={12} /> Waiting for simulation
              </span>
            ) : result.found ? (
              <span className="flex items-center gap-1.5 text-xs text-accent font-semibold">
                <CheckCircle2 size={12} /> Path Found
              </span>
            ) : (
              <span className="flex items-center gap-1.5 text-xs text-destructive font-semibold">
                <XCircle size={12} /> No Path
              </span>
            )}
          </div>

          {/* Shortest path display */}
          {result && result.found && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
              <p className="text-[10px] text-muted-foreground mb-2">Shortest Path</p>
              <div className="flex flex-wrap gap-1 items-center">
                {result.path.map((nodeId, i) => {
                  const node = NODES.find(n => n.id === nodeId)
                  return (
                    <span key={nodeId} className="flex items-center gap-1">
                      <span
                        className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold"
                        style={{ background: `${algoColor}15`, color: algoColor, border: `1px solid ${algoColor}30` }}
                      >
                        {node?.label ?? nodeId}
                      </span>
                      {i < result.path.length - 1 && <ArrowRight size={9} className="text-muted-foreground shrink-0" />}
                    </span>
                  )
                })}
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Right: Network visualization */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="px-4 py-2 border-b border-border flex items-center gap-4 shrink-0 bg-card/20">
          <span className="text-[10px] font-semibold tracking-wider uppercase text-muted-foreground">Network Map</span>
          <div className="flex items-center gap-3 ml-auto">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-muted-foreground" />
              <span className="text-[10px] text-muted-foreground">Normal</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-yellow-400" />
              <span className="text-[10px] text-muted-foreground">Visited</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full" style={{ background: algoColor }} />
              <span className="text-[10px] text-muted-foreground">Active Path</span>
            </div>
          </div>
        </div>
        <div className="flex-1 overflow-hidden">
          <svg width="100%" height="100%" viewBox={`0 0 ${SVG_W} ${SVG_H}`} className="select-none">
            {/* Edges */}
            {EDGES.map((edge, ei) => {
              const src = NODES.find(n => n.id === edge.source)
              const dst = NODES.find(n => n.id === edge.target)
              if (!src || !dst) return null

              // Check if this edge is on the active path
              const onPath = result?.path ? (() => {
                for (let i = 0; i < result.path.length - 1; i++) {
                  if (
                    (result.path[i] === edge.source && result.path[i + 1] === edge.target) ||
                    (result.path[i] === edge.target && result.path[i + 1] === edge.source)
                  ) return true
                }
                return false
              })() : false

              return (
                <line
                  key={edge.id}
                  x1={src.x} y1={src.y}
                  x2={dst.x} y2={dst.y}
                  stroke={onPath ? algoColor : 'rgba(0,212,255,0.15)'}
                  strokeWidth={onPath ? 2.5 : 1.5}
                  strokeDasharray={onPath ? 'none' : '4 3'}
                  style={onPath ? { filter: `drop-shadow(0 0 4px ${algoColor})` } : {}}
                />
              )
            })}

            {/* Animated packet on path */}
            {result && result.found && result.path.length >= 2 && (
              (() => {
                const pathEdges = result.path.slice(0, -1).map((id, i) => {
                  const src = NODES.find(n => n.id === id)!
                  const dst = NODES.find(n => n.id === result.path[i + 1])!
                  return { src, dst, index: i }
                })

                return pathEdges.map((pe, i) => (
                  <motion.circle
                    key={`packet-${i}`}
                    r={5}
                    fill={algoColor}
                    style={{ filter: `drop-shadow(0 0 6px ${algoColor})` }}
                    initial={{ cx: pe.src.x, cy: pe.src.y, opacity: 0 }}
                    animate={{ cx: pe.dst.x, cy: pe.dst.y, opacity: [0, 1, 1, 0] }}
                    transition={{
                      duration: 0.8,
                      delay: i * 0.6,
                      repeat: Infinity,
                      repeatDelay: (pathEdges.length - 1) * 0.6 + 0.5,
                    }}
                  />
                ))
              })()
            )}

            {/* Nodes */}
            {NODES.map(node => {
              const isPath = pathSet.has(node.id)
              const isVisited = allVisited.has(node.id)
              const isSource = node.id === source
              const isDest = node.id === destination
              const baseColor = getNodeColors(node.type)
              const strokeColor = isPath ? algoColor : isVisited ? '#f59e0b' : isSource || isDest ? '#00d4ff' : baseColor
              const fillColor = isPath
                ? `${algoColor}25`
                : isVisited
                ? 'rgba(245,158,11,0.15)'
                : isSource || isDest
                ? 'rgba(0,212,255,0.15)'
                : `${baseColor}15`

              return (
                <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
                  {(isSource || isDest) && (
                    <circle
                      r={NODE_R + 10}
                      fill="none"
                      stroke={isSource ? algoColor : '#00ff9f'}
                      strokeWidth={1}
                      opacity={0.25}
                      style={{ animation: 'node-pulse 1.5s ease-in-out infinite' }}
                    />
                  )}
                  <circle
                    r={NODE_R}
                    fill={fillColor}
                    stroke={strokeColor}
                    strokeWidth={isPath ? 2.5 : 1.5}
                    style={{
                      filter: isPath
                        ? `drop-shadow(0 0 8px ${algoColor})`
                        : `drop-shadow(0 0 3px ${strokeColor}80)`,
                      transition: 'all 0.3s',
                    }}
                  />
                  <foreignObject x={-10} y={-10} width={20} height={20}>
                    <div className="flex items-center justify-center w-full h-full" style={{ color: strokeColor }}>
                      {getNodeIcon(node.type, 13)}
                    </div>
                  </foreignObject>
                  <text
                    y={NODE_R + 14}
                    textAnchor="middle"
                    fill={strokeColor}
                    fontSize={9}
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight={isPath ? '700' : '500'}
                  >
                    {node.label}
                  </text>
                  {isSource && (
                    <text y={-NODE_R - 6} textAnchor="middle" fill={algoColor} fontSize={8} fontWeight="bold">SRC</text>
                  )}
                  {isDest && (
                    <text y={-NODE_R - 6} textAnchor="middle" fill="#00ff9f" fontSize={8} fontWeight="bold">DST</text>
                  )}
                </g>
              )
            })}
          </svg>
        </div>
      </div>
    </div>
  )
}
