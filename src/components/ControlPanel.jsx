import React from "react";
import { Play, RotateCcw } from "lucide-react";
import { motion } from "framer-motion";


function ControlPanel({

algorithm,
setAlgorithm,

startNode,
setStartNode,

endNode,
setEndNode,

runSimulation,
resetSimulation

}) {



return (

<motion.div

initial={{
opacity:0,
x:30
}}

animate={{
opacity:1,
x:0
}}

className="
bg-[#050816]
border
border-cyan-500/20
rounded-2xl
p-6
shadow-xl
w-full
"

>


<h2 className="
text-xl
font-bold
text-cyan-400
mb-5
">

⚡ Route Simulator

</h2>



<div className="space-y-4">



<div>

<label className="
text-gray-300
text-sm
">

Algorithm

</label>


<select

value={algorithm}

onChange={(e)=>setAlgorithm(e.target.value)}

className="
w-full
mt-2
bg-slate-900
border
border-cyan-500/30
rounded-lg
p-3
text-white
"

>

<option>
BFS
</option>

<option>
DFS
</option>

<option>
Dijkstra
</option>


</select>

</div>




<div>

<label className="
text-gray-300
text-sm
">

Start Node

</label>


<select

value={startNode}

onChange={(e)=>setStartNode(e.target.value)}

className="
w-full
mt-2
bg-slate-900
border
border-cyan-500/30
rounded-lg
p-3
text-white
"

>

<option>PC1</option>
<option>PC2</option>


</select>


</div>




<div>

<label className="
text-gray-300
text-sm
">

Destination

</label>


<select

value={endNode}

onChange={(e)=>setEndNode(e.target.value)}

className="
w-full
mt-2
bg-slate-900
border
border-cyan-500/30
rounded-lg
p-3
text-white
"

>

<option>SERVER</option>
<option>DATABASE</option>


</select>


</div>





<motion.button

whileHover={{
scale:1.05
}}

onClick={runSimulation}

className="
w-full
bg-cyan-600
hover:bg-cyan-500
text-white
font-bold
rounded-lg
p-3
flex
items-center
justify-center
gap-2
"

>


<Play size={20}/>

Start Analysis

</motion.button>





<button

onClick={resetSimulation}

className="
w-full
border
border-red-500/40
text-red-400
rounded-lg
p-3
flex
justify-center
items-center
gap-2
"

>

<RotateCcw size={20}/>

Reset Network


</button>




</div>


</motion.div>


);

}


export default ControlPanel;