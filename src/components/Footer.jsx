import React from "react";
import {
  Github,
  ShieldCheck
} from "lucide-react";


function Footer(){


return (

<footer

className="
mt-10
bg-[#050816]
border-t
border-cyan-500/20
py-6
"

>


<div className="
max-w-7xl
mx-auto
px-5
flex
flex-col
md:flex-row
justify-between
items-center
gap-4
"

>


<div className="
flex
items-center
gap-3
"

>


<div className="
bg-cyan-500/20
p-2
rounded-lg
">


<ShieldCheck

className="
text-cyan-400
"

/>


</div>


<div>


<h3 className="
text-white
font-bold
">

Cyber Network Navigation Simulator

</h3>


<p className="
text-gray-500
text-sm
">

Graph Algorithm Visualization Project

</p>


</div>


</div>





<div className="
text-gray-400
text-sm
text-center
">


Built With ❤️ Using React + DSA

<br/>

© 2026 Cyber Network Simulator


</div>






<a

href="https://github.com"

target="_blank"

className="
text-cyan-400
hover:text-cyan-300
"

>


<Github size={26}/>


</a>




</div>


</footer>


);


}


export default Footer;