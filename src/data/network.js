import Graph from "./Graph";


const graph = new Graph();


graph.addEdge("PC1", "ROUTER", 2);

graph.addEdge("PC2", "ROUTER", 3);

graph.addEdge("ROUTER", "FIREWALL", 4);

graph.addEdge("FIREWALL", "SERVER", 5);

graph.addEdge("SERVER", "DATABASE", 2);



export default graph;