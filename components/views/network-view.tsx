'use client'

import { useState, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Monitor, Laptop, Router, Server, Database, Shield,
  Wifi, Printer, Video, X, Info, ZoomIn, ZoomOut,
  Maximize2, RefreshCw
} from 'lucide-react'
import { NODES, EDGES, type NetworkNode } from '@/lib/network-data'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.4 } },
}

function getNodeIcon(type: string, size = 16) {
  switch (type) {
    case 'pc': return <Monitor size={size} />
    case 'laptop': return <Laptop size={size} />
    case 'router': return <Router size={size} />
    case 'switch': return <RefreshCw size={size} />
    case 'firewall': return <Shield size={size} />
    case 'server': return <Server size={size} />
    case 'database': return <Database size={size} />
    case 'dns': return <Server size={size} />
    case 'dhcp': return <Server size={size} />
    case 'vpn': return <Shield size={size} />
    case 'ap': return <Wifi size={size} />
    case 'printer': return <Printer size={size} />
    case 'camera': return <Video size={size} />
    default: return <Monitor size={size} />
  }
}

function getNodeColors(type: string, status: string) {
  if (status === 'warning') return { stroke: '#f59e0b', fill: 'rgba(245,158,11,0.15)', text: '#f59e0b' }
  switch (type) {
    case 'router': return { stroke: '#00d4ff', fill: 'rgba(0,212,255,0.15)', text: '#00d4ff' }
    case 'firewall': return { stroke: '#ef4444', fill: 'rgba(239,68,68,0.15)', text: '#ef4444' }
    case 'switch': return { stroke: '#3b82f6', fill: 'rgba(59,130,246,0.15)', text: '#3b82f6' }
    case 'server':
    case 'dns':
    case 'dhcp': return { stroke: '#00ff9f', fill: 'rgba(0,255,159,0.15)', text: '#00ff9f' }
    case 'database': return { stroke: '#a78bfa', fill: 'rgba(167,139,250,0.15)', text: '#a78bfa' }
    case 'vpn': return { stroke: '#f59e0b', fill: 'rgba(245,158,11,0.15)', text: '#f59e0b' }
    default: return { stroke: '#8ca3c0', fill: 'rgba(140,163,192,0.1)', text: '#8ca3c0' }
  }
}

const NODE_R = 28

interface NodeInfoPanelProps {
  node: NetworkNode
  onClose: () => void
}

function NodeInfoPanel({ node, onClose }: NodeInfoPanelProps) {
  const colors = getNodeColors(node.type, node.status)
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="absolute top-4 right-4 w-64 glass rounded-xl p-4 z-20"
      style={{ borderColor: colors.stroke + '44' }}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: colors.fill, color: colors.stroke }}
          >
            {getNodeIcon(node.type, 14)}
          </div>
          <div>
            <p className="text-sm font-bold" style={{ color: colors.stroke }}>{node.label}</p>
            <p className="text-[10px] text-muted-foreground capitalize">{node.type}</p>
          </div>
        </div>
        <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors">
          <X size={14} />
        </button>
      </div>
      <div className="space-y-2 text-xs">
        <div className="flex justify-between">
          <span className="text-muted-foreground">IP Address</span>
          <code className="font-mono text-foreground">{node.ip}</code>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Node ID</span>
          <code className="font-mono text-foreground">{node.id}</code>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Status</span>
          <span
            className="font-semibold capitalize"
            style={{ color: node.status === 'active' ? '#00ff9f' : node.status === 'warning' ? '#f59e0b' : '#8ca3c0' }}
          >
            {node.status}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Connections</span>
          <span className="text-foreground">
            {EDGES.filter(e => e.source === node.id || e.target === node.id).length}
          </span>
        </div>
      </div>
    </motion.div>
  )
}

export default function NetworkView() {
  const [selectedNode, setSelectedNode] = useState<NetworkNode | null>(null)
  const [zoom, setZoom] = useState(1)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const svgRef = useRef<SVGSVGElement>(null)

  const SVG_W = 1200
  const SVG_H = 760

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if ((e.target as Element).closest('[data-node]')) return
    setIsDragging(true)
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y })
  }, [pan])

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging) return
    setPan({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y })
  }, [isDragging, dragStart])

  const handleMouseUp = useCallback(() => setIsDragging(false), [])

  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault()
    setZoom(z => Math.max(0.4, Math.min(2, z - e.deltaY * 0.001)))
  }, [])

  const resetView = () => { setZoom(1); setPan({ x: 0, y: 0 }) }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="h-full flex flex-col overflow-hidden relative"
    >
      {/* Toolbar */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-border shrink-0">
        <div className="flex items-center gap-2">
          <Info size={13} className="text-primary" />
          <span className="text-xs text-muted-foreground">Click a node for details. Drag to pan. Scroll to zoom.</span>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setZoom(z => Math.min(2, z + 0.15))} className="w-7 h-7 glass glass-hover rounded-lg flex items-center justify-center text-muted-foreground hover:text-primary transition-colors">
            <ZoomIn size={13} />
          </button>
          <button onClick={() => setZoom(z => Math.max(0.4, z - 0.15))} className="w-7 h-7 glass glass-hover rounded-lg flex items-center justify-center text-muted-foreground hover:text-primary transition-colors">
            <ZoomOut size={13} />
          </button>
          <button onClick={resetView} className="w-7 h-7 glass glass-hover rounded-lg flex items-center justify-center text-muted-foreground hover:text-primary transition-colors">
            <Maximize2 size={13} />
          </button>
          <span className="text-xs font-mono text-muted-foreground">{Math.round(zoom * 100)}%</span>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 px-5 py-2 border-b border-border shrink-0 bg-card/20 flex-wrap">
        {[
          { label: 'Active Node', color: '#00d4ff' },
          { label: 'Server/DNS', color: '#00ff9f' },
          { label: 'Firewall', color: '#ef4444' },
          { label: 'Database', color: '#a78bfa' },
          { label: 'VPN/Warning', color: '#f59e0b' },
          { label: 'Connection', color: 'rgba(0,212,255,0.3)' },
        ].map(item => (
          <div key={item.label} className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full" style={{ background: item.color }} />
            <span className="text-[10px] text-muted-foreground">{item.label}</span>
          </div>
        ))}
        <div className="ml-auto text-[10px] font-mono text-muted-foreground">
          {NODES.length} devices · {EDGES.length} connections
        </div>
      </div>

      {/* SVG Canvas */}
      <div
        className="flex-1 overflow-hidden relative cursor-grab active:cursor-grabbing"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onWheel={handleWheel}
      >
        <svg
          ref={svgRef}
          width="100%"
          height="100%"
          viewBox={`0 0 ${SVG_W} ${SVG_H}`}
          className="select-none"
          style={{ transform: `scale(${zoom}) translate(${pan.x / zoom}px, ${pan.y / zoom}px)`, transformOrigin: 'center' }}
        >
          {/* Edges */}
          <g>
            {EDGES.map(edge => {
              const src = NODES.find(n => n.id === edge.source)
              const dst = NODES.find(n => n.id === edge.target)
              if (!src || !dst) return null
              return (
                <line
                  key={edge.id}
                  x1={src.x} y1={src.y}
                  x2={dst.x} y2={dst.y}
                  stroke="rgba(0,212,255,0.22)"
                  strokeWidth={1.5}
                  strokeDasharray="4 3"
                />
              )
            })}
          </g>

          {/* Nodes */}
          {NODES.map(node => {
            const colors = getNodeColors(node.type, node.status)
            const isSelected = selectedNode?.id === node.id
            return (
              <g
                key={node.id}
                data-node={node.id}
                transform={`translate(${node.x}, ${node.y})`}
                onClick={() => setSelectedNode(isSelected ? null : node)}
                style={{ cursor: 'pointer' }}
              >
                {/* Outer glow ring */}
                {isSelected && (
                  <circle
                    r={NODE_R + 8}
                    fill="none"
                    stroke={colors.stroke}
                    strokeWidth={1}
                    opacity={0.4}
                    style={{ animation: 'node-pulse 1.5s ease-in-out infinite' }}
                  />
                )}
                {/* Status ring */}
                <circle
                  r={NODE_R + 4}
                  fill="none"
                  stroke={colors.stroke}
                  strokeWidth={isSelected ? 1.5 : 0.5}
                  opacity={0.2}
                />
                {/* Main circle */}
                <circle
                  r={NODE_R}
                  fill={colors.fill}
                  stroke={colors.stroke}
                  strokeWidth={isSelected ? 2 : 1.5}
                  style={{
                    filter: isSelected ? `drop-shadow(0 0 8px ${colors.stroke})` : `drop-shadow(0 0 4px ${colors.stroke}80)`,
                  }}
                />
                {/* Icon */}
                <foreignObject x={-10} y={-10} width={20} height={20}>
                  <div
                    className="flex items-center justify-center w-full h-full"
                    style={{ color: colors.stroke }}
                  >
                    {getNodeIcon(node.type, 14)}
                  </div>
                </foreignObject>
                {/* Status dot */}
                <circle
                  cx={NODE_R - 4}
                  cy={-(NODE_R - 4)}
                  r={4}
                  fill={node.status === 'active' ? '#00ff9f' : node.status === 'warning' ? '#f59e0b' : '#8ca3c0'}
                />
                {/* Label */}
                <text
                  y={NODE_R + 16}
                  textAnchor="middle"
                  fill={colors.text}
                  fontSize={10}
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="600"
                >
                  {node.label}
                </text>
              </g>
            )
          })}
        </svg>

        {/* Node Info Panel */}
        <AnimatePresence>
          {selectedNode && (
            <NodeInfoPanel node={selectedNode} onClose={() => setSelectedNode(null)} />
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
