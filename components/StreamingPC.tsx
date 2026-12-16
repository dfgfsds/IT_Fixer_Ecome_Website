"use client";

import {
    Radio,
    Youtube,
    Twitch,
    Facebook,
    Video,
    Cpu,
    HardDrive,
    Network,
    Monitor,
    Layers,
    Zap,
    ShieldCheck
} from "lucide-react";


const platforms = [
    {
        icon: <Youtube />,
        title: "YouTube Live"
    },
    {
        icon: <Twitch />,
        title: "Twitch Streaming"
    },
    {
        icon: <Facebook />,
        title: "Facebook Gaming"
    },
    {
        icon: <Video />,
        title: "OBS Studio"
    },
    {
        icon: <Monitor />,
        title: "Multi-Camera Streaming"
    },
    {
        icon: <Radio />,
        title: "Podcast Recording"
    },
    {
        icon: <Layers />,
        title: "Content Creation"
    },
    {
        icon: <Zap />,
        title: "Live Broadcast Production"
    }
];


const specs = [
    {
        icon: <Cpu />,
        title: "Multi-Core Processors"
    },
    {
        icon: <Video />,
        title: "NVIDIA RTX Video Encoding"
    },
    {
        icon: <Layers />,
        title: "High-Speed DDR5 Memory"
    },
    {
        icon: <HardDrive />,
        title: "Ultra-Fast SSD Storage"
    },
    {
        icon: <Monitor />,
        title: "Multi-Monitor Support"
    },
    {
        icon: <Network />,
        title: "High-Speed Networking"
    },
    {
        icon: <Zap />,
        title: "Smooth Multi-Tasking"
    },
    {
        icon: <ShieldCheck />,
        title: "Stable Long-Duration Streaming"
    }
];


export default function StreamingPC() {


    return (

        <section className="creator-section">

            <div className="container">


                <div className="creator-wrapper">


                    {/* HEADER */}


                    <div className="creator-heading">

                        <span>
                            CREATOR WORKSTATION
                        </span>


                        <h2>

                            Streaming PCs Built For

                            <strong>
                                YouTube, Twitch & Facebook Gaming
                            </strong>

                        </h2>


                        <p>

                            Professional systems designed for gaming,
                            recording, editing and live broadcasting
                            without performance drops.

                        </p>


                    </div>




                    <div className="row g-4 mt-4">


                        {/* PLATFORM SIDE */}


                        <div className="col-lg-5">


                            <div className="stream-card">


                                <h4>
                                    Streaming Ecosystem
                                </h4>


                                <div className="platform-list">


                                    {
                                        platforms.map((item, index) => (

                                            <div className="platform-item" key={index}>


                                                <div className="platform-icon">

                                                    {item.icon}

                                                </div>


                                                <p>
                                                    {item.title}
                                                </p>


                                            </div>

                                        ))
                                    }


                                </div>


                            </div>


                        </div>





                        {/* CENTER CORE */}


                        <div className="col-lg-3">


                            <div className="live-core">


                                <div className="live-circle">

                                    <Radio />

                                </div>


                                <h3>
                                    LIVE
                                </h3>


                                <p>
                                    STREAM
                                    ENGINE
                                </p>


                                <div className="signal">

                                    <span></span>
                                    <span></span>
                                    <span></span>

                                </div>


                            </div>


                        </div>





                        {/* FEATURES */}


                        <div className="col-lg-4">


                            <div className="spec-panel">


                                <h4>
                                    Streaming Features
                                </h4>


                                {
                                    specs.map((item, index) => (


                                        <div className="spec-row" key={index}>


                                            <div>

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





                    <div className="creator-footer">

                        Whether you're a beginner or an experienced creator,
                        our streaming systems deliver smooth broadcasts while
                        maintaining excellent gaming performance.

                    </div>



                </div>


            </div>
            <style>{`
.creator-section{

background:#050505;

padding:100px 0;

color:white;

}


.creator-wrapper{

background:#0b0b0b;

border:1px solid #222;

border-radius:35px;

padding:50px;

box-shadow:
0 0 80px rgba(140,255,0,.08);

}



.creator-heading{

text-align:center;

}


.creator-heading span{

color:#8cff00;

letter-spacing:4px;

font-size:13px;

}



.creator-heading h2{

font-size:48px;

font-weight:900;

margin:20px 0;

}



.creator-heading strong{

color:#8cff00;

display:block;

}



.creator-heading p{

color:#999;

font-size:18px;

}





/* PLATFORM */


.stream-card,
.spec-panel{


background:#090909;

border:1px solid #222;

border-radius:25px;

padding:30px;

height:100%;

}



.stream-card h4,
.spec-panel h4{

color:#8cff00;

font-size:22px;

margin-bottom:25px;

}



.platform-list{

display:grid;

grid-template-columns:1fr 1fr;

gap:15px;

}



.platform-item{


background:#111;

border:1px solid #222;

padding:15px;

border-radius:15px;

display:flex;

gap:12px;

align-items:center;

transition:.3s;


}


.platform-item:hover{

border-color:#8cff00;

transform:translateY(-5px);

}



.platform-icon{

color:#8cff00;

}



.platform-item p{

margin:0;

font-size:14px;

}





/* LIVE CORE */


.live-core{

height:100%;

min-height:430px;

background:

radial-gradient(
circle,
rgba(140,255,0,.15),
transparent 55%
);

display:flex;

flex-direction:column;

justify-content:center;

align-items:center;


border:1px solid #222;

border-radius:30px;

}



.live-circle{

width:120px;

height:120px;

border-radius:50%;

background:#8cff00;

color:black;

display:flex;

align-items:center;

justify-content:center;

box-shadow:

0 0 60px #8cff00;

}



.live-circle svg{

width:55px;

}



.live-core h3{

font-size:70px;

font-weight:900;

color:#8cff00;

margin:25px 0 0;

}



.live-core p{

letter-spacing:5px;

color:#aaa;

}



.signal{

display:flex;

gap:8px;

}



.signal span{

width:10px;

height:35px;

background:#8cff00;

animation:pulse 1s infinite alternate;

}


.signal span:nth-child(2){

height:55px;

}


@keyframes pulse{

to{

opacity:.3;

}

}





/* SPEC */


.spec-row{

display:flex;

align-items:center;

gap:15px;

padding:15px 0;

border-bottom:1px solid #222;

}


.spec-row svg{

color:#8cff00;

}



.spec-row span{

font-size:14px;

}





.creator-footer{


margin-top:35px;

padding:25px;

background:#111;

border-left:3px solid #8cff00;

color:#aaa;

line-height:1.7;


}



@media(max-width:992px){


.creator-wrapper{

padding:25px;

}


.creator-heading h2{

font-size:32px;

}


.live-core{

min-height:300px;

}

}


@media(max-width:600px){


.platform-list{

grid-template-columns:1fr;

}

}
`}</style>
        </section>


    )

}