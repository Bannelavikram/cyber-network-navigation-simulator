import React from "react";
import { Play, RotateCcw, Zap, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

const ALL_NODES = [
  "INTERNET","ISP","EDGE_ROUTER","FIREWALL_EXT","IDS","IPS",
  "CORE_SW","DIST_SW1","DIST_SW2","SERVER_FARM",
  "ACCESS_SW1","ACCESS_SW2","ACCESS_SW3","ACCESS_SW4",
  "ADMIN_PC1","ADMIN_PC2","ADMIN_LAPTOP",
  "FIN_PC1","FIN_PC2","PRINTER",
  "DEV_PC1","DEV_PC2","DEV_LAPTOP",
  "HR_PC1","HR_PC2","WAP",
  "WEB_SERVER","DB_SERVER","MAIL_SERVER","DNS_SERVER","VPN_GW",
];

function StyledSelect({ value, onChange, options }) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        className="
          w-full appearance-none
          bg-[#060e1d] border border-cyan-500/25
          text-white text-sm font-mono
          rounded-lg px-3 py-2.5 pr-8
          focus:outline-none focus:border-cyan-400/60
          focus:shadow-[0_0_10px_rgba(0,245,255,0.15)]
          transition-all duration-200
          cursor-pointer
        "
      >
        {options.map(opt => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
      <ChevronDown
        size={14}
        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-cyan-400 pointer-events-none"
      />
    </div>
  );
}

export default function ControlPanel({
  algorithm, setAlgorithm,
  startNode, setStartNode,
  endNode, setEndNode,
  runSimulation, resetSimulation,
}) {
  return (
    <div className="flex flex-col gap-0">

      {/* ── Route Simulator Panel ── */}
      <div
        className="
          bg-[#04090f]/95 backdrop-blur-xl
          border border-cyan-500/20
          rounded-t-xl overflow-hidden
        "
      >
        {/* Header */}
        <div className="
          flex items-center gap-2 px-4 py-3
          border-b border-cyan-500/15
          bg-gradient-to-r from-cyan-500/8 to-transparent
        ">
          <Zap size={14} className="text-cyan-400" fill="currentColor" />
          <span className="text-cyan-300 font-bold text-sm tracking-wide">Route Simulator</span>
          <div className="ml-auto flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"/>
            <span className="text-[10px] font-mono text-green-400 tracking-widest">LIVE</span>
          </div>
        </div>

        {/* Fields */}
        <div className="px-4 py-4 space-y-3">
          <div>
            <label className="text-[10px] font-mono tracking-[0.15em] text-cyan-500/70 uppercase mb-1.5 block">
              Algorithm
            </label>
            <StyledSelect
              value={algorithm}
              onChange={setAlgorithm}
              options={["BFS","DFS","Dijkstra"]}
            />
          </div>

          <div>
            <label className="text-[10px] font-mono tracking-[0.15em] text-cyan-500/70 uppercase mb-1.5 block">
              Start Node
            </label>
            <StyledSelect
              value={startNode}
              onChange={setStartNode}
              options={ALL_NODES}
            />
          </div>

          <div>
            <label className="text-[10px] font-mono tracking-[0.15em] text-cyan-500/70 uppercase mb-1.5 block">
              Destination
            </label>
            <StyledSelect
              value={endNode}
              onChange={setEndNode}
              options={ALL_NODES}
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="px-4 pb-4 space-y-2">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={runSimulation}
            className="
              w-full flex items-center justify-center gap-2
              bg-cyan-500 hover:bg-cyan-400
              text-[#020a14] font-bold text-sm tracking-wider
              rounded-lg py-2.5
              shadow-[0_0_18px_rgba(0,245,255,0.35)]
              hover:shadow-[0_0_28px_rgba(0,245,255,0.55)]
              transition-all duration-200
            "
          >
            <Play size={14} fill="currentColor" />
            Start Analysis
          </motion.button>

          <button
            onClick={resetSimulation}
            className="
              w-full flex items-center justify-center gap-2
              bg-transparent border border-red-500/30
              text-red-400 hover:text-red-300
              hover:border-red-400/50 hover:bg-red-500/8
              font-semibold text-sm tracking-wide
              rounded-lg py-2
              transition-all duration-200
            "
          >
            <RotateCcw size={13} />
            Reset Network
          </button>
        </div>
      </div>

      {/* ── Network Legend ── */}
      <div
        className="
          bg-[#04090f]/90 backdrop-blur-xl
          border-x border-b border-cyan-500/20
          rounded-b-xl px-4 py-3
        "
      >
        <p className="text-[10px] font-mono tracking-[0.15em] text-cyan-500/60 uppercase mb-2.5">
          Network Legend
        </p>
        <div className="grid grid-cols-2 gap-1.5">
          {[
            { color: "#1e3a52", label: "Normal Node" },
            { color: "#f59e0b", label: "Visited Node" },
            { color: "#00f5ff", label: "Active Path" },
            { color: "#334155", label: "Network Link" },
          ].map(item => (
            <div key={item.label} className="flex items-center gap-2">
              <span
                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ background: item.color, boxShadow: `0 0 4px ${item.color}` }}
              />
              <span className="text-[10px] font-mono text-slate-400">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
