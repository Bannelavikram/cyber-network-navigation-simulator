import React from "react";
import { motion } from "framer-motion";
import {
  Monitor,
  Router,
  ShieldCheck,
  Server,
  Database
} from "lucide-react";


const nodes = [
  {
    id: "PC1",
    label: "PC-01",
    x: 120,
    y: 100,
    icon: Monitor
  },
  {
    id: "PC2",
    label: "PC-02",
    x: 120,
    y: 260,
    icon: Monitor
  },
  {
    id: "ROUTER",
    label: "Router",
    x: 350,
    y: 180,
    icon: Router
  },
  {
    id: "FIREWALL",
    label: "Firewall",
    x: 580,
    y: 180,
    icon: ShieldCheck
  },
  {
    id: "SERVER",
    label: "Server",
    x: 800,
    y: 180,
    icon: Server
  },
  {
    id: "DATABASE",
    label: "Database",
    x: 800,
    y: 320,
    icon: Database
  }
];


const connections = [
  ["PC1","ROUTER"],
  ["PC2","ROUTER"],
  ["ROUTER","FIREWALL"],
  ["FIREWALL","SERVER"],
  ["SERVER","DATABASE"]
];


function NetworkGraph({
  activePath = [],
  visitedNodes = []
}) {


  const getNode = (id)=> 
    nodes.find(node=>node.id===id);



  const isActive=(id)=>{
    return activePath.includes(id);
  }


  const isVisited=(id)=>{
    return visitedNodes.includes(id);
  }



  return (

<div className="
w-full
h-[500px]
rounded-2xl
bg-[#050816]
border
border-cyan-500/20
shadow-xl
overflow-hidden
relative
">


<div className="
absolute
top-4
left-5
text-cyan-400
font-semibold
tracking-wider
">
NETWORK MAP
</div>



<svg
width="100%"
height="100%"
viewBox="0 0 950 450"
>


{/* Connections */}

{
connections.map((edge,index)=>{


const start=getNode(edge[0]);
const end=getNode(edge[1]);


const active =
activePath.includes(edge[0]) &&
activePath.includes(edge[1]);


return (

<motion.line

key={index}

x1={start.x}
y1={start.y}

x2={end.x}
y2={end.y}


stroke={
active
?"#22c55e"
:"#334155"
}


strokeWidth={
active
?5
:3
}


animate={
active
?
{
opacity:[0.4,1,0.4]
}
:
{}
}


transition={{
duration:1.5,
repeat:Infinity
}}


/>

)

})

}





{/* Nodes */}

{
nodes.map((node)=>{


const Icon=node.icon;


return (

<g key={node.id}>


<motion.circle

cx={node.x}
cy={node.y}
r="45"


fill={
isActive(node.id)
?
"#064e3b"
:
isVisited(node.id)
?
"#713f12"
:
"#0f172a"
}


stroke={
isActive(node.id)
?
"#22c55e"
:
"#06b6d4"
}


strokeWidth="3"


animate={
isActive(node.id)
?
{
scale:[1,1.15,1]
}
:
{}
}


transition={{
duration:1,
repeat:Infinity
}}


/>



<foreignObject

x={node.x-18}
y={node.y-18}
width="40"
height="40"

>

<Icon

size={35}

className="
text-cyan-400
"

/>


</foreignObject>



<text

x={node.x}

y={node.y+75}

textAnchor="middle"

fill="white"

fontSize="16"

>

{node.label}

</text>



</g>

)


})

}


</svg>


</div>

  );
}


export default NetworkGraph;