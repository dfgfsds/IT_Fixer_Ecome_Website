"use client";

import {
  Cpu,
  Gamepad2,
  HardDrive,
  Monitor,
  Keyboard,
  Mouse,
  Headphones,
  CircuitBoard,
  Fan,
  MemoryStick,
  ShieldCheck,
  Sparkles
} from "lucide-react";


const products = [

{
icon:<Cpu/>,
title:"NVIDIA GeForce RTX Graphics Cards"
},

{
icon:<CircuitBoard/>,
title:"AMD Radeon Graphics Cards"
},

{
icon:<Cpu/>,
title:"Intel Core Processors"
},

{
icon:<Cpu/>,
title:"AMD Ryzen Processors"
},

{
icon:<CircuitBoard/>,
title:"Gaming Motherboards"
},

{
icon:<MemoryStick/>,
title:"DDR5 RAM"
},

{
icon:<HardDrive/>,
title:"NVMe SSDs"
},

{
icon:<Fan/>,
title:"Liquid CPU Coolers"
},

{
icon:<Gamepad2/>,
title:"Gaming Cabinets"
},

{
icon:<Monitor/>,
title:"Gaming Monitors"
},

{
icon:<Keyboard/>,
title:"Mechanical Gaming Keyboards"
},

{
icon:<Mouse/>,
title:"Gaming Mouse"
},

{
icon:<Headphones/>,
title:"Gaming Headsets"
},

{
icon:<Sparkles/>,
title:"Streaming Accessories"
}

];



export default function GamingHardware(){


return (

<section className="hardware-section">


<div className="container">


<div className="hardware-wrapper">



{/* HEADER */}


<div className="hardware-title">


<span>
PREMIUM GAMING ECOSYSTEM
</span>


<h2>

Gaming Hardware

<strong>
 & Accessories
</strong>

</h2>


<p>

IT Fixer supplies high-quality gaming hardware and
accessories from globally trusted brands.

</p>


</div>







{/* MAIN ARSENAL */}


<div className="hardware-arena">



{/* LEFT SIDE */}


<div className="hardware-intro">


<div className="core-box">


<ShieldCheck/>


<h3>
MAXIMUM
</h3>


<p>
PERFORMANCE
</p>


</div>



<div className="quality-line">

Every component is selected to ensure maximum
performance, reliability and long-term durability.

</div>


</div>







{/* PRODUCT AREA */}



<div className="product-area">


<h3>
Available Products
</h3>



<div className="product-cloud">


{

products.map((item,index)=>(


<div 
className="product-item"
key={index}
>


<div className="product-icon">

{item.icon}

</div>


<span>
{item.title}
</span>


</div>


))


}


</div>


</div>




</div>





</div>


</div>

<style>{`
.hardware-section{

background:#050505;

padding:110px 0;

color:white;

}



.hardware-wrapper{


background:

linear-gradient(
145deg,
#101010,
#050505
);


border:1px solid #222;


border-radius:40px;


padding:55px;


box-shadow:

0 0 90px rgba(140,255,0,.08);


}




.hardware-title{


text-align:center;


}



.hardware-title span{


color:#9cff00;


letter-spacing:5px;


font-size:13px;


}



.hardware-title h2{


font-size:55px;


font-weight:900;


margin:20px 0;


}



.hardware-title strong{


color:#9cff00;


}



.hardware-title p{


color:#999;


font-size:18px;


}






/* ARENA */


.hardware-arena{


margin-top:60px;


display:grid;


grid-template-columns:280px 1fr;


gap:40px;


}





.hardware-intro{


display:flex;


flex-direction:column;


gap:25px;


}





.core-box{


height:280px;


background:#0d0d0d;


border:1px solid #222;


border-radius:30px;


display:flex;


flex-direction:column;


align-items:center;


justify-content:center;


position:relative;


overflow:hidden;


}




.core-box::before{


content:"";


position:absolute;


width:180px;


height:180px;


background:#9cff00;


filter:blur(100px);


opacity:.15;


}



.core-box svg{


width:55px;


height:55px;


color:#9cff00;


z-index:1;


}



.core-box h3{


font-size:38px;


margin:15px 0 0;


color:#9cff00;


}



.core-box p{


letter-spacing:4px;


color:#aaa;


}




.quality-line{


background:#111;


border-left:4px solid #9cff00;


padding:25px;


color:#aaa;


line-height:1.8;


font-size:14px;


}






/* PRODUCTS */


.product-area{


background:#080808;


border:1px solid #222;


border-radius:30px;


padding:35px;


}




.product-area h3{


color:#9cff00;


font-size:28px;


margin-bottom:30px;


}





.product-cloud{


display:grid;


grid-template-columns:repeat(2,1fr);


gap:18px;


}





.product-item{


display:flex;


align-items:center;


gap:15px;


padding:18px;


background:#111;


border:1px solid #222;


border-radius:18px;


transition:.35s;


position:relative;


overflow:hidden;


}



.product-item::after{


content:"";


position:absolute;


width:80px;


height:80px;


background:#9cff00;


filter:blur(60px);


right:-20px;


opacity:0;


transition:.3s;


}



.product-item:hover{


border-color:#9cff00;


transform:translateY(-5px);


}



.product-item:hover::after{


opacity:.2;


}



.product-icon{


width:45px;


height:45px;


display:flex;


align-items:center;


justify-content:center;


background:#050505;


border-radius:12px;


color:#9cff00;


flex-shrink:0;


}



.product-icon svg{


width:24px;


}



.product-item span{


font-size:14px;


color:#ddd;


line-height:1.5;


}





@media(max-width:992px){


.hardware-arena{


grid-template-columns:1fr;


}



}





@media(max-width:600px){


.hardware-wrapper{


padding:25px;


}



.hardware-title h2{


font-size:36px;


}



.product-cloud{


grid-template-columns:1fr;


}


}
`}</style>
</section>

)

}