"use client";

import {
    Laptop,
    Cpu,
    Monitor,
    Fan,
    HardDrive,
    BatteryCharging,
    Sparkles,
    ShieldCheck,
    Zap,
    MoveRight
} from "lucide-react";


const features = [

    {
        icon: <Monitor />,
        title: "High Refresh Rate Displays"
    },

    {
        icon: <Sparkles />,
        title: "Dedicated NVIDIA RTX Graphics"
    },

    {
        icon: <Cpu />,
        title: "Intel Core & AMD Ryzen Processors"
    },

    {
        icon: <Fan />,
        title: "Advanced Cooling Technology"
    },

    {
        icon: <HardDrive />,
        title: "High-Speed NVMe SSD Storage"
    },

    {
        icon: <Laptop />,
        title: "Lightweight & Portable Design"
    },

    {
        icon: <Zap />,
        title: "Excellent Editing Performance"
    },

    {
        icon: <BatteryCharging />,
        title: "Reliable Battery Efficiency"
    }

];



export default function GamingLaptop() {


    return (

        <section className="laptop-section">


            <div className="container">


                <div className="laptop-wrapper">



                    {/* LEFT CONTENT */}


                    <div className="laptop-content">


                        <span>
                            Gaming Laptops for
                        </span>


                           
                        <h2>
  Gaming &


                            <br />

                            <strong>
                                Content Creation
                            </strong>

                        </h2>



                        <p>

                            Need desktop-level performance on the go?
                            IT Fixer offers premium Gaming Laptops and Creator
                            Laptops that combine portability with exceptional performance.

                        </p>



                        <div className="location-box">

                            <ShieldCheck />

                            Our experts help you choose the best Gaming Laptop
                            in Chennai based on your gaming style, streaming
                            requirements, editing needs and budget.

                        </div>



                    </div>







                    {/* CENTER LAPTOP CORE */}



                    <div className="laptop-core">


                        <div className="laptop-device">


                            <div className="screen">


                                <div className="screen-glow">


                                    <Laptop />


                                    <h3>
                                        RTX
                                    </h3>


                                    <p>
                                        PERFORMANCE
                                    </p>


                                </div>


                            </div>



                            <div className="keyboard"></div>


                        </div>



                        <div className="power-status">


                            <div>

                                <span>
                                    GPU
                                </span>

                                <strong>
                                    RTX READY
                                </strong>

                            </div>



                            <div>

                                <span>
                                    CPU
                                </span>

                                <strong>
                                    HIGH POWER
                                </strong>

                            </div>



                            <div>

                                <span>
                                    SSD
                                </span>

                                <strong>
                                    ULTRA FAST
                                </strong>

                            </div>


                        </div>



                    </div>







                    {/* FEATURES */}


                    <div className="feature-zone">


                        <h3>
                            Features
                        </h3>


                        <div className="feature-list">


                            {
                                features.map((item, index) => (


                                    <div
                                        className="feature-item"
                                        key={index}
                                    >


                                        <div className="feature-icon">

                                            {item.icon}

                                        </div>


                                        <p>
                                            {item.title}
                                        </p>


                                        <MoveRight />

                                    </div>


                                ))
                            }



                        </div>


                    </div>




                </div>


            </div>

            <style>{`
.laptop-section{

background:#050505;

padding:110px 0;

color:white;

overflow:hidden;

}




.laptop-wrapper{


display:grid;

grid-template-columns:1fr 320px 1fr;

gap:35px;


background:

linear-gradient(
145deg,
#101010,
#050505
);


border:1px solid #222;


border-radius:40px;


padding:50px;


box-shadow:

0 0 80px rgba(140,255,0,.08);


}





/* LEFT */


.laptop-content span{


color:#9cff00;


letter-spacing:4px;


font-size:13px;


}



.laptop-content h2{


font-size:55px;


font-weight:900;


line-height:1.1;


margin:25px 0;


}



.laptop-content strong{


color:#9cff00;


}



.laptop-content p{


color:#999;


font-size:18px;


line-height:1.8;


}



.location-box{


margin-top:30px;


padding:25px;


background:#111;


border-left:4px solid #9cff00;


color:#aaa;


display:flex;


gap:15px;


line-height:1.7;


font-size:14px;


}



.location-box svg{


color:#9cff00;


min-width:25px;


}







/* LAPTOP */


.laptop-core{


display:flex;

flex-direction:column;

justify-content:center;

align-items:center;


}



.laptop-device{


width:260px;


}



.screen{


height:170px;


background:#111;


border:8px solid #222;


border-radius:15px 15px 5px 5px;


display:flex;

align-items:center;

justify-content:center;


box-shadow:

0 0 50px rgba(140,255,0,.2);


}



.screen-glow{


text-align:center;


color:#9cff00;


}



.screen-glow svg{


width:45px;


}



.screen-glow h3{


font-size:45px;


margin:10px 0 0;


}



.screen-glow p{


font-size:11px;


letter-spacing:3px;


}



.keyboard{


height:18px;


background:#333;


border-radius:0 0 15px 15px;


}



.power-status{


margin-top:35px;


width:100%;


}



.power-status div{


display:flex;

justify-content:space-between;


background:#111;


padding:12px;


margin-bottom:10px;


border-radius:10px;


font-size:12px;


}



.power-status span{

color:#777;

}


.power-status strong{


color:#9cff00;


}





/* FEATURES */


.feature-zone h3{


font-size:30px;


margin-bottom:25px;


}



.feature-list{


display:flex;


flex-direction:column;


gap:12px;


}



.feature-item{


display:flex;


align-items:center;


gap:12px;


padding:14px;


background:#111;


border:1px solid #222;


border-radius:14px;


transition:.3s;


}



.feature-item:hover{


border-color:#9cff00;


transform:translateX(-8px);


}



.feature-icon{


color:#9cff00;


}



.feature-item p{


flex:1;


margin:0;


font-size:13px;


color:#ddd;


}



.feature-item svg{


width:18px;


color:#9cff00;


}





@media(max-width:1200px){


.laptop-wrapper{


grid-template-columns:1fr;


}


.laptop-core{


order:2;


}



.feature-zone{


order:3;


}



}



@media(max-width:600px){


.laptop-wrapper{


padding:25px;


}



.laptop-content h2{


font-size:36px;


}


}
`}</style>
        </section>

    )

}