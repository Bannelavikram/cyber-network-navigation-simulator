import Graph from "./Graph";

const graph = new Graph();

// ── Tier 1: Internet / Edge ──────────────────────────────────────
graph.addEdge("INTERNET",   "ISP",          3);
graph.addEdge("ISP",        "EDGE_ROUTER",  2);
graph.addEdge("EDGE_ROUTER","FIREWALL_EXT", 1);

// ── Tier 2: DMZ / Security ───────────────────────────────────────
graph.addEdge("FIREWALL_EXT","IDS",         2);
graph.addEdge("FIREWALL_EXT","IPS",         2);
graph.addEdge("IDS",         "CORE_SW",     3);
graph.addEdge("IPS",         "CORE_SW",     3);

// ── Tier 3: Core ─────────────────────────────────────────────────
graph.addEdge("CORE_SW",    "DIST_SW1",     1);
graph.addEdge("CORE_SW",    "DIST_SW2",     1);
graph.addEdge("CORE_SW",    "SERVER_FARM",  2);

// ── Tier 4: Distribution ─────────────────────────────────────────
graph.addEdge("DIST_SW1",   "ACCESS_SW1",   1);
graph.addEdge("DIST_SW1",   "ACCESS_SW2",   1);
graph.addEdge("DIST_SW2",   "ACCESS_SW3",   1);
graph.addEdge("DIST_SW2",   "ACCESS_SW4",   1);

// ── Tier 5: Access / Endpoints ───────────────────────────────────
// Admin Dept
graph.addEdge("ACCESS_SW1", "ADMIN_PC1",    2);
graph.addEdge("ACCESS_SW1", "ADMIN_PC2",    2);
graph.addEdge("ACCESS_SW1", "ADMIN_LAPTOP", 3);

// Finance Dept
graph.addEdge("ACCESS_SW2", "FIN_PC1",      2);
graph.addEdge("ACCESS_SW2", "FIN_PC2",      2);
graph.addEdge("ACCESS_SW2", "PRINTER",      4);

// Dev Dept
graph.addEdge("ACCESS_SW3", "DEV_PC1",      2);
graph.addEdge("ACCESS_SW3", "DEV_PC2",      2);
graph.addEdge("ACCESS_SW3", "DEV_LAPTOP",   3);

// HR Dept
graph.addEdge("ACCESS_SW4", "HR_PC1",       2);
graph.addEdge("ACCESS_SW4", "HR_PC2",       2);
graph.addEdge("ACCESS_SW4", "WAP",          3);

// ── Server Farm ──────────────────────────────────────────────────
graph.addEdge("SERVER_FARM","WEB_SERVER",   1);
graph.addEdge("SERVER_FARM","DB_SERVER",    1);
graph.addEdge("SERVER_FARM","MAIL_SERVER",  1);
graph.addEdge("SERVER_FARM","DNS_SERVER",   1);
graph.addEdge("SERVER_FARM","VPN_GW",       2);

export default graph;
