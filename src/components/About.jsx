import React from "react";
import { motion } from "framer-motion";
import {
  Shield,
  Network,
  Code2,
  Cpu
} from "lucide-react";


function About(){


const features=[

{
icon:<Network size={28}/>,
title:"Graph Based Simulation",
description:
"Represents computer networks as graphs using nodes and edges."
},


{
icon:<Code2 size={28}/>,
title:"DSA Algorithms",
description:
"Uses BFS, DFS and Dijkstra algorithms for network path discovery."
},


{
icon:<Shield size={28}/>,
title:"Cyber Security Concept",
description:
"Demonstrates routing and communication flow inside secure networks."
},


{
icon:<Cpu size={28}/>,
title:"Algorithm Visualization",
description:
"Shows how different algorithms explore and find optimal paths."
}

];



return (

<section

className="
w-full
mt-10
"

>


<motion.div

initial={{
opacity:0,
y:30
}}

whileInView={{
opacity:1,
y:0
}}

transition={{
duration:0.6
}}

className="
bg-[#050816]
border
border-cyan-500/20
rounded-3xl
p-8
shadow-xl
"

>


<div className="
text-center
mb-8
">


<h1 className="
text-3xl
font-bold
text-cyan-400
">

Cyber Network Navigation Simulator

</h1>


<p className="
text-gray-400
mt-3
max-w-3xl
mx-auto
">

A graph-based network routing simulator that
visualizes how data travels through computer
networks using fundamental Data Structures and
Algorithms.

</p>


</div>




<div className="
grid
md:grid-cols-4
gap-5
">


{

features.map((item,index)=>(


<motion.div

key={index}

whileHover={{
scale:1.05
}}

className="
bg-slate-900
rounded-2xl
p-5
border
border-cyan-500/10
"

>


<div className="
text-cyan-400
mb-3
">

{item.icon}

</div>



<h3 className="
text-white
font-semibold
mb-2
">

{item.title}

</h3>



<p className="
text-gray-400
text-sm
leading-relaxed
">

{item.description}

</p>


</motion.div>


))

}



</div>




<div className="
mt-8
bg-slate-900
rounded-xl
p-5
border
border-green-500/20
">


<h3 className="
text-green-400
font-bold
mb-3
">

Technologies Used

</h3>


<div className="
flex
flex-wrap
gap-3
">


{

[
"React",
"JavaScript",
"Tailwind CSS",
"Framer Motion",
"Graph Theory",
"BFS",
"DFS",
"Dijkstra"
]

.map((tech,index)=>(


<span

key={index}

className="
px-3
py-2
rounded-lg
bg-cyan-500/10
text-cyan-300
border
border-cyan-500/20
text-sm
"

>

{tech}

</span>


))


}


</div>


</div>



</motion.div>


</section>

);


}


export default About;