"use client";

import React, { useState } from "react";

export default function TestimonialSection() {
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    const toggleFaq = (index: number) => {
        setOpenFaq(openFaq === index ? null : index);
    };

    const testimonials = [
        {
            review: "IT Fixer is truly the best gaming PC shop in Chennai. I got a custom gaming PC built with an RTX GPU, liquid cooling, and top-end Ryzen processor. The team explained the gaming PC configuration, pricing, and future upgrades clearly. My new rig delivers high FPS gaming performance in Valorant and GTA V. Highly recommend their professional gaming PC builders!",
            name: "Arun Kumar",
            role: "Competitive Gamer & Streamer",
        },
        {
            review: "If you're searching for a gaming PC shop near me, IT Fixer is the one! Their experts helped me choose the perfect budget gaming PC in Chennai with SSD, 16GB RAM, and a powerful graphics card. The build quality is excellent, and the cable management is super clean. Best place to buy gaming PC in Chennai for any budget.",
            name: "Sneha R",
            role: "Tech Student & Casual Gamer",
        },
        {
            review: "I needed a gaming PC for streaming and video editing, and IT Fixer built a beast! They provided the right GPU upgrade, optimized BIOS setup, and performed complete PC stress testing. The performance is flawless even with heavy editing and 4K rendering. Truly the trusted gaming PC shop in Chennai with genuine components.",
            name: "Rahul Dev",
            role: "Video Editor & Content Creator",
        },
        {
            review: "I was confused between prebuilt vs custom gaming PC, and IT Fixer guided me with complete transparency. They showed me multiple gaming PC configuration options within my budget and helped me build a custom gaming PC under 1 lakh in Chennai. Amazing customer support and the most reliable gaming computer store I’ve dealt with.",
            name: "Meera S",
            role: "IT Professional",
        },
        {
            review: "The best gaming PC showroom in Chennai! I visited from Velachery, and the team provided me with a high-end gaming desktop that fits my esports needs. The pricing is competitive, and they use only genuine PC parts. If you're in T Nagar, Tambaram, or Anna Nagar, IT Fixer is worth the trip!",
            name: "Karthik Raj",
            role: "Esports Player (Valorant)",
        },
        {
            review: "As a beginner gamer, I didn’t know where to start. IT Fixer helped me understand gaming PC prices in Chennai, recommended the right Intel i5 gaming processor, and built an upgrade-ready system with RTX graphics. Smooth gameplay, no bottlenecks, and amazing after-sales gaming PC support in Chennai. Truly the best PC builder in Chennai!",
            name: "Vishal Prakash",
            role: "First-Time Gaming PC Buyer",
        },
    ];

    const faqs = [
        {
            question: "1. Where is the best place to build a custom gaming PC in Chennai?",
            answer: "IT Fixer (itfixer.in) is one of Chennai’s premier custom gaming PC builders. We provide transparent part-by-part pricing, genuine branded hardware, professional cable management, BIOS tuning, and full pre-delivery stress testing, plus an Interactive Experience Zone where you can test live gaming rigs before buying."
        },
        {
            question: "2. Can I test a gaming or editing pc build Chennai before purchasing?",
            answer: "Yes, at IT Fixer’s Chennai showroom. Our Interactive Experience Zone lets you benchmark real-time FPS, test mechanical peripherals, and experience high-end gaming and 4K video editing workstations hands-on before finalizing your custom build."
        },
        {
            question: "3. What is the cost of a Custom PC Build in Chennai?",
            answer: "Custom gaming PC builds at IT Fixer start around ₹45,000–₹50,000 for entry-level 1080p gaming and scale up to ₹2,50,000+ for flagship 4K RTX gaming and workstation rigs. You get a fully itemized component quote with zero hidden charges."
        },
        {
            question: "4. Where can I buy genuine computer components in Chennai with manufacturer warranty?",
            answer: "You can buy 100% genuine PC components directly from IT Fixer in Chennai. We stock official-warranty processors, motherboards, graphics cards, RAM, SSDs, cases, and cooling solutions from Intel, AMD, NVIDIA, ASUS, MSI, Gigabyte, Corsair, and Cooler Master."
        },
        {
            question: "5. How do I fix a gaming PC that is overheating or dropping FPS in Chennai?",
            answer: "Bring your rig to IT Fixer Chennai for thermal and performance optimization. Our technicians perform deep dust cleaning, high-grade thermal repasting, airflow rebalancing, and BIOS/driver tuning to restore peak frame rates and lower temperatures."
        },
        {
            question: "6. Where can I buy affordable pc components & gaming pc builds in Chennai?",
            answer: "IT Fixer Computers (itfixer.in) — located at New No. 29 (Old No. 31 & 32), Anjugam Nagar, 1st Street, Jafferkhanpet (Opposite Kasi Theatre), Ashok Nagar, Chennai 600083 — is a reliable spot for budget gaming rigs and genuine PC parts. They are open Monday to Sunday, 9:00 AM – 9:00 PM, and offer full component-level manufacturer warranties with transparent pricing."
        }
    ];

    return (
        <section className="testimonial-section-2 section-padding pt-2 pb-5 fix overflow-hidden" style={{ backgroundColor: "#080808" }}>
            <div className="container">
                {/* Testimonial Row */}
                <div className="row g-4 align-items-center mb-5">
                    <div className="col-xl-6">
                        <div className="testimonial-box-items-2">
                            <div className="border-shape">
                                <img src="assets/img/home-2/border-shape.png" alt="" />
                            </div>

                            <div className="swiper tetsimonial-slider-2">
                                <div className="swiper-wrapper">
                                    {testimonials.map((item, index) => (
                                        <div className="swiper-slide" key={index}>
                                            <div className="testimonial-box-slider">
                                                <div className="quote-icon">
                                                    <img src="assets/img/home-2/quote.png" alt="img" />
                                                </div>
                                                <p>"{item.review}"</p>
                                                <div className="client-info-items">
                                                    <div className="client-info">
                                                        <img src="https://www.google.com/favicon.ico" alt="Google" />
                                                        <div className="content">
                                                            <h4>{item.name}</h4>
                                                            <span>{item.role}</span>
                                                        </div>
                                                    </div>
                                                    <div className="star">
                                                        {[...Array(5)].map((_, i) => (
                                                            <i key={i} className="fa-solid fa-star"></i>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="testi-pagi">
                                <div className="array-button d-flex align-items-center">
                                    <button className="array-prev">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
                                            <g clipPath="url(#clip0_0_434)">
                                                <path d="M1.16006 18L14.762 18C15.4019 18 15.9222 17.4797 15.9222 16.8398C15.9222 16.2 15.4019 15.6797 14.762 15.6797L3.96553 15.6797L17.6589 1.98281C18.1124 1.5293 18.1124 0.794531 17.6589 0.341017C17.2054 -0.112499 16.4706 -0.112499 16.0171 0.341017L2.32373 14.0379L2.32373 3.24141C2.32373 2.60156 1.80342 2.08125 1.16357 2.08125C0.52373 2.08125 0.00341662 2.60156 0.00341668 3.24141L0.00341787 16.8398C-9.73203e-05 17.4797 0.520214 18 1.16006 18Z" fill="#0B0E13" />
                                            </g>
                                            <defs>
                                                <clipPath id="clip0_0_434">
                                                    <rect width="18" height="18" fill="white" transform="translate(18 18) rotate(180)" />
                                                </clipPath>
                                            </defs>
                                        </svg>
                                    </button>
                                    <button className="array-next">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
                                            <g clipPath="url(#clip0_0_427)">
                                                <path d="M16.8399 0H3.23799C2.59814 0 2.07783 0.520312 2.07783 1.16016C2.07783 1.8 2.59814 2.32031 3.23799 2.32031H14.0345L0.341113 16.0172C-0.112402 16.4707 -0.112402 17.2055 0.341113 17.659C0.794629 18.1125 1.52939 18.1125 1.98291 17.659L15.6763 3.96211V14.7586C15.6763 15.3984 16.1966 15.9187 16.8364 15.9187C17.4763 15.9187 17.9966 15.3984 17.9966 14.7586V1.16016C18.0001 0.520312 17.4798 0 16.8399 0Z" fill="#0B0E13" />
                                            </g>
                                            <defs>
                                                <clipPath id="clip0_0_427">
                                                    <rect width="18" height="18" fill="white" />
                                                </clipPath>
                                            </defs>
                                        </svg>
                                    </button>
                                </div>
                                <div className="testimonial-pagination">
                                    <span className="current">01</span> / <span className="total">{String(testimonials.length).padStart(2, "0")}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-xl-6">
                        <div className="testimonial-right-items">
                            <div className="section-title mb-4">
                                <h6 className="subtitle tz-sub-tilte tz-sub-anim text-uppercase tx-subTitle">
                                    our testimonials
                                </h6>
                                <h2 className="tx-title sec_title text-uppercase tz-itm-title ">
                                    Gamers Talk About IT Fixer
                                </h2>
                            </div>
                            <div className="row g-4 mt-3">
                                <div className="col-lg-6 wow fadeInUp" data-wow-delay=".3s">
                                    <div className="testimonial-image-1">
                                        <div className="overlay-style"></div>
                                        <img src="assets/img/home-2/testi-1.jpg" alt="img" />
                                        <div className="testimonial-counter">
                                            <img src="assets/img/home-2/testi-count.png" alt="img" />
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-6 wow fadeInUp" data-wow-delay=".5s">
                                    <div className="testimonial-image-1">
                                        <img src="assets/img/home-2/testi-2.jpg" alt="img" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* FAQ Section Integrated Seamlessly at Bottom */}
                <div className="faq-section-wrapper mt-5 pt-4">
                    <div className="text-center mb-5">
                        <h6 className="subtitle text-uppercase tx-subTitle text-brand fw-bold mb-2" style={{ letterSpacing: "1.5px", color: "#C6FF00" }}>
                            FAQ
                        </h6>
                        <h2 className="tx-title text-uppercase text-white fw-bold display-6">
                            Frequently Asked Questions
                        </h2>
                    </div>

                    <div className="row justify-content-center">
                        <div className="col-xl-10">
                            <div className="faq-accordion-container">
                                {faqs.map((faq, idx) => {
                                    const isOpen = openFaq === idx;
                                    return (
                                        <div key={idx} className={`faq-item-box mb-3 ${isOpen ? "faq-active" : ""}`}>
                                            <h5
                                                className="faq-question-trigger d-flex justify-content-between align-items-center m-0 p-4"
                                                onClick={() => toggleFaq(idx)}
                                                style={{ cursor: "pointer", userSelect: "none" }}
                                            >
                                                <span>{faq.question}</span>
                                                <span className={`faq-icon-indicator ${isOpen ? "rotate-icon" : ""}`}>
                                                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M1 4.5L7 10.5L13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                    </svg>
                                                </span>
                                            </h5>
                                            <div className={`faq-answer-panel ${isOpen ? "panel-expanded" : ""}`}>
                                                <div
                                                    className="p-4 pt-0 text-muted-custom"
                                                    style={{
                                                        fontSize: "0.95rem",
                                                        lineHeight: "1.6",
                                                        display: "block"
                                                    }}
                                                >
                                                    {faq.answer}
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                .faq-item-box {
                    background: #121212;
                    border: 1px solid rgba(255, 255, 255, 0.05);
                    border-radius: 12px;
                    transition: all 0.3s ease;
                }
                .faq-item-box:hover {
                    border-color: rgba(198, 255, 0, 0.2);
                }
                .faq-active {
                    border-color: #C6FF00 !important;
                    background: #141414;
                }
                .faq-question-trigger {
                    color: #ffffff;
                    font-size: 1.05rem;
                    font-weight: 600;
                    transition: color 0.3s ease;
                }
                .faq-item-box:hover .faq-question-trigger {
                    color: #C6FF00;
                }
                .faq-icon-indicator {
                    color: #ffffff;
                    transition: transform 0.3s ease, color 0.3s ease;
                }
                .faq-item-box:hover .faq-icon-indicator {
                    color: #C6FF00;
                }
                .rotate-icon {
                    transform: rotate(180deg);
                    color: #C6FF00 !important;
                }
                .faq-answer-panel {
                    max-height: 0;
                    overflow: hidden;
                    transition: max-height 0.3s cubic-bezier(0, 1, 0, 1);
                }
                .panel-expanded {
                    max-height: 1000px;
                    transition: max-height 0.4s cubic-bezier(1, 0, 1, 0);
                }
                .text-muted-custom {
                    color: #b0b0b0;
                    font-size: 0.95rem;
                    line-height: 1.6;
                }
                @media (max-width: 575px) {
                    .faq-question-trigger {
                        padding: 16px !important;
                        font-size: 0.94rem;
                        gap: 12px;
                    }
                    .faq-answer-panel > div {
                        padding: 0 16px 16px !important;
                        font-size: 0.88rem !important;
                    }
                }
            `}</style>
        </section>
    );
}