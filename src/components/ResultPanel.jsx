import React from "react";
import { motion } from "framer-motion";
import { Activity, Route, Timer, Network, CheckCircle, XCircle, Zap } from "lucide-react";

function StatBox({ label, value, icon: Icon, color = "#00f5ff", pulse = false }) {
  return (
    <div
      className="rounded-lg px-3 py-2.5 relative overflow-hidden"
      style={{ background: "#060e1d", border: "1px solid rgba(0,245,255,0.12)" }}
    >
      <div
        className="absolute inset-0 opacity-5"
        style={{ background: `radial-gradient(circle at top right, ${color}, transparent)` }}
      />
      <div className="flex items-start justify-between gap-2">
        <div className="relative z-10">
          <p className="text-[9px] font-mono tracking-[0.15em] uppercase mb-1" style={{ color: color + "99" }}>
            {label}
          </p>
          <p
            className={`font-mono font-bold text-sm ${pulse ? "animate-pulse" : ""}`}
            style={{ color }}
          >
            {value || "--"}
          </p>
        </div>
        {Icon && (
          <Icon size={16} style={{ color: color + "60" }} className="mt-0.5 flex-shrink-0" />
        )}
      </div>
    </div>
  );
}

export default function ResultPanel({ algorithm, path, visitedNodes, distance, status }) {
  const found = status === "FOUND";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="
        bg-[#04090f]/95 backdrop-blur-xl
        border border-cyan-500/20 rounded-xl
        overflow-hidden
      "
    >
      {/* Header */}
      <div className="
        flex items-center gap-2 px-4 py-3
        border-b border-cyan-500/15
        bg-gradient-to-r from-cyan-500/8 to-transparent
      ">
        <Activity size={14} className="text-cyan-400" />
        <span className="text-cyan-300 font-bold text-sm tracking-wide">Analysis Report</span>
        {status && (
          <div className={`ml-auto flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-wider
            ${found
              ? "bg-green-500/15 border border-green-500/30 text-green-400"
              : "bg-red-500/15 border border-red-500/30 text-red-400"
            }`}
          >
            {found ? <CheckCircle size={10}/> : <XCircle size={10}/>}
            {found ? "PATH FOUND" : "WAITING"}
          </div>
        )}
      </div>

      {/* Stats grid */}
      <div className="px-4 py-3 grid grid-cols-2 gap-2">
        <StatBox label="Algorithm" value={algorithm || "Not Selected"} icon={Zap} color="#a78bfa" />
        <StatBox label="Nodes Visited" value={visitedNodes?.length || "0"} icon={Network} color="#38bdf8" />
        <StatBox
          label="Distance"
          value={distance ? String(distance) : "--"}
          icon={Timer}
          color="#00f5ff"
        />
        <StatBox
          label="Network Status"
          value={found ? "Connected" : "Idle"}
          icon={found ? CheckCircle : XCircle}
          color={found ? "#4ade80" : "#64748b"}
          pulse={!found && !!status}
        />
      </div>

      {/* Shortest path */}
      <div className="px-4 pb-4">
        <div
          className="rounded-lg px-3 py-3"
          style={{ background: "#060e1d", border: "1px solid rgba(0,245,255,0.12)" }}
        >
          <div className="flex items-center gap-1.5 mb-2.5">
            <Route size={12} className="text-cyan-400"/>
            <span className="text-[10px] font-mono tracking-[0.15em] text-cyan-500/70 uppercase">
              Shortest Path
            </span>
            {path?.length > 0 && (
              <span className="ml-auto text-[10px] font-mono text-cyan-400">
                {path.length} hops
              </span>
            )}
          </div>

          {path && path.length > 0 ? (
            <div className="flex flex-wrap items-center gap-1.5">
              {path.map((node, i) => (
                <React.Fragment key={i}>
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.08 }}
                    className="
                      text-[10px] font-mono font-bold px-2 py-1 rounded-md
                      bg-cyan-500/10 border border-cyan-500/25 text-cyan-300
                    "
                  >
                    {node}
                  </motion.span>
                  {i < path.length - 1 && (
                    <span className="text-cyan-600 text-xs font-bold">›</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          ) : (
            <p className="text-[11px] font-mono text-slate-600 italic">
              Run simulation to view route
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
