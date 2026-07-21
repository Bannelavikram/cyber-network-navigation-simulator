import React, { useState } from "react";
import { Monitor, Link2, Cpu, Activity, TrendingUp, Shield } from "lucide-react";

import NetworkGraph from "./NetworkGraph";
import ControlPanel from "./ControlPanel";
import ResultPanel from "./ResultPanel";

import BFS from "../utils/BFS";
import DFS from "../utils/DFS";
import Dijkstra from "../utils/Dijkstra";
import graph from "../utils/networkData";

function StatCard({ icon: Icon, label, value, sub, color = "#00f5ff" }) {
  return (
    <div
      className="flex items-center gap-3 rounded-xl px-4 py-3 relative overflow-hidden"
      style={{
        background: "#04090f",
        border: "1px solid rgba(0,245,255,0.12)",
      }}
    >
      <div
        className="absolute inset-0 opacity-10"
        style={{ background: `radial-gradient(circle at top left, ${color}, transparent 60%)` }}
      />
      <div
        className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 relative z-10"
        style={{ background: color + "18", border: `1px solid ${color}30` }}
      >
        <Icon size={18} style={{ color }} />
      </div>
      <div className="relative z-10">
        <p className="text-[10px] font-mono tracking-widest uppercase" style={{ color: color + "80" }}>
          {label}
        </p>
        <p className="font-mono font-bold text-lg leading-tight" style={{ color }}>
          {value}
        </p>
        {sub && <p className="text-[9px] font-mono text-slate-600 mt-0.5">{sub}</p>}
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [algorithm, setAlgorithm] = useState("Dijkstra");
  const [startNode, setStartNode] = useState("ADMIN_PC1");
  const [endNode, setEndNode] = useState("DB_SERVER");
  const [path, setPath] = useState([]);
  const [visitedNodes, setVisitedNodes] = useState([]);
  const [distance, setDistance] = useState(null);
  const [status, setStatus] = useState("");
  const [simCount, setSimCount] = useState(0);

  function runSimulation() {
    let resultPath = [];
    let resultDistance = null;

    if (algorithm === "BFS") {
      resultPath = BFS(graph, startNode, endNode);
      resultDistance = "Unweighted";
    } else if (algorithm === "DFS") {
      resultPath = DFS(graph, startNode, endNode);
      resultDistance = "Unweighted";
    } else {
      const result = Dijkstra(graph, startNode, endNode);
      resultPath = result.path;
      resultDistance = result.distance;
    }

    setPath(resultPath);
    setVisitedNodes(resultPath);
    setDistance(resultDistance);
    setStatus(resultPath.length ? "FOUND" : "FAILED");
    setSimCount(c => c + 1);
  }

  function resetSimulation() {
    setPath([]);
    setVisitedNodes([]);
    setDistance(null);
    setStatus("");
  }

  const totalNodes = graph.getNodes().length;
  const totalEdges = Object.values(graph.adjacencyList).reduce((s, n) => s + n.length, 0) / 2;

  return (
    <div className="flex flex-col h-full bg-[#020810] overflow-hidden">

      {/* ── Top Stats Bar ── */}
      <div className="flex-shrink-0 px-5 pt-4 pb-3">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <StatCard icon={Monitor}   label="Devices"    value={totalNodes}              sub="Active endpoints"       color="#00f5ff" />
          <StatCard icon={Link2}     label="Connections" value={Math.round(totalEdges)} sub="Network links"          color="#38bdf8" />
          <StatCard icon={Cpu}       label="Algorithms"  value="3"                      sub="BFS / DFS / Dijkstra"   color="#a78bfa" />
          <StatCard icon={Activity}  label="Simulations" value={simCount}               sub="This session"           color="#4ade80" />
        </div>
      </div>

      {/* ── Main Content: Graph + Right Panel ── */}
      <div className="flex flex-1 gap-4 px-5 pb-4 overflow-hidden min-h-0">

        {/* Graph area */}
        <div className="flex flex-col flex-1 gap-3 min-w-0">
          {/* Breadcrumb / title */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <Shield size={12} className="text-cyan-500"/>
            <span className="text-[10px] font-mono text-cyan-500/60 tracking-wider uppercase">
              Network Topology
            </span>
            <span className="text-[10px] font-mono text-slate-700 mx-1">›</span>
            <span className="text-[10px] font-mono text-cyan-400 tracking-wider">
              {algorithm} Visualization
            </span>
            {path.length > 0 && (
              <>
                <span className="text-[10px] font-mono text-slate-700 mx-1">›</span>
                <span className="text-[10px] font-mono text-green-400 tracking-wider animate-pulse">
                  Route Active
                </span>
              </>
            )}
          </div>

          {/* Network graph — takes remaining vertical space */}
          <div className="flex-1 min-h-0">
            <NetworkGraph
              activePath={path}
              visitedNodes={visitedNodes}
            />
          </div>
        </div>

        {/* Right control panel */}
        <div className="w-72 flex-shrink-0 flex flex-col gap-3 overflow-y-auto">
          <ControlPanel
            algorithm={algorithm}    setAlgorithm={setAlgorithm}
            startNode={startNode}    setStartNode={setStartNode}
            endNode={endNode}        setEndNode={setEndNode}
            runSimulation={runSimulation}
            resetSimulation={resetSimulation}
          />
          <ResultPanel
            algorithm={algorithm}
            path={path}
            visitedNodes={visitedNodes}
            distance={distance}
            status={status}
          />
        </div>

      </div>
    </div>
  );
}
