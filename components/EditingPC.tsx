"use client";

import {
  Film,
  Cpu,
  Clock,
  MonitorPlay,
  CheckCircle,
  Sparkles,
  Play
} from "lucide-react";


const editingUses = [
  "YouTube Video Editing",
  "Short Video Editing",
  "Wedding Video Editing",
  "Corporate Video Production",
  "Social Media Content Creation",
  "Motion Graphics",
  "4K & 8K Video Editing",
  "Animation Projects"
];


const software = [
  "Adobe Premiere Pro",
  "Adobe After Effects",
  "Adobe Photoshop",
  "Adobe Illustrator",
  "DaVinci Resolve",
  "Blender",
  "Cinema 4D",
  "Autodesk Maya"
];



export default function EditingPC(){


return (

<section className="creative-editing">


<div className="container">


<div className="creative-wrapper">



{/* TITLE */}


<div className="creative-title">




<h2>

Professional Editing PCs

<br/>

<strong>
For Content Creators
</strong>

</h2>


<p>

Video editing demands powerful hardware capable of handling
large media files, high-resolution timelines and multiple
creative applications with ease.

</p>


</div>






{/* WORKFLOW TIMELINE */}



<div className="timeline-box">


<div className="timeline-title">

<Film/>

Editing PC Workflow

</div>



<div className="timeline-flow">


{
editingUses.map((item,index)=>(


<div 
className="workflow-node"
key={index}
>


<div className="node-circle">

{index+1}

</div>


<h4>
{item}
</h4>


</div>


))
}



</div>


</div>







<div className="row mt-5 align-items-center">





{/* PERFORMANCE */}


<div className="col-lg-4">


<div className="performance-box">


<div className="performance-icon">

<Cpu/>

</div>



<h3>
Creative Performance
</h3>



<div className="performance-item">

<Clock/>

Reduce Rendering Times

</div>


<div className="performance-item">

<MonitorPlay/>

High Resolution Timeline

</div>


<div className="performance-item">

<Sparkles/>

Smooth Creative Experience

</div>



</div>


</div>







{/* SOFTWARE */}



<div className="col-lg-8">


<div className="software-section">


<h3>
Compatible Creative Software
</h3>



<div className="software-list">


{

software.map((item,index)=>(


<div 
className="software-pill"
key={index}
>


<CheckCircle/>

{item}


</div>


))


}



</div>


</div>


</div>





</div>







{/* FOOTER MESSAGE */}


<div className="creator-message">


<div className="message-icon">

<Play/>

</div>



<p>

Our editing PCs reduce rendering times,
improve editing efficiency and provide a smooth
creative experience for professionals and creators.

</p>



</div>



</div>


</div>

<style>{`
.creative-editing{

background:#050505;

padding:100px 0;

color:white;

}



.creative-wrapper{

background:#090909;

border:1px solid #222;

border-radius:35px;

padding:50px;

}




.creative-title{

text-align:center;

}



.creative-title span{

color:#9cff00;

letter-spacing:4px;

font-size:13px;

font-weight:700;

}



.creative-title h2{

font-size:52px;

font-weight:900;

margin:20px 0;

}



.creative-title strong{

color:#9cff00;

}



.creative-title p{

max-width:750px;

margin:auto;

color:#999;

font-size:18px;

line-height:1.8;

}





/* Timeline */


.timeline-box{


margin-top:70px;

background:#0d0d0d;

border:1px solid #222;

border-radius:35px;

padding:45px;


}



.timeline-title{


display:flex;

justify-content:center;

align-items:center;

gap:15px;


font-size:22px;

color:#9cff00;

font-weight:700;


}



.timeline-flow{


display:grid;

grid-template-columns:repeat(4,1fr);

gap:35px;

margin-top:50px;


}



.workflow-node{

text-align:center;

position:relative;

}



.node-circle{


width:65px;

height:65px;

margin:auto;


display:flex;

align-items:center;

justify-content:center;


background:#9cff00;

color:#000;


border-radius:50%;


font-size:22px;

font-weight:900;


}



.workflow-node h4{


font-size:14px;

margin-top:20px;

color:#ddd;

line-height:1.5;


}







/* Performance */


.performance-box{


background:#101010;

border:1px solid #222;


border-radius:25px;


padding:35px;


}



.performance-icon{


width:70px;

height:70px;


display:flex;

align-items:center;

justify-content:center;


background:#9cff00;

color:#000;


border-radius:20px;


}



.performance-icon svg{

width:35px;

}



.performance-box h3{


font-size:28px;

margin:25px 0;


}



.performance-item{


display:flex;

align-items:center;

gap:12px;


padding:15px;


background:#080808;


border-radius:12px;


margin-top:12px;


font-size:14px;


color:#ccc;


}



.performance-item svg{


color:#9cff00;

width:20px;


}







/* SOFTWARE */


.software-section{


padding-left:30px;


}



.software-section h3{


font-size:28px;

margin-bottom:30px;


}



.software-list{


display:flex;

flex-wrap:wrap;

gap:15px;


}



.software-pill{


display:flex;

align-items:center;

gap:10px;


padding:14px 20px;


border-radius:50px;


background:#111;


border:1px solid #222;


color:#ddd;


transition:.3s;


}



.software-pill:hover{


border-color:#9cff00;


transform:translateY(-4px);


}



.software-pill svg{


color:#9cff00;

width:18px;


}





/* MESSAGE */


.creator-message{


margin-top:40px;


background:#111;


border-left:4px solid #9cff00;


padding:25px;


display:flex;

gap:20px;

align-items:center;


}



.message-icon{


width:55px;

height:55px;


background:#9cff00;

color:#000;


border-radius:50%;


display:flex;

align-items:center;

justify-content:center;


flex-shrink:0;


}



.creator-message p{


margin:0;


color:#aaa;

line-height:1.8;


}





@media(max-width:992px){


.creative-wrapper{

padding:25px;

}



.timeline-flow{


grid-template-columns:repeat(2,1fr);


}



.software-section{

padding-left:0;

margin-top:30px;

}


}



@media(max-width:600px){


.creative-title h2{

font-size:34px;

}



.timeline-flow{


grid-template-columns:1fr;


}



}
`}</style>
</section>

)

}