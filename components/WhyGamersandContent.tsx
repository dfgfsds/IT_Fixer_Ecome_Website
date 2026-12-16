"use client";

import {
    Cpu,
    Gamepad2,
    Video,
    Palette,
    ShieldCheck,
    DollarSign,
    Wrench,
    Truck,
    TestTube,
    Rocket,
    Sparkles
} from "lucide-react";


const advantages = [

    {
        icon: <Gamepad2 />,
        title: "Customized Gaming PC Builds"
    },

    {
        icon: <Video />,
        title: "Streaming-Optimized Systems"
    },

    {
        icon: <Palette />,
        title: "Editing PC Specialists"
    },

    {
        icon: <ShieldCheck />,
        title: "Genuine Brand Components"
    },

    {
        icon: <DollarSign />,
        title: "Competitive Pricing"
    },

    {
        icon: <Wrench />,
        title: "Expert Technical Consultation"
    },

    {
        icon: <ShieldCheck />,
        title: "Reliable After-Sales Support"
    },

    {
        icon: <Truck />,
        title: "Fast Assembly & Delivery"
    },

    {
        icon: <TestTube />,
        title: "Complete Performance Testing"
    },

    {
        icon: <Rocket />,
        title: "Future-Ready Hardware Solutions"
    }

];



export default function WhyGamersandContent() {


    return (

        <section className="dna-section">


            <div className="container">


                <div className="dna-wrapper">



                    {/* HEADER */}


                    <div className="dna-heading">


                        <span>
                            WHY CHOOSE IT FIXER
                        </span>


                        <h2>

                            Built For

                            <strong>
                                Gamers & Content Creators
                            </strong>

                        </h2>



                        <p>

                            Thousands of customers trust IT Fixer because we understand
                            the performance demands of modern gaming and content creation.

                        </p>


                    </div>






                    <div className="dna-layout">





                        {/* LEFT PILLARS */}


                        <div className="pillar-area">


                            <h3>
                                What Makes Us Different?
                            </h3>



                            {

                                advantages.slice(0, 5).map((item, index) => (


                                    <div className="pillar" key={index}>


                                        <div className="pillar-icon">

                                            {item.icon}

                                        </div>


                                        <span>
                                            {item.title}
                                        </span>


                                    </div>


                                ))

                            }


                        </div>







                        {/* CENTER CORE */}



                        <div className="dna-core">


                            <div className="core-ring">


                                <Cpu />


                            </div>



                            <h3>
                                IT
                                FIXER
                            </h3>


                            <p>
                                PERFORMANCE
                                DNA
                            </p>



                            <div className="energy-line"></div>



                        </div>







                        {/* RIGHT PILLARS */}



                        <div className="pillar-area">


                            <h3>
                                Advanced Solutions
                            </h3>


                            {

                                advantages.slice(5, 10).map((item, index) => (


                                    <div className="pillar" key={index}>


                                        <div className="pillar-icon">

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







                    {/* FOOTER */}



                    <div className="future-box">


                        <Sparkles />


                        <p>

                            We stay updated with the latest gaming technologies,
                            AI-powered hardware innovations, RTX graphics and
                            next-generation components to deliver systems that are
                            built for today and ready for tomorrow.

                        </p>


                    </div>





                </div>


            </div>

            <style>{`
.dna-section{

background:#050505;

padding:110px 0;

color:white;

overflow:hidden;

}



.dna-wrapper{


background:

radial-gradient(
circle at center,
rgba(140,255,0,.08),
transparent 35%
),

#090909;


border:1px solid #222;


border-radius:45px;


padding:55px;


}




.dna-heading{

text-align:center;

}



.dna-heading span{

color:#9cff00;

letter-spacing:5px;

font-size:13px;

}



.dna-heading h2{

font-size:55px;

font-weight:900;

margin:20px 0;


}



.dna-heading strong{

color:#9cff00;


}



.dna-heading p{

max-width:800px;

margin:auto;

color:#999;

font-size:18px;

line-height:1.8;


}






/* MAIN DNA */


.dna-layout{


display:grid;


grid-template-columns:1fr 260px 1fr;


gap:40px;


align-items:center;


margin-top:70px;


}






/* PILLARS */


.pillar-area h3{


font-size:22px;


color:#9cff00;


margin-bottom:25px;


}



.pillar{


display:flex;

align-items:center;


gap:18px;


background:#111;


border:1px solid #222;


padding:18px;


border-radius:18px;


margin-bottom:15px;


transition:.35s;


}



.pillar:hover{


border-color:#9cff00;


transform:translateX(8px);


}



.pillar-icon{


width:45px;

height:45px;


background:#050505;


border-radius:12px;


display:flex;


align-items:center;


justify-content:center;


color:#9cff00;


}



.pillar-icon svg{

width:22px;

}



.pillar span{


font-size:14px;


color:#ddd;


}







/* CORE */


.dna-core{


text-align:center;


position:relative;


}



.core-ring{


width:180px;


height:180px;


margin:auto;


border-radius:50%;


background:#9cff00;


color:#000;


display:flex;


align-items:center;


justify-content:center;


box-shadow:


0 0 80px rgba(140,255,0,.8);


position:relative;


}



.core-ring::before{


content:"";


position:absolute;


width:220px;


height:220px;


border:1px solid #9cff00;


border-radius:50%;


opacity:.3;


}



.core-ring svg{


width:70px;


height:70px;


}



.dna-core h3{


font-size:40px;


margin:35px 0 0;


color:#9cff00;


font-weight:900;


}



.dna-core p{


letter-spacing:6px;


color:#777;


}



.energy-line{


height:2px;


width:100px;


background:#9cff00;


margin:25px auto;


}





/* FOOTER */


.future-box{


margin-top:60px;


display:flex;


align-items:center;


gap:20px;


padding:30px;


background:#111;


border-left:4px solid #9cff00;


}



.future-box svg{


color:#9cff00;


width:35px;


}



.future-box p{


margin:0;


color:#aaa;


line-height:1.8;


}





@media(max-width:992px){


.dna-layout{


grid-template-columns:1fr;


}


.dna-core{


order:-1;


}



}



@media(max-width:600px){


.dna-wrapper{

padding:25px;

}


.dna-heading h2{


font-size:35px;


}


}
`}</style>
        </section>


    )

}