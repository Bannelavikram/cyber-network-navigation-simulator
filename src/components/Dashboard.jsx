import React,{useState} from "react";


import NetworkGraph from "./NetworkGraph";
import ControlPanel from "./ControlPanel";
import ResultPanel from "./ResultPanel";
import Legend from "./Legend";


import BFS from "../utils/BFS";
import DFS from "../utils/DFS";
import Dijkstra from "../utils/Dijkstra";

import graph from "../utils/networkData";



function Dashboard(){


const [algorithm,setAlgorithm]=useState("Dijkstra");


const [startNode,setStartNode]=useState("PC1");


const [endNode,setEndNode]=useState("SERVER");


const [path,setPath]=useState([]);


const [visitedNodes,setVisitedNodes]=useState([]);


const [distance,setDistance]=useState(null);


const [status,setStatus]=useState("");





function runSimulation(){


let resultPath=[];

let resultDistance=null;



if(algorithm==="BFS"){


resultPath=BFS(
graph,
startNode,
endNode
);


resultDistance="Unweighted";


}



else if(algorithm==="DFS"){


resultPath=DFS(
graph,
startNode,
endNode
);


resultDistance="Unweighted";


}



else{


let result=Dijkstra(
graph,
startNode,
endNode
);


resultPath=result.path;

resultDistance=result.distance;


}





setPath(resultPath);

setVisitedNodes(resultPath);

setDistance(resultDistance);



setStatus(
resultPath.length
?
"FOUND"
:
"FAILED"
);



}




function resetSimulation(){

setPath([]);

setVisitedNodes([]);

setDistance(null);

setStatus("");

}




return(

<div className="
min-h-screen
bg-[#020617]
p-6
text-white
">


<h1 className="
text-3xl
font-bold
text-cyan-400
mb-6
">

Cyber Network Navigation Simulator

</h1>



<div className="
grid
lg:grid-cols-4
gap-6
">


<ControlPanel

algorithm={algorithm}

setAlgorithm={setAlgorithm}

startNode={startNode}

setStartNode={setStartNode}

endNode={endNode}

setEndNode={setEndNode}

runSimulation={runSimulation}

resetSimulation={resetSimulation}

/>



<div className="
lg:col-span-3
">

<NetworkGraph

activePath={path}

visitedNodes={visitedNodes}

/>

</div>



</div>




<div className="
grid
lg:grid-cols-3
gap-6
mt-6
">


<div className="
lg:col-span-2
">

<ResultPanel

algorithm={algorithm}

path={path}

visitedNodes={visitedNodes}

distance={distance}

status={status}

/>

</div>



<Legend/>


</div>



</div>

);


}


export default Dashboard;