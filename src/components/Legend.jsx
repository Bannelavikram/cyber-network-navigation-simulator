import React from "react";


function Legend(){


const items=[

{
name:"Normal Node",
color:"bg-cyan-400"
},

{
name:"Visited Node",
color:"bg-yellow-400"
},

{
name:"Active Path",
color:"bg-green-400"
},

{
name:"Network Connection",
color:"bg-gray-500"
}

];


return (

<div

className="
bg-[#050816]
border
border-cyan-500/20
rounded-2xl
p-5
shadow-xl
"

>


<h2 className="
text-cyan-400
font-bold
mb-4
">

Network Legend

</h2>




<div className="
space-y-3
">

{

items.map((item,index)=>(


<div

key={index}

className="
flex
items-center
gap-3
text-gray-300
"

>


<span

className={`
w-4
h-4
rounded-full
${item.color}
`}

>

</span>



<span>

{item.name}

</span>



</div>


))

}


</div>


</div>


);


}


export default Legend;