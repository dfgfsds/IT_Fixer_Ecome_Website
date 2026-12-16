"use client";

import React from "react";
import {
    Gamepad2,
    Trophy,
    Cpu,
    Zap,
    Monitor,
    Wifi,
    Layers,
    Sparkles,
    ShieldCheck,
    HardDrive,
    Fan
} from "lucide-react";
import style from "styled-jsx/style";


const gamingTypes = [
    "Esports Gaming",
    "Competitive Gaming",
    "AAA Games",
    "Multiplayer Online Games",
    "Open World Gaming",
    "Virtual Reality Gaming",
    "Sim Racing",
    "Flight Simulation",
    "AI-Enhanced Gaming",
    "Game Streaming"
];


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


export default function CustomGamingPC() {


    return (

        <section className="gaming-section">

            <div className="container">


                <div className="row align-items-center g-5">


                    {/* LEFT CONTENT */}

                    <div className="col-lg-12">


                        <span className="gaming-tag">
                            CUSTOM GAMING PCS
                        </span>


                        <h2>
                            Built For
                            <span> Ultimate Performance</span>
                        </h2>


                        <p className="gaming-desc">

                            Gaming requires speed, responsiveness and reliability.
                            At IT Fixer, we design custom gaming systems that deliver
                            ultra-smooth gameplay, high frame rates, low latency and
                            realistic graphics for modern games.

                        </p>



                        <h4 className="sub-heading">
                            Our Gaming PCs are ideal for:
                        </h4>


                        <div className="gaming-list">

                            {
                                gamingTypes.map((item, index) => (

                                    <div className="game-pill" key={index}>

                                        <Gamepad2 />

                                        {item}

                                    </div>

                                ))
                            }

                        </div>



                        <p className="bottom-text">

                            Whether you enjoy Valorant, Counter-Strike 2, PUBG,
                            Call of Duty, GTA V, Apex Legends, Fortnite, Minecraft
                            or the latest AAA releases, our gaming PCs are engineered
                            to deliver outstanding performance.

                        </p>



                    </div>



                </div>


            </div>


            <style>{`
.gaming-section{

background:#050505;

padding:100px 0;

color:white;

overflow:hidden;

}



.gaming-tag{

color:#9cff00;

font-size:14px;

font-weight:800;

letter-spacing:3px;

}



.gaming-section h2{

font-size:52px;

font-weight:900;

margin:20px 0;

line-height:1.2;

}



.gaming-section h2 span{

color:#9cff00;

}



.gaming-desc{

color:#aaa;

font-size:18px;

line-height:1.8;

}



.sub-heading{

margin-top:35px;

font-size:22px;

}



/* Gaming pills */


.gaming-list{

display:flex;

flex-wrap:wrap;

gap:12px;

margin-top:20px;

}


.game-pill{

display:flex;

align-items:center;

gap:8px;

background:#111;

border:1px solid #222;

padding:12px 18px;

border-radius:30px;

font-size:14px;

transition:.3s;

}



.game-pill svg{

width:18px;

color:#9cff00;

}


.game-pill:hover{

border-color:#9cff00;

transform:translateY(-4px);

}





.bottom-text{

margin-top:30px;

color:#999;

line-height:1.7;

}





/* Performance box */


.performance-box{

background:
linear-gradient(145deg,#111,#070707);

padding:35px;

border-radius:25px;

border:1px solid #222;

box-shadow:
0 0 50px rgba(156,255,0,.1);

}



.performance-header{

display:flex;

align-items:center;

gap:15px;

margin-bottom:25px;

}



.performance-header svg{

background:#9cff00;

color:#000;

padding:10px;

width:55px;

height:55px;

border-radius:15px;

}




.performance-item{

display:flex;

justify-content:space-between;

padding:18px 0;

border-bottom:1px solid #222;

color:#aaa;

}


.performance-item strong{

color:#9cff00;

}



.line{

height:1px;

background:#333;

margin:30px 0;

}



.performance-box h4{

margin-bottom:20px;

}





.benefit-grid{

display:grid;

grid-template-columns:repeat(2,1fr);

gap:15px;

}



.benefit-card{

background:#0d0d0d;

border:1px solid #222;

padding:18px;

border-radius:15px;

}


.benefit-card svg{

color:#9cff00;

width:25px;

}



.benefit-card p{

font-size:13px;

margin:10px 0 0;

color:#ddd;

}




@media(max-width:768px){

.gaming-section h2{

font-size:34px;

}


.performance-box{

margin-top:20px;

}


}
`}</style>
        </section>


    )

}