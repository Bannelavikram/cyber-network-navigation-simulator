export type NodeType =
  | 'pc'
  | 'laptop'
  | 'router'
  | 'switch'
  | 'firewall'
  | 'server'
  | 'database'
  | 'dns'
  | 'dhcp'
  | 'vpn'
  | 'ap'
  | 'printer'
  | 'camera'

export interface NetworkNode {
  id: string
  label: string
  type: NodeType
  x: number
  y: number
  ip: string
  status: 'active' | 'idle' | 'warning'
}

export interface NetworkEdge {
  id: string
  source: string
  target: string
  weight: number
  bandwidth: string
}

export const NODES: NetworkNode[] = [
  // PCs
  { id: 'PC1',       label: 'PC-01',       type: 'pc',       x: 80,  y: 120, ip: '192.168.1.10', status: 'active' },
  { id: 'PC2',       label: 'PC-02',       type: 'pc',       x: 80,  y: 230, ip: '192.168.1.11', status: 'active' },
  { id: 'PC3',       label: 'PC-03',       type: 'pc',       x: 80,  y: 340, ip: '192.168.1.12', status: 'idle'   },
  // Laptops
  { id: 'LAP1',      label: 'Laptop-01',   type: 'laptop',   x: 80,  y: 450, ip: '192.168.1.20', status: 'active' },
  { id: 'LAP2',      label: 'Laptop-02',   type: 'laptop',   x: 80,  y: 540, ip: '192.168.1.21', status: 'idle'   },
  // Switches
  { id: 'SW1',       label: 'Switch-01',   type: 'switch',   x: 260, y: 175, ip: '192.168.1.1',  status: 'active' },
  { id: 'SW2',       label: 'Switch-02',   type: 'switch',   x: 260, y: 450, ip: '192.168.1.2',  status: 'active' },
  // Wireless AP
  { id: 'AP1',       label: 'AP-01',       type: 'ap',       x: 260, y: 560, ip: '192.168.1.5',  status: 'active' },
  // Router
  { id: 'ROUTER',    label: 'Router',      type: 'router',   x: 440, y: 300, ip: '10.0.0.1',     status: 'active' },
  // Firewall
  { id: 'FW',        label: 'Firewall',    type: 'firewall', x: 590, y: 300, ip: '10.0.0.2',     status: 'active' },
  // VPN Gateway
  { id: 'VPN',       label: 'VPN-GW',      type: 'vpn',      x: 440, y: 500, ip: '10.0.0.5',     status: 'active' },
  // Core switches
  { id: 'CORESW',    label: 'Core-SW',     type: 'switch',   x: 740, y: 300, ip: '10.1.0.1',     status: 'active' },
  // Servers
  { id: 'WEB',       label: 'Web-Server',  type: 'server',   x: 900, y: 150, ip: '10.1.1.10',    status: 'active' },
  { id: 'APP',       label: 'App-Server',  type: 'server',   x: 900, y: 270, ip: '10.1.1.11',    status: 'active' },
  { id: 'SERVER',    label: 'File-Server', type: 'server',   x: 900, y: 390, ip: '10.1.1.12',    status: 'warning'},
  // DNS / DHCP
  { id: 'DNS',       label: 'DNS',         type: 'dns',      x: 1060,y: 180, ip: '10.1.2.1',     status: 'active' },
  { id: 'DHCP',      label: 'DHCP',        type: 'dhcp',     x: 1060,y: 300, ip: '10.1.2.2',     status: 'active' },
  // Database
  { id: 'DATABASE',  label: 'Database',    type: 'database', x: 1060,y: 420, ip: '10.1.3.1',     status: 'active' },
  // Printer
  { id: 'PRINTER',   label: 'Printer',     type: 'printer',  x: 260, y: 680, ip: '192.168.1.50', status: 'idle'   },
  // Camera
  { id: 'CAM1',      label: 'Camera-01',   type: 'camera',   x: 440, y: 680, ip: '192.168.2.10', status: 'active' },
]

export const EDGES: NetworkEdge[] = [
  // PCs → Switch-01
  { id: 'e1',  source: 'PC1',    target: 'SW1',    weight: 1,  bandwidth: '1 Gbps' },
  { id: 'e2',  source: 'PC2',    target: 'SW1',    weight: 1,  bandwidth: '1 Gbps' },
  { id: 'e3',  source: 'PC3',    target: 'SW1',    weight: 1,  bandwidth: '1 Gbps' },
  // Laptops → Switch-02
  { id: 'e4',  source: 'LAP1',   target: 'SW2',    weight: 1,  bandwidth: '100 Mbps' },
  { id: 'e5',  source: 'LAP2',   target: 'AP1',    weight: 2,  bandwidth: '300 Mbps' },
  { id: 'e6',  source: 'AP1',    target: 'SW2',    weight: 1,  bandwidth: '1 Gbps'  },
  // Switches → Router
  { id: 'e7',  source: 'SW1',    target: 'ROUTER', weight: 2,  bandwidth: '10 Gbps' },
  { id: 'e8',  source: 'SW2',    target: 'ROUTER', weight: 2,  bandwidth: '10 Gbps' },
  // Printer → SW2
  { id: 'e9',  source: 'PRINTER',target: 'SW2',    weight: 1,  bandwidth: '100 Mbps'},
  // Camera → VPN
  { id: 'e10', source: 'CAM1',   target: 'VPN',    weight: 3,  bandwidth: '100 Mbps'},
  // VPN → Router
  { id: 'e11', source: 'VPN',    target: 'ROUTER', weight: 2,  bandwidth: '1 Gbps'  },
  // Router → Firewall
  { id: 'e12', source: 'ROUTER', target: 'FW',     weight: 3,  bandwidth: '10 Gbps' },
  // Firewall → Core Switch
  { id: 'e13', source: 'FW',     target: 'CORESW', weight: 2,  bandwidth: '10 Gbps' },
  // Core Switch → Servers
  { id: 'e14', source: 'CORESW', target: 'WEB',    weight: 2,  bandwidth: '10 Gbps' },
  { id: 'e15', source: 'CORESW', target: 'APP',    weight: 2,  bandwidth: '10 Gbps' },
  { id: 'e16', source: 'CORESW', target: 'SERVER', weight: 2,  bandwidth: '10 Gbps' },
  // Servers → DNS/DHCP/DB
  { id: 'e17', source: 'WEB',    target: 'DNS',    weight: 1,  bandwidth: '10 Gbps' },
  { id: 'e18', source: 'APP',    target: 'DHCP',   weight: 1,  bandwidth: '10 Gbps' },
  { id: 'e19', source: 'SERVER', target: 'DATABASE',weight:1,  bandwidth: '10 Gbps' },
  { id: 'e20', source: 'APP',    target: 'DATABASE',weight:2,  bandwidth: '10 Gbps' },
]

// Build adjacency list for algorithms
export function buildAdjacencyList(edges: NetworkEdge[]): Record<string, { to: string; weight: number }[]> {
  const adj: Record<string, { to: string; weight: number }[]> = {}
  for (const e of edges) {
    if (!adj[e.source]) adj[e.source] = []
    if (!adj[e.target]) adj[e.target] = []
    adj[e.source].push({ to: e.target, weight: e.weight })
    adj[e.target].push({ to: e.source, weight: e.weight })
  }
  return adj
}

// BFS
export function bfs(start: string, end: string, adj: Record<string, { to: string; weight: number }[]>): { path: string[]; visited: string[]; cost: number } {
  const queue: string[] = [start]
  const visited = new Set<string>([start])
  const parent: Record<string, string | null> = { [start]: null }
  const visitedOrder: string[] = [start]

  while (queue.length > 0) {
    const node = queue.shift()!
    if (node === end) break
    for (const { to } of (adj[node] || [])) {
      if (!visited.has(to)) {
        visited.add(to)
        parent[to] = node
        queue.push(to)
        visitedOrder.push(to)
      }
    }
  }

  const path: string[] = []
  let cur: string | null | undefined = end
  while (cur !== null && cur !== undefined) {
    path.unshift(cur)
    cur = parent[cur]
  }
  if (path[0] !== start) return { path: [], visited: visitedOrder, cost: 0 }

  const cost = path.length - 1
  return { path, visited: visitedOrder, cost }
}

// DFS
export function dfs(start: string, end: string, adj: Record<string, { to: string; weight: number }[]>): { path: string[]; visited: string[]; cost: number } {
  const visited = new Set<string>()
  const visitedOrder: string[] = []
  const parent: Record<string, string | null> = { [start]: null }
  let found = false

  function dfsHelper(node: string): boolean {
    visited.add(node)
    visitedOrder.push(node)
    if (node === end) { found = true; return true }
    for (const { to } of (adj[node] || [])) {
      if (!visited.has(to)) {
        parent[to] = node
        if (dfsHelper(to)) return true
      }
    }
    return false
  }

  dfsHelper(start)

  if (!found) return { path: [], visited: visitedOrder, cost: 0 }

  const path: string[] = []
  let cur: string | null | undefined = end
  while (cur !== null && cur !== undefined) {
    path.unshift(cur)
    cur = parent[cur]
  }

  const cost = path.length - 1
  return { path, visited: visitedOrder, cost }
}

// Dijkstra
export function dijkstra(start: string, end: string, adj: Record<string, { to: string; weight: number }[]>): { path: string[]; visited: string[]; cost: number } {
  const dist: Record<string, number> = {}
  const parent: Record<string, string | null> = {}
  const visitedOrder: string[] = []
  const unvisited = new Set<string>()

  for (const key of Object.keys(adj)) {
    dist[key] = Infinity
    parent[key] = null
    unvisited.add(key)
  }
  dist[start] = 0

  while (unvisited.size > 0) {
    let u = ''
    let minDist = Infinity
    for (const node of unvisited) {
      if ((dist[node] ?? Infinity) < minDist) {
        minDist = dist[node]
        u = node
      }
    }
    if (!u || dist[u] === Infinity) break
    unvisited.delete(u)
    visitedOrder.push(u)
    if (u === end) break

    for (const { to, weight } of (adj[u] || [])) {
      if (unvisited.has(to)) {
        const alt = dist[u] + weight
        if (alt < (dist[to] ?? Infinity)) {
          dist[to] = alt
          parent[to] = u
        }
      }
    }
  }

  const path: string[] = []
  let cur: string | null | undefined = end
  while (cur !== null && cur !== undefined) {
    path.unshift(cur)
    cur = parent[cur]
  }
  if (path[0] !== start) return { path: [], visited: visitedOrder, cost: 0 }

  return { path, visited: visitedOrder, cost: dist[end] ?? 0 }
}
