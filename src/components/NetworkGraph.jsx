import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ─── Node Definitions ─────────────────────────────────────────────────────────
// Layout: 5 horizontal tiers spread across 1400×700 viewBox
const NODES = [
  // Tier 1 – Internet Edge (x≈100)
  { id: "INTERNET",    label: "Internet",    tier: 1, x: 100,  y: 350, color: "#f97316", glow: "#f9731640", shape: "diamond" },
  { id: "ISP",         label: "ISP",         tier: 1, x: 220,  y: 350, color: "#fb923c", glow: "#fb923c40", shape: "circle" },

  // Tier 2 – Security / DMZ (x≈360-460)
  { id: "EDGE_ROUTER", label: "Edge Router", tier: 2, x: 380,  y: 250, color: "#a78bfa", glow: "#a78bfa40", shape: "circle" },
  { id: "FIREWALL_EXT",label: "Firewall",    tier: 2, x: 380,  y: 450, color: "#f43f5e", glow: "#f43f5e40", shape: "hexagon" },
  { id: "IDS",         label: "IDS",         tier: 2, x: 530,  y: 200, color: "#facc15", glow: "#facc1540", shape: "circle" },
  { id: "IPS",         label: "IPS",         tier: 2, x: 530,  y: 500, color: "#facc15", glow: "#facc1540", shape: "circle" },

  // Tier 3 – Core (x≈700)
  { id: "CORE_SW",     label: "Core Switch", tier: 3, x: 700,  y: 350, color: "#00f5ff", glow: "#00f5ff60", shape: "circle" },

  // Tier 4 – Distribution (x≈880)
  { id: "DIST_SW1",    label: "Dist SW1",    tier: 4, x: 880,  y: 200, color: "#38bdf8", glow: "#38bdf840", shape: "circle" },
  { id: "DIST_SW2",    label: "Dist SW2",    tier: 4, x: 880,  y: 500, color: "#38bdf8", glow: "#38bdf840", shape: "circle" },
  { id: "SERVER_FARM", label: "Srv Farm",    tier: 4, x: 700,  y: 600, color: "#4ade80", glow: "#4ade8040", shape: "rect" },

  // Tier 5a – Access switches (x≈1060)
  { id: "ACCESS_SW1",  label: "Acc SW1",     tier: 5, x: 1060, y: 100, color: "#22d3ee", glow: "#22d3ee40", shape: "circle" },
  { id: "ACCESS_SW2",  label: "Acc SW2",     tier: 5, x: 1060, y: 300, color: "#22d3ee", glow: "#22d3ee40", shape: "circle" },
  { id: "ACCESS_SW3",  label: "Acc SW3",     tier: 5, x: 1060, y: 420, color: "#22d3ee", glow: "#22d3ee40", shape: "circle" },
  { id: "ACCESS_SW4",  label: "Acc SW4",     tier: 5, x: 1060, y: 600, color: "#22d3ee", glow: "#22d3ee40", shape: "circle" },

  // Tier 5b – Endpoints (x≈1240-1300)
  { id: "ADMIN_PC1",   label: "Admin PC1",   tier: 6, x: 1230, y: 30,  color: "#818cf8", glow: "#818cf840", shape: "circle" },
  { id: "ADMIN_PC2",   label: "Admin PC2",   tier: 6, x: 1230, y: 110, color: "#818cf8", glow: "#818cf840", shape: "circle" },
  { id: "ADMIN_LAPTOP",label: "Adm Laptop",  tier: 6, x: 1230, y: 190, color: "#818cf8", glow: "#818cf840", shape: "circle" },

  { id: "FIN_PC1",     label: "Fin PC1",     tier: 6, x: 1230, y: 280, color: "#34d399", glow: "#34d39940", shape: "circle" },
  { id: "FIN_PC2",     label: "Fin PC2",     tier: 6, x: 1230, y: 340, color: "#34d399", glow: "#34d39940", shape: "circle" },
  { id: "PRINTER",     label: "Printer",     tier: 6, x: 1230, y: 400, color: "#34d399", glow: "#34d39940", shape: "circle" },

  { id: "DEV_PC1",     label: "Dev PC1",     tier: 6, x: 1230, y: 460, color: "#f472b6", glow: "#f472b640", shape: "circle" },
  { id: "DEV_PC2",     label: "Dev PC2",     tier: 6, x: 1230, y: 520, color: "#f472b6", glow: "#f472b640", shape: "circle" },
  { id: "DEV_LAPTOP",  label: "Dev Laptop",  tier: 6, x: 1230, y: 580, color: "#f472b6", glow: "#f472b640", shape: "circle" },

  { id: "HR_PC1",      label: "HR PC1",      tier: 6, x: 1230, y: 640, color: "#fb923c", glow: "#fb923c40", shape: "circle" },
  { id: "HR_PC2",      label: "HR PC2",      tier: 6, x: 1300, y: 690, color: "#fb923c", glow: "#fb923c40", shape: "circle" },
  { id: "WAP",         label: "WAP",         tier: 6, x: 1300, y: 750, color: "#fb923c", glow: "#fb923c40", shape: "circle" },

  // Server Farm children (x≈820-960, y≈700+)
  { id: "WEB_SERVER",  label: "Web Server",  tier: 6, x: 540,  y: 700, color: "#4ade80", glow: "#4ade8040", shape: "rect" },
  { id: "DB_SERVER",   label: "DB Server",   tier: 6, x: 660,  y: 730, color: "#4ade80", glow: "#4ade8040", shape: "rect" },
  { id: "MAIL_SERVER", label: "Mail Server", tier: 6, x: 780,  y: 700, color: "#4ade80", glow: "#4ade8040", shape: "rect" },
  { id: "DNS_SERVER",  label: "DNS Server",  tier: 6, x: 900,  y: 730, color: "#4ade80", glow: "#4ade8040", shape: "rect" },
  { id: "VPN_GW",      label: "VPN GW",      tier: 6, x: 1020, y: 700, color: "#4ade80", glow: "#4ade8040", shape: "rect" },
];

const EDGES = [
  ["INTERNET","ISP"],
  ["ISP","EDGE_ROUTER"],["ISP","FIREWALL_EXT"],
  ["EDGE_ROUTER","IDS"],["FIREWALL_EXT","IPS"],
  ["IDS","CORE_SW"],["IPS","CORE_SW"],
  ["CORE_SW","DIST_SW1"],["CORE_SW","DIST_SW2"],["CORE_SW","SERVER_FARM"],
  ["DIST_SW1","ACCESS_SW1"],["DIST_SW1","ACCESS_SW2"],
  ["DIST_SW2","ACCESS_SW3"],["DIST_SW2","ACCESS_SW4"],
  ["ACCESS_SW1","ADMIN_PC1"],["ACCESS_SW1","ADMIN_PC2"],["ACCESS_SW1","ADMIN_LAPTOP"],
  ["ACCESS_SW2","FIN_PC1"],["ACCESS_SW2","FIN_PC2"],["ACCESS_SW2","PRINTER"],
  ["ACCESS_SW3","DEV_PC1"],["ACCESS_SW3","DEV_PC2"],["ACCESS_SW3","DEV_LAPTOP"],
  ["ACCESS_SW4","HR_PC1"],["ACCESS_SW4","HR_PC2"],["ACCESS_SW4","WAP"],
  ["SERVER_FARM","WEB_SERVER"],["SERVER_FARM","DB_SERVER"],["SERVER_FARM","MAIL_SERVER"],
  ["SERVER_FARM","DNS_SERVER"],["SERVER_FARM","VPN_GW"],
];

// Tier zone labels for the background
const TIER_ZONES = [
  { label: "INTERNET",     x: 60,   w: 200,  fill: "#f9731608" },
  { label: "SECURITY / DMZ", x: 310, w: 280,  fill: "#f43f5e08" },
  { label: "CORE",         x: 630,  w: 140,  fill: "#00f5ff08" },
  { label: "DISTRIBUTION", x: 800,  w: 200,  fill: "#38bdf808" },
  { label: "ACCESS / SERVERS", x: 1000, w: 360, fill: "#818cf808" },
];

// Icon paths (tiny inline SVGs as <path> data)
const ICON_PATHS = {
  monitor:   "M-8-6h16v10H-8zM-4 4v3M4 4v3M-5 7h10",
  server:    "M-9-6h18v4H-9zM-9 0h18v4H-9zM-9 6h18v4H-9zM6-4v.01M6 2v.01M6 8v.01",
  router:    "M-8 0h16M0-8v16M-6-6l12 12M-6 6l12-12",
  firewall:  "M0-9l9 5v8l-9 5-9-5V-4zM0-4v13",
  database:  "M-8-5c0-3 16-3 16 0v10c0 3-16 3-16 0zM-8-5c0 3 16 3 16 0",
  desktop:   "M-9-7h18v12H-9zM-4 5v3M4 5v3M-5 8h10M-9 1h18",
  laptop:    "M-9-6h18v10H-9zM-11 5h22",
  wifi:      "M0 6l2-2M-4 2l2-2M4 2l-2-2M-8-2l2-2M8-2l-2-2M-12-6l2-2M12-6l-2-2",
  printer:   "M-8-4h16v6H-8zM-5-4V-8h10v4M-8 2v5h16V2",
  globe:     "M0-8a8 8 0 100 16A8 8 0 000-8zM-8 0h16M0-8c-3 4-3 12 0 16M0-8c3 4 3 12 0 16",
  shield:    "M0-9l9 4v6c0 4-4 7-9 8C-5 8-9 5-9-1V-5z",
  vpn:       "M-6 0a6 6 0 1112 0M-9 0h18M0-9v18M-6-6l12 12",
};

function getIconPath(id) {
  if (id.includes("PC") || id.includes("ADMIN") || id.includes("FIN") || id.includes("DEV") || id.includes("HR")) return ICON_PATHS.desktop;
  if (id.includes("LAPTOP")) return ICON_PATHS.laptop;
  if (id.includes("SERVER") || id.includes("FARM")) return ICON_PATHS.server;
  if (id.includes("FIREWALL") || id.includes("IDS") || id.includes("IPS")) return ICON_PATHS.shield;
  if (id.includes("ROUTER") || id.includes("SWITCH") || id.includes("SW")) return ICON_PATHS.router;
  if (id.includes("DB")) return ICON_PATHS.database;
  if (id.includes("WAP")) return ICON_PATHS.wifi;
  if (id.includes("PRINTER")) return ICON_PATHS.printer;
  if (id.includes("INTERNET") || id.includes("ISP")) return ICON_PATHS.globe;
  if (id.includes("VPN")) return ICON_PATHS.vpn;
  return ICON_PATHS.monitor;
}

function NodeShape({ node, isActive, isVisited, isOnPath }) {
  const r = 28;
  const color = isOnPath ? "#00f5ff" : isVisited ? "#f59e0b" : node.color;
  const glowColor = isOnPath ? "#00f5ff80" : isVisited ? "#f59e0b60" : node.glow;

  const filter = `drop-shadow(0 0 ${isActive ? 12 : isOnPath ? 8 : isVisited ? 6 : 4}px ${color})`;

  return (
    <g style={{ filter }}>
      {node.shape === "diamond" ? (
        <polygon
          points={`${node.x},${node.y - r} ${node.x + r},${node.y} ${node.x},${node.y + r} ${node.x - r},${node.y}`}
          fill={isActive ? color + "40" : isOnPath ? "#00f5ff18" : isVisited ? "#f59e0b18" : "#0a1628"}
          stroke={color}
          strokeWidth={isActive || isOnPath ? 2.5 : 1.5}
        />
      ) : node.shape === "hexagon" ? (
        <polygon
          points={[0, 1, 2, 3, 4, 5].map(i => {
            const a = (Math.PI / 180) * (60 * i - 30);
            return `${node.x + r * Math.cos(a)},${node.y + r * Math.sin(a)}`;
          }).join(" ")}
          fill={isActive ? color + "40" : isOnPath ? "#00f5ff18" : isVisited ? "#f59e0b18" : "#0a1628"}
          stroke={color}
          strokeWidth={isActive || isOnPath ? 2.5 : 1.5}
        />
      ) : node.shape === "rect" ? (
        <rect
          x={node.x - 30} y={node.y - 20}
          width={60} height={40} rx={6}
          fill={isActive ? color + "40" : isOnPath ? "#00f5ff18" : isVisited ? "#f59e0b18" : "#0a1628"}
          stroke={color}
          strokeWidth={isActive || isOnPath ? 2.5 : 1.5}
        />
      ) : (
        <circle
          cx={node.x} cy={node.y} r={r}
          fill={isActive ? color + "40" : isOnPath ? "#00f5ff18" : isVisited ? "#f59e0b18" : "#0a1628"}
          stroke={color}
          strokeWidth={isActive || isOnPath ? 2.5 : 1.5}
        />
      )}
      {/* Icon */}
      <path
        d={getIconPath(node.id)}
        transform={`translate(${node.x},${node.y})`}
        fill="none"
        stroke={color}
        strokeWidth={1.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

// Animated packet dot that travels along a path
function PacketDot({ fromNode, toNode, onComplete, color = "#00f5ff" }) {
  return (
    <motion.circle
      cx={fromNode.x} cy={fromNode.y} r={5}
      fill={color}
      style={{ filter: `drop-shadow(0 0 6px ${color})` }}
      animate={{ cx: toNode.x, cy: toNode.y }}
      transition={{ duration: 0.55, ease: "easeInOut" }}
      onAnimationComplete={onComplete}
    />
  );
}

export default function NetworkGraph({ activePath = [], visitedNodes = [], animStep = -1 }) {
  const svgRef = useRef(null);
  const [tooltip, setTooltip] = useState(null);
  const [packetSegment, setPacketSegment] = useState(0);
  const [showPacket, setShowPacket] = useState(false);

  // Trigger packet animation whenever activePath changes
  useEffect(() => {
    if (activePath.length >= 2) {
      setPacketSegment(0);
      setShowPacket(true);
    } else {
      setShowPacket(false);
    }
  }, [activePath]);

  const nodeMap = Object.fromEntries(NODES.map(n => [n.id, n]));

  const isOnPath = id => activePath.includes(id);
  const isVisited = id => visitedNodes.includes(id) && !isOnPath(id);
  const isActive  = id => animStep >= 0 && activePath[animStep] === id;

  const isActiveEdge = (a, b) => {
    const idx = activePath.indexOf(a);
    return idx !== -1 && activePath[idx + 1] === b;
  };

  const handleNodeHover = (e, node) => {
    const svgRect = svgRef.current?.getBoundingClientRect();
    if (!svgRect) return;
    setTooltip({
      node,
      x: e.clientX - svgRect.left,
      y: e.clientY - svgRect.top,
    });
  };

  return (
    <div className="relative w-full h-full rounded-xl overflow-hidden bg-[#030810] border border-cyan-500/20"
         style={{ minHeight: 520 }}>

      {/* Grid pattern overlay */}
      <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#00f5ff" strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)"/>
      </svg>

      {/* Header badge */}
      <div className="absolute top-3 left-4 z-10 flex items-center gap-2">
        <span className="text-[10px] font-mono tracking-[0.2em] text-cyan-400/70 uppercase">
          ENTERPRISE NETWORK MAP
        </span>
        <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"/>
      </div>

      {/* Node count badge */}
      <div className="absolute top-3 right-4 z-10 flex items-center gap-3">
        <span className="text-[10px] font-mono text-cyan-400/60">{NODES.length} NODES</span>
        <span className="text-[10px] font-mono text-cyan-400/60">{EDGES.length} LINKS</span>
        {activePath.length > 0 && (
          <span className="text-[10px] font-mono text-green-400 animate-pulse">
            PATH ACTIVE
          </span>
        )}
      </div>

      {/* Main SVG */}
      <svg
        ref={svgRef}
        className="w-full h-full"
        viewBox="0 0 1380 780"
        preserveAspectRatio="xMidYMid meet"
        style={{ display: "block" }}
      >
        <defs>
          {/* Glow filter */}
          <filter id="glow-strong" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>

          {/* Active edge dash animation */}
          <style>{`
            .edge-active { stroke-dasharray: 8 4; animation: dash 0.6s linear infinite; }
            @keyframes dash { to { stroke-dashoffset: -12; } }
            .node-pulse { animation: npulse 1s ease-in-out infinite; }
            @keyframes npulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.7;transform:scale(1.08)} }
          `}</style>

          {/* Arrowhead */}
          <marker id="arrow-cyan" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L0,6 L8,3 z" fill="#00f5ff" opacity="0.8"/>
          </marker>
          <marker id="arrow-green" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L0,6 L8,3 z" fill="#22c55e" opacity="0.9"/>
          </marker>
          <marker id="arrow-dim" markerWidth="6" markerHeight="6" refX="5" refY="2.5" orient="auto">
            <path d="M0,0 L0,5 L6,2.5 z" fill="#334155" opacity="0.5"/>
          </marker>
        </defs>

        {/* Tier zone backgrounds */}
        {TIER_ZONES.map(zone => (
          <g key={zone.label}>
            <rect
              x={zone.x} y={10} width={zone.w} height={760}
              rx={8} fill={zone.fill} stroke="none"
            />
            <text
              x={zone.x + zone.w / 2} y={28}
              textAnchor="middle" fontSize={9}
              fill="#4a6080" fontFamily="monospace" letterSpacing="1"
              textTransform="uppercase"
            >
              {zone.label}
            </text>
          </g>
        ))}

        {/* ── Edges ── */}
        {EDGES.map(([a, b], i) => {
          const na = nodeMap[a];
          const nb = nodeMap[b];
          if (!na || !nb) return null;
          const onPath = isActiveEdge(a, b) || isActiveEdge(b, a);
          return (
            <line
              key={i}
              x1={na.x} y1={na.y}
              x2={nb.x} y2={nb.y}
              stroke={onPath ? "#00f5ff" : "#1e3a52"}
              strokeWidth={onPath ? 2.5 : 1}
              strokeOpacity={onPath ? 1 : 0.5}
              className={onPath ? "edge-active" : ""}
              markerEnd={onPath ? "url(#arrow-cyan)" : "url(#arrow-dim)"}
            />
          );
        })}

        {/* ── Nodes ── */}
        {NODES.map(node => {
          const onPath = isOnPath(node.id);
          const visited = isVisited(node.id);
          const active  = isActive(node.id);

          return (
            <g
              key={node.id}
              className={active || onPath ? "node-pulse" : ""}
              style={{ cursor: "pointer" }}
              onMouseEnter={e => handleNodeHover(e, node)}
              onMouseLeave={() => setTooltip(null)}
            >
              {/* Outer glow ring for visited */}
              {(visited || onPath) && (
                <circle
                  cx={node.x} cy={node.y} r={36}
                  fill="none"
                  stroke={onPath ? "#00f5ff" : "#f59e0b"}
                  strokeWidth={1}
                  strokeOpacity={0.4}
                  strokeDasharray="4 3"
                />
              )}

              <NodeShape
                node={node}
                isActive={active}
                isVisited={visited}
                isOnPath={onPath}
              />

              {/* Label */}
              <text
                x={node.x}
                y={node.y + (node.shape === "rect" ? 30 : 44)}
                textAnchor="middle"
                fontSize={10}
                fontFamily="monospace"
                fill={onPath ? "#00f5ff" : visited ? "#f59e0b" : "#64748b"}
                fontWeight={onPath ? "700" : "400"}
                letterSpacing="0.5"
              >
                {node.label}
              </text>
            </g>
          );
        })}

        {/* ── Animated Packet ── */}
        <AnimatePresence>
          {showPacket && activePath.length >= 2 && packetSegment < activePath.length - 1 && (
            <PacketDot
              key={`pkt-${packetSegment}`}
              fromNode={nodeMap[activePath[packetSegment]]}
              toNode={nodeMap[activePath[packetSegment + 1]]}
              color="#00f5ff"
              onComplete={() => {
                if (packetSegment < activePath.length - 2) {
                  setPacketSegment(s => s + 1);
                } else {
                  setShowPacket(false);
                }
              }}
            />
          )}
        </AnimatePresence>
      </svg>

      {/* Tooltip */}
      <AnimatePresence>
        {tooltip && (
          <motion.div
            key="tooltip"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="absolute z-20 pointer-events-none"
            style={{ left: tooltip.x + 14, top: tooltip.y - 14 }}
          >
            <div className="bg-[#050d1a]/95 border border-cyan-500/40 rounded-xl px-3 py-2 shadow-xl shadow-cyan-900/30 backdrop-blur-sm">
              <p className="text-cyan-300 font-mono text-xs font-bold tracking-wider">{tooltip.node.id}</p>
              <p className="text-slate-400 text-[10px] mt-0.5">
                {isOnPath(tooltip.node.id) ? "ON ACTIVE PATH" : isVisited(tooltip.node.id) ? "VISITED" : "IDLE"}
              </p>
              <p className="text-slate-500 text-[10px]">Tier {tooltip.node.tier}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
