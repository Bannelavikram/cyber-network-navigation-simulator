import React from "react";
import { motion } from "framer-motion";
import {
  Activity,
  Route,
  Timer,
  Network,
  CheckCircle,
  XCircle
} from "lucide-react";


function ResultPanel({

algorithm,
path,
visitedNodes,
distance,
status

}) {


return (

<motion.div

initial={{
opacity:0,
y:20
}}

animate={{
opacity:1,
y:0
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
flex
items-center
gap-2
">

<Activity size={22}/>

Analysis Report

</h2>




<div className="
grid
grid-cols-2
gap-4
mb-5
">



<div className="
bg-slate-900
rounded-xl
p-4
">

<p className="
text-gray-400
text-sm
">

Algorithm

</p>


<h3 className="
text-white
font-bold
mt-1
">

{algorithm || "Not Selected"}

</h3>


</div>




<div className="
bg-slate-900
rounded-xl
p-4
">

<p className="
text-gray-400
text-sm
">

Nodes Visited

</p>


<h3 className="
text-white
font-bold
mt-1
">

{visitedNodes?.length || 0}

</h3>


</div>



<div className="
bg-slate-900
rounded-xl
p-4
">

<p className="
text-gray-400
text-sm
">

Distance

</p>


<h3 className="
text-white
font-bold
mt-1
flex
items-center
gap-2
">

<Timer size={18}/>

{distance || "--"}

</h3>


</div>




<div className="
bg-slate-900
rounded-xl
p-4
">

<p className="
text-gray-400
text-sm
">

Network Status

</p>


<h3 className="
font-bold
mt-1
flex
items-center
gap-2
">


{
status==="FOUND"

?

<>

<CheckCircle 
size={20}
className="text-green-400"
/>

<span className="text-green-400">
Path Found
</span>

</>

:

<>

<XCircle
size={20}
className="text-red-400"
/>

<span className="text-red-400">
Waiting
</span>

</>

}


</h3>


</div>


</div>






<div className="
bg-slate-900
rounded-xl
p-5
">


<h3 className="
text-gray-300
font-semibold
flex
items-center
gap-2
mb-3
">


<Route size={20}/>

Shortest Path


</h3>




{

path && path.length > 0

?


<div className="
flex
flex-wrap
items-center
gap-2
">


{

path.map((node,index)=>(

<React.Fragment key={index}>


<span

className="
bg-cyan-500/20
border
border-cyan-400/30
px-3
py-2
rounded-lg
text-cyan-300
"

>

{node}

</span>


{

index !== path.length-1 &&

<span className="
text-green-400
">

→

</span>

}



</React.Fragment>

))

}


</div>


:


<p className="
text-gray-500
">

Run simulation to view route

</p>


}



</div>



</motion.div>


);

}


export default ResultPanel;