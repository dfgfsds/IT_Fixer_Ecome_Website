"use client";

import {
    Cpu,
    Zap,
    Fan,
    Layers,
    Sparkles,
    Monitor,
    HardDrive,
    ShieldCheck
} from "lucide-react";


const benefits = [
    {
        icon: <Zap />,
        title: "Higher FPS Performance"
    },
    {
        icon: <Fan />,
        title: "Superior Cooling Solutions"
    },
    {
        icon: <Layers />,
        title: "Future-Ready Upgrade Options"
    },
    {
        icon: <Sparkles />,
        title: "RGB Gaming Builds"
    },
    {
        icon: <Cpu />,
        title: "NVIDIA RTX Ray Tracing"
    },
    {
        icon: <Monitor />,
        title: "AI-Powered Graphics Performance"
    },
    {
        icon: <HardDrive />,
        title: "Ultra-Fast NVMe SSD Storage"
    },
    {
        icon: <ShieldCheck />,
        title: "Stable & Reliable Performance"
    }
];


export default function GamingPerformance() {


    return (

        <section className="performance-section">

            <div className="container">


                <div className="performance-wrapper">


                    {/* LEFT SIDE */}

                    <div className="performance-status">


                        <div className="cpu-circle">

                            <Cpu />

                        </div>


                        <h3>
                            Gaming
                            <br />
                            <span>Performance</span>
                        </h3>



                        <div className="status-box">

                            <div>
                                FPS PERFORMANCE
                            </div>

                            <strong>
                                ULTRA HIGH
                            </strong>

                        </div>



                        <div className="status-box">

                            <div>
                                GRAPHICS
                            </div>

                            <strong>
                                RTX READY
                            </strong>

                        </div>



                        <div className="status-box">

                            <div>
                                STORAGE
                            </div>

                            <strong>
                                NVME SSD
                            </strong>

                        </div>



                        <div className="status-box">

                            <div>
                                COOLING
                            </div>

                            <strong>
                                ADVANCED
                            </strong>

                        </div>


                    </div>




                    {/* RIGHT SIDE */}


                    <div className="benefit-panel">


                        <div className="panel-title">

                            <h2>
                                Gaming PC
                                <span>
                                    Advantages
                                </span>
                            </h2>

                            <p>
                                Built for extreme gaming performance
                            </p>

                        </div>



                        <div className="benefit-container">


                            {
                                benefits.map((item, index) => (

                                    <div
                                        className="benefit-box"
                                        key={index}
                                    >

                                        <div className="benefit-icon">

                                            {item.icon}

                                        </div>


                                        <div>

                                            <h4>
                                                {item.title}
                                            </h4>

                                        </div>


                                    </div>

                                ))
                            }


                        </div>


                    </div>


                </div>


            </div>

            <style>{`
.performance-section{

background:#050505;

padding:100px 0;

color:white;

}



.performance-wrapper{

display:grid;

grid-template-columns:350px 1fr;

gap:40px;

background:#090909;

border:1px solid #1d1d1d;

padding:40px;

border-radius:30px;

box-shadow:
0 0 60px rgba(140,255,0,.08);

}



/* LEFT */


.performance-status{

background:
linear-gradient(
160deg,
#101010,
#050505
);

border-radius:25px;

padding:30px;

border:1px solid #222;

}


.cpu-circle{

width:80px;

height:80px;

border-radius:50%;

display:flex;

align-items:center;

justify-content:center;

background:#8cff00;

color:black;

box-shadow:
0 0 30px #8cff00;

}


.cpu-circle svg{

width:40px;

height:40px;

}



.performance-status h3{

font-size:35px;

font-weight:800;

margin:30px 0;

}



.performance-status h3 span{

color:#8cff00;

}



.status-box{

display:flex;

justify-content:space-between;

padding:18px 0;

border-bottom:1px solid #222;

font-size:14px;

color:#999;

}


.status-box strong{

color:#8cff00;

}





/* RIGHT */


.panel-title h2{

font-size:42px;

font-weight:900;

}



.panel-title span{

color:#8cff00;

}


.panel-title p{

color:#888;

}



.benefit-container{

display:grid;

grid-template-columns:repeat(2,1fr);

gap:20px;

margin-top:35px;

}




.benefit-box{


background:#111;

border:1px solid #222;

padding:25px;

border-radius:18px;


display:flex;

align-items:center;

gap:18px;


transition:.3s;

position:relative;

overflow:hidden;

}



.benefit-box:hover{


border-color:#8cff00;

transform:translateY(-8px);


}



.benefit-box::before{

content:"";

position:absolute;

width:100px;

height:100px;

background:#8cff00;

filter:blur(90px);

opacity:.15;

right:-20px;

}




.benefit-icon{


width:55px;

height:55px;

background:#0b0b0b;

border:1px solid #8cff00;

border-radius:15px;


display:flex;

align-items:center;

justify-content:center;

color:#8cff00;


}


.benefit-icon svg{

width:26px;

}



.benefit-box h4{

font-size:15px;

text-transform:uppercase;

margin:0;

}





@media(max-width:992px){


.performance-wrapper{

grid-template-columns:1fr;

}


}


@media(max-width:600px){


.benefit-container{

grid-template-columns:1fr;

}


.performance-wrapper{

padding:20px;

}


.panel-title h2{

font-size:32px;

}


}
`}</style>
        </section>

    )

}