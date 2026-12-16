"use client";

import React, { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Sparkles,
  Sliders,
  ShieldCheck,
  Gamepad2,
  Layers,
  Tv,
  Monitor,
  HelpCircle,
  Wrench,
  Cpu,
  CheckCircle2,
  Activity,
  MapPin,
  Zap,
  Headphones,
  Keyboard,
  Award,
  Rocket,
  Check,
} from "lucide-react";

export default function WhyChooseITFixer() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section className="itfixer-seo-section py-5 position-relative overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="ambient-glow glow-top"></div>
      <div className="ambient-glow glow-bottom"></div>

      <div className="container position-relative" style={{ zIndex: 2 }}>
        {/* H1 SEO Hero Card */}
        <div className="seo-master-hero p-4 p-md-5 rounded-4 position-relative text-center">
          <div className="hero-accent-line"></div>

          <div className="d-inline-flex align-items-center gap-2 hero-badge mb-3">
            <span className="badge-pulse-dot"></span>

            <span className="badge-text">BALANCED CONFIGURATION</span>
          </div>

          <h1 className="seo-h1 fw-bold tracking-tight mb-3">
            How a Gaming PC Builder in Chennai Plans a Balanced Configuration
          </h1>

          <p className="seo-p subtitle-lead mx-auto mb-0" style={{ maxWidth: "860px" }}>
            Choosing a gaming PC involves considering the games you play, monitor resolution, software requirements and available budget. As an experienced Gaming PC Builder in Chennai, IT Fixer helps you compare compatible components and prioritise hardware that delivers suitable performance without unnecessary upgrades or additional spending.
          </p>
        </div>

        {/* Expandable In-Depth SEO Section */}
        {isExpanded && (
          <div className="seo-expanded-container mt-4 animate-fade-in">
            {/* Section Chapter: 01 // Configuration Strategy */}
            <div className="chapter-label mb-3">
              {/* <span className="chapter-num">// 01</span> */}
              <span className="chapter-title">CONFIGURATION &amp; SELECTION GUIDANCE</span>
            </div>

            <div className="row g-4 mb-4">
              {/* Card 1: H2 What to Discuss */}
              <div className="col-12 col-lg-6">
                <div className="elite-card h-100">
                  <div className="card-top-bar d-flex align-items-center justify-content-between mb-3">
                    <div className="card-icon-box">
                      <Sliders size={20} />
                    </div>

                  </div>
                  <h2 className="seo-h2">
                    What to Discuss with a Custom Gaming PC Builder in Chennai
                  </h2>
                  <p className="seo-p mb-0">
                    Before choosing your system, discuss your gaming preferences, budget and future upgrade plans. A Gaming PC Build in Chennai should reflect your actual requirements, helping you prioritize essential components and make a cost-effective buying decision.
                  </p>
                </div>
              </div>

              {/* Card 2: H2 How to Choose Gaming PC Store */}
              <div className="col-12 col-lg-6">
                <div className="elite-card h-100">
                  <div className="card-top-bar d-flex align-items-center justify-content-between mb-3">
                    <div className="card-icon-box">
                      <ShieldCheck size={20} />
                    </div>

                  </div>
                  <h2 className="seo-h2">
                    How to Choose the Right Gaming PC Store in Chennai
                  </h2>
                  <p className="seo-p mb-0">
                    When selecting a Gaming PC Store in Chennai, consider product quality, warranty coverage, technical expertise and after-sales support. IT Fixer helps you explore suitable gaming desktops, creator PCs and laptops with practical guidance to make an informed purchase.
                  </p>
                </div>
              </div>
            </div>

            {/* Section Chapter: 02 // Play Styles & Budgets */}
            <div className="chapter-label mb-3">
              {/* <span className="chapter-num">// 02</span> */}
              <span className="chapter-title">PLAY STYLES &amp; BUDGET PLANNING</span>
            </div>

            <div className="row g-4 mb-4">
              {/* Card 3: H2 Play Styles */}
              <div className="col-12 col-lg-6">
                <div className="elite-card h-100">
                  <div className="card-top-bar d-flex align-items-center justify-content-between mb-3">
                    <div className="card-icon-box">
                      <Gamepad2 size={20} />
                    </div>

                  </div>
                  <h2 className="seo-h2">
                    Custom Gaming pc build Chennai for Different Play Styles
                  </h2>
                  <p className="seo-p mb-3">
                    IT Fixer offers gaming PC configurations for different gaming preferences and performance goals, including:
                  </p>
                  <ul className="seo-spec-list mb-0">
                    <li>
                      <span className="spec-check"><Check size={14} /></span>
                      <span>Competitive esports with high-refresh-rate gaming.</span>
                    </li>
                    <li>
                      <span className="spec-check"><Check size={14} /></span>
                      <span>AAA titles with detailed graphics and immersive gameplay.</span>
                    </li>
                    <li>
                      <span className="spec-check"><Check size={14} /></span>
                      <span>1080p, 1440p and 4K gaming based on hardware capabilities.</span>
                    </li>
                    <li>
                      <span className="spec-check"><Check size={14} /></span>
                      <span>VR-compatible setups with supported components.</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Card 4: H2 Budget */}
              <div className="col-12 col-lg-6">
                <div className="elite-card h-100">
                  <div className="card-top-bar d-flex align-items-center justify-content-between mb-3">
                    <div className="card-icon-box">
                      <Layers size={20} />
                    </div>

                  </div>
                  <h2 className="seo-h2">
                    Choosing a Custom Gaming PC Builder in Chennai for Your Budget
                  </h2>
                  <p className="seo-p mb-0">
                    When comparing Gaming PC build Chennai, consider how each component supports your intended setup and overall budget. IT Fixer also helps customers explore gaming desktops, streaming PCs and editing systems based on their performance requirements.
                  </p>
                </div>
              </div>
            </div>

            {/* Section Chapter: 03 // Streaming & Creative Workstations */}
            <div className="chapter-label mb-3">
              {/* <span className="chapter-num">// 03</span> */}
              <span className="chapter-title">STREAMING &amp; CREATIVE WORKSTATIONS</span>
            </div>

            <div className="row g-4 mb-4">
              {/* Card 5: H3 Streaming PCs */}
              <div className="col-12 col-lg-6">
                <div className="elite-card h-100">
                  <div className="card-top-bar d-flex align-items-center justify-content-between mb-3">
                    <div className="card-icon-box">
                      <Tv size={20} />
                    </div>

                  </div>
                  <h3 className="seo-h3">
                    Streaming PCs for YouTubers &amp; Live Creators from a PC Builder Near Me
                  </h3>
                  <p className="seo-p mb-3">
                    A streaming PC needs to handle gameplay, broadcasting software and recording tasks efficiently. The ideal configuration depends on your streaming platform, content format and production requirements.
                  </p>
                  <p className="seo-p mb-0">
                    IT Fixer assists YouTubers, Twitch streamers, podcasters and online educators in selecting suitable hardware. If you&apos;re searching for a PC Builder Near Me, our team can help you compare configurations based on your workflow and budget.
                  </p>
                </div>
              </div>

              {/* Card 6: H3 Editing PCs */}
              <div className="col-12 col-lg-6">
                <div className="elite-card h-100">
                  <div className="card-top-bar d-flex align-items-center justify-content-between mb-3">
                    <div className="card-icon-box">
                      <Monitor size={20} />
                    </div>

                  </div>
                  <h3 className="seo-h3">
                    Editing PCs &amp; Creative Workstations from a Gaming PC Builder in Chennai
                  </h3>
                  <p className="seo-p mb-3">
                    IT Fixer builds editing PCs and creative workstations for video editors, graphic designers and 3D artists. Whether you use Adobe Premiere Pro, After Effects, Photoshop, DaVinci Resolve or Blender, we help you choose a system suited to your creative workflow.
                  </p>
                  <p className="seo-p mb-0">
                    For customers exploring a Custom PC Build in Chennai, IT Fixer provides hardware guidance and workstation upgrade assistance for wedding film production, product photography, corporate videos and animation projects.
                  </p>
                </div>
              </div>
            </div>

            {/* Section Chapter: 04 // Buyer Checklist & Store Services */}
            <div className="chapter-label mb-3">
              {/* <span className="chapter-num">// 04</span> */}
              <span className="chapter-title">BUYER CHECKLIST &amp; SERVICES</span>
            </div>

            <div className="row g-4 mb-4">
              {/* Card 7: H3 Questions to Ask */}
              <div className="col-12 col-lg-6">
                <div className="elite-card h-100">
                  <div className="card-top-bar d-flex align-items-center justify-content-between mb-3">
                    <div className="card-icon-box">
                      <HelpCircle size={20} />
                    </div>

                  </div>
                  <h3 className="seo-h3">
                    Questions to Ask at a Prebuilt PC in Chennai
                  </h3>
                  <p className="seo-p mb-3">
                    Before purchasing a prebuilt system, compare component specifications, warranty coverage, technical support and future upgrade options at a Gaming prebuilt PC in Chennai.
                  </p>
                  <p className="seo-p mb-0">
                    At IT Fixer, a Gaming PC Shop Chennai customers can approach for configuration guidance, we help first-time buyers and experienced gamers understand the available options before making a purchase.
                  </p>
                </div>
              </div>

              {/* Card 8: H3 Services Offered */}
              <div className="col-12 col-lg-6">
                <div className="elite-card h-100">
                  <div className="card-top-bar d-flex align-items-center justify-content-between mb-3">
                    <div className="card-icon-box">
                      <Wrench size={20} />
                    </div>

                  </div>
                  <h3 className="seo-h3">
                    Services Offered by a Gaming PC Store &amp; PC Build Chennai
                  </h3>
                  <p className="seo-p mb-0">
                    A Gaming PC Store Chennai customers can rely on should provide solutions for gaming, content creation, everyday computing and hardware upgrades. At IT Fixer, a trusted Gaming PC Shop in Chennai, our team helps you compare available systems and services based on your intended use.
                  </p>
                </div>
              </div>
            </div>

            {/* Section Chapter: 05 // Upgrades & Hardware Compatibility */}
            <div className="chapter-label mb-3">
              {/* <span className="chapter-num">// 05</span> */}
              <span className="chapter-title">UPGRADES &amp; HARDWARE COMPATIBILITY</span>
            </div>

            <div className="row g-4 mb-4">
              {/* Card 9: H3 Upgrades & Technical Support */}
              <div className="col-12 col-lg-6">
                <div className="elite-card h-100">
                  <div className="card-top-bar d-flex align-items-center justify-content-between mb-3">
                    <div className="card-icon-box">
                      <Cpu size={20} />
                    </div>

                  </div>
                  <h3 className="seo-h3">
                    Gaming PC Shop in Chennai for Upgrades &amp; Technical Support
                  </h3>
                  <p className="seo-p mb-0">
                    If your computer struggles with demanding applications, a suitable hardware upgrade may improve its performance and extend its usability. As a custom pc build Chennai, IT Fixer provides SSD and RAM upgrades, graphics card replacements, cooling improvements and hardware troubleshooting.
                  </p>
                </div>
              </div>

              {/* Card 10: H3 Compatible Components */}
              <div className="col-12 col-lg-6">
                <div className="elite-card h-100">
                  <div className="card-top-bar d-flex align-items-center justify-content-between mb-3">
                    <div className="card-icon-box">
                      <CheckCircle2 size={20} />
                    </div>

                  </div>
                  <h3 className="seo-h3">
                    Choosing a Gaming PC in Chennai for Compatible Components
                  </h3>
                  <p className="seo-p mb-0">
                    Before purchasing replacement parts, check their dimensions, connections, power requirements and compatibility with your existing setup. At IT Fixer, customers exploring a Custom pc Build in Chennai can get guidance on selecting compatible components and avoiding installation issues.
                  </p>
                </div>
              </div>
            </div>

            {/* Section Chapter: 06 // Diagnostics & Local Advice */}
            <div className="chapter-label mb-3">
              {/* <span className="chapter-num">// 06</span> */}
              <span className="chapter-title">SYSTEM DIAGNOSTICS &amp; LOCAL GUIDANCE</span>
            </div>

            <div className="row g-4 mb-4">
              {/* Card 11: H4 When to Visit Computer Shop */}
              <div className="col-12 col-lg-6">
                <div className="elite-card h-100">
                  <div className="card-top-bar d-flex align-items-center justify-content-between mb-3">
                    <div className="card-icon-box">
                      <Activity size={20} />
                    </div>

                  </div>
                  <h4 className="seo-h4">
                    When to Visit a Prebuilt pc store in Chennai
                  </h4>
                  <p className="seo-p mb-3">
                    If your PC overheats, restarts unexpectedly or takes too long to run applications, a professional hardware check can help identify the cause before you spend money on replacements.
                  </p>
                  <p className="seo-p mb-0">
                    At IT Fixer, customers searching for a Gaming PC shop Chennai can get guidance on troubleshooting, hardware conditions and suitable upgrade options based on their system&apos;s needs.
                  </p>
                </div>
              </div>

              {/* Card 12: H4 Find PC Builder Near Me */}
              <div className="col-12 col-lg-6">
                <div className="elite-card h-100">
                  <div className="card-top-bar d-flex align-items-center justify-content-between mb-3">
                    <div className="card-icon-box">
                      <MapPin size={20} />
                    </div>

                  </div>
                  <h4 className="seo-h4">
                    Explore PC Build Online Chennai with Local Expert Guidance
                  </h4>
                  <p className="seo-p mb-0">
                    Looking for a PC Build Online Chennai service? IT Fixer helps you explore custom desktop options, review component choices and plan a build that suits your requirements. If you prefer face-to-face assistance, our team also welcomes customers from Ashok Nagar, Jafferkhanpet and across Chennai for personalised pc build online chennai with guidance.
                  </p>
                </div>
              </div>
            </div>

            {/* Section Chapter: 07 // Hardware Upgrade Showcase */}
            <div className="chapter-label mb-3">
              {/* <span className="chapter-num">// 07</span> */}
              <span className="chapter-title">HARDWARE UPGRADE ADVISORY</span>
            </div>

            {/* Card 13: H4 When PC Build Near Me Can Help with Upgrades */}
            <div className="elite-showcase-box p-4 p-md-5 rounded-4 mb-4 position-relative">


              <h4 className="seo-h4 text-brand fs-4 mb-3">
                When a PC Build Near Me Can Help with Upgrades
              </h4>

              <p className="seo-p mb-0">
                Searching for a pc build Near Me can help you explore upgrades for gaming, video editing or additional storage. The IT Fixer team evaluates your existing hardware before suggesting compatible components or a new configuration within your budget.
              </p>
            </div>

            {/* Section Chapter: 08 // Peripherals & Accessories */}
            <div className="chapter-label mb-3">
              {/* <span className="chapter-num">// 08</span> */}
              <span className="chapter-title">COMPLETE PERIPHERALS &amp; ACCESSORIES</span>
            </div>

            <div className="row g-4 mb-4">
              {/* Card 14: H4 Complete Your Setup */}
              <div className="col-12 col-lg-6">
                <div className="elite-card h-100">
                  <div className="card-top-bar d-flex align-items-center justify-content-between mb-3">
                    <div className="card-icon-box">
                      <Headphones size={20} />
                    </div>

                  </div>
                  <h4 className="seo-h4">
                    Complete Your Setup with Accessories from a Custom pc Build in Chennai
                  </h4>
                  <p className="seo-p mb-3">
                    A well-equipped computer setup may require monitors, keyboards, mice, headsets or microphones to suit your daily activities. Choosing the right accessories can improve comfort and convenience for gaming, streaming, studying and office work.
                  </p>
                  <p className="seo-p mb-0">
                    Customers visiting IT Fixer for a Custom pc in Chennai can explore compatible accessories suited to their existing systems and everyday requirements.
                  </p>
                </div>
              </div>

              {/* Card 15: H4 Choosing Peripherals */}
              <div className="col-12 col-lg-6">
                <div className="elite-card h-100">
                  <div className="card-top-bar d-flex align-items-center justify-content-between mb-3">
                    <div className="card-icon-box">
                      <Keyboard size={20} />
                    </div>

                  </div>
                  <h4 className="seo-h4">
                    Choosing Peripherals at a Custom PC Build Chennai
                  </h4>
                  <p className="seo-p mb-3">
                    When visiting for a Custom pc in Chennai, you can explore peripherals and connectivity products for your setup, including:
                  </p>
                  <ul className="seo-spec-list mb-3">
                    <li>
                      <span className="spec-check"><Check size={14} /></span>
                      <span>Gaming keyboards and mice</span>
                    </li>
                    <li>
                      <span className="spec-check"><Check size={14} /></span>
                      <span>Monitors with suitable resolution and refresh rates</span>
                    </li>
                    <li>
                      <span className="spec-check"><Check size={14} /></span>
                      <span>Headsets and microphones</span>
                    </li>
                    <li>
                      <span className="spec-check"><Check size={14} /></span>
                      <span>Webcams and streaming equipment</span>
                    </li>
                    <li>
                      <span className="spec-check"><Check size={14} /></span>
                      <span>Cables, adapters and connectivity accessories</span>
                    </li>
                  </ul>
                  <p className="seo-p mb-0">
                    Whether you&apos;re creating a gaming station or streaming workspace, a custom pc build in Chennai helps you consider device compatibility. When comparing a custom pc Chennai, evaluate connectivity, intended usage and compatibility before purchasing.
                  </p>
                </div>
              </div>
            </div>

            {/* Section Chapter: 09 // Why Us & Call to Action */}
            <div className="chapter-label mb-3">
              {/* <span className="chapter-num">// 09</span> */}
              <span className="chapter-title">WHY IT FIXER &amp; NEXT STEPS</span>
            </div>

            <div className="row g-4 mb-2">
              {/* Card 16: H4 Why Choose */}
              <div className="col-12 col-lg-6">
                <div className="elite-card h-100">
                  <div className="card-top-bar d-flex align-items-center justify-content-between mb-3">
                    <div className="card-icon-box">
                      <Award size={20} />
                    </div>

                  </div>
                  <h4 className="seo-h4">
                    Why Choose a Gaming PC Builder in Chennai?
                  </h4>
                  <p className="seo-p mb-3">
                    IT Fixer, powered by Sigmah Enterprises, provides PC solutions for gaming, professional workloads and creative projects. Our team focuses on component compatibility, practical configurations and technical guidance.
                  </p>
                  <p className="seo-p mb-0">
                    When choosing a Gaming PC Store in Chennai, consider its component knowledge and after-sales assistance. IT Fixer helps customers understand available configurations and make informed purchasing decisions.
                  </p>
                </div>
              </div>

              {/* Card 17: H4 Plan Your Next PC Build (Glowing Action Card) */}
              <div className="col-12 col-lg-6">
                <div className="elite-card action-vip-card h-100">
                  <div className="card-top-bar d-flex align-items-center justify-content-between mb-3">
                    <div className="card-icon-box action-icon">
                      <Rocket size={20} />
                    </div>

                  </div>
                  <h4 className="seo-h4 text-brand">
                    Plan Your Next Custom PC Build Chennai with IT Fixer
                  </h4>
                  <p className="seo-p mb-3">
                    Whether you need a gaming PC, streaming setup, editing workstation or hardware upgrade, IT Fixer helps turn your requirements into a practical PC solution with options suited to your budget.
                  </p>
                  <div className="action-highlight-box p-3 rounded-3 border-brand">
                    <p className="seo-p mb-0 text-white fw-semibold">
                      If you&apos;re searching for Gaming Pc in Chennai, connect with IT Fixer to discuss your PC requirements, explore suitable components and get guidance on building a system that matches your intended usage and budget.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Section Chapter: 10 // Performance & Online PC Builds */}
            <div className="chapter-label mb-3">
              <span className="chapter-title">HIGH-PERFORMANCE GAMING RIGS</span>
            </div>

            <div className="row g-4 mb-2">
              {/* Card 18: Aggressive Gaming Performance */}
              <div className="col-12 col-lg-6">
                <div className="elite-card h-100">
                  <div className="card-top-bar d-flex align-items-center justify-content-between mb-3">
                    <div className="card-icon-box">
                      <Zap size={20} />
                    </div>
                  </div>
                  <h4 className="seo-h4">
                    Aggressive Gaming Performance with Custom PC Build Chennai
                  </h4>
                  <p className="seo-p mb-0">
                    Explore high-performance gaming laptops and custom PC build Chennai solutions designed for high FPS gaming, smooth streaming and demanding gameplay. Ideal for competitive gamers, content creators and esports enthusiasts.
                  </p>
                </div>
              </div>

              {/* Card 19: The Ultimate Gaming Rig */}
              <div className="col-12 col-lg-6">
                <div className="elite-card h-100">
                  <div className="card-top-bar d-flex align-items-center justify-content-between mb-3">
                    <div className="card-icon-box">
                      <Sparkles size={20} />
                    </div>
                  </div>
                  <h4 className="seo-h4">
                    The Ultimate Gaming Rig with PC Build Online Chennai
                  </h4>
                  <p className="seo-p mb-0">
                    Explore powerful gaming PCs and laptops built for AAA titles and competitive esports. With PC Build Online Chennai services, IT Fixer helps you find a gaming setup suited to your performance needs and gaming preferences.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Dynamic See More / See Less Button */}
        <div className="text-center mt-4 pt-2">
          <button
            className="master-see-more-btn d-inline-flex align-items-center gap-2"
            onClick={() => setIsExpanded(!isExpanded)}
            aria-expanded={isExpanded}
          >
            <span className="btn-text">{isExpanded ? "See Less" : "See More"}</span>
            <span className="btn-icon-wrapper">
              {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </span>
          </button>
        </div>
      </div>

      <style jsx>{`
        .itfixer-seo-section {
          background-color: #07090c;
          color: #f0f3f6;
          font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          background-image: 
            radial-gradient(rgba(198, 255, 0, 0.05) 1px, transparent 1px),
            linear-gradient(180deg, #07090c 0%, #0a0d12 50%, #07090c 100%);
          background-size: 28px 28px, 100% 100%;
        }

        .text-brand { color: #C6FF00; }

        /* Ambient Glow Effects */
        .ambient-glow {
          position: absolute;
          width: 500px;
          height: 500px;
          border-radius: 50%;
          pointer-events: none;
          filter: blur(120px);
          z-index: 1;
        }
        .glow-top {
          top: -100px;
          left: 50%;
          transform: translateX(-50%);
          background: rgba(198, 255, 0, 0.06);
        }
        .glow-bottom {
          bottom: -150px;
          right: 10%;
          background: rgba(198, 255, 0, 0.04);
        }

        /* Master Hero Card */
        .seo-master-hero {
          background: linear-gradient(145deg, rgba(19, 23, 30, 0.95) 0%, rgba(11, 14, 18, 0.98) 100%);
          border: 1px solid rgba(198, 255, 0, 0.22);
          box-shadow: 
            0 25px 60px rgba(0, 0, 0, 0.6), 
            0 0 40px rgba(198, 255, 0, 0.04),
            inset 0 1px 0 rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(12px);
          overflow: hidden;
        }
        .hero-accent-line {
          position: absolute;
          top: 0;
          left: 15%;
          right: 15%;
          height: 2px;
          background: linear-gradient(90deg, transparent, #C6FF00, transparent);
        }

        /* Hero Badge */
        .hero-badge {
          background: rgba(198, 255, 0, 0.08);
          border: 1px solid rgba(198, 255, 0, 0.25);
          padding: 6px 16px;
          border-radius: 30px;
          box-shadow: 0 0 15px rgba(198, 255, 0, 0.1);
        }
        .badge-pulse-dot {
          width: 8px;
          height: 8px;
          background: #C6FF00;
          border-radius: 50%;
          display: inline-block;
          box-shadow: 0 0 8px #C6FF00;
          animation: badgePulse 2s infinite ease-in-out;
        }
        @keyframes badgePulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.4); opacity: 0.6; }
        }
        .badge-text {
          color: #C6FF00;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 1.5px;
        }

        .seo-h1 {
          font-size: 2.1rem;
          color: #ffffff;
          line-height: 1.3;
          letter-spacing: -0.6px;
          text-shadow: 0 2px 10px rgba(0, 0, 0, 0.5);
        }
        @media (max-width: 768px) {
          .seo-h1 { font-size: 1.6rem; }
        }

        .subtitle-lead {
          font-size: 1.08rem;
          color: #c4ccd6;
          line-height: 1.75;
        }

        .lead-divider {
          width: 60px;
          height: 2px;
          background: linear-gradient(90deg, transparent, rgba(198, 255, 0, 0.5), transparent);
        }

        /* Chapter Labels */
        .chapter-label {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 8px 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          margin-top: 1.75rem;
        }
        .chapter-num {
          color: #C6FF00;
          font-family: monospace;
          font-weight: 700;
          font-size: 0.85rem;
          letter-spacing: 1px;
        }
        .chapter-title {
          color: #8b95a5;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 1.5px;
          text-transform: uppercase;
        }

        /* Elite Cards */
        .elite-card {
          background: linear-gradient(150deg, #12161e 0%, #0c0f14 100%);
          border: 1px solid rgba(255, 255, 255, 0.07);
          border-radius: 18px;
          padding: 24px;
          transition: all 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
          position: relative;
        }
        .elite-card:hover {
          border-color: rgba(198, 255, 0, 0.35);
          transform: translateY(-5px);
          box-shadow: 0 16px 36px rgba(0, 0, 0, 0.5), 0 0 20px rgba(198, 255, 0, 0.08);
        }

        .card-top-bar {
          width: 100%;
        }
        .card-icon-box {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          background: rgba(198, 255, 0, 0.06);
          border: 1px solid rgba(198, 255, 0, 0.18);
          color: #C6FF00;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }
        .elite-card:hover .card-icon-box {
          background: rgba(198, 255, 0, 0.12);
          transform: scale(1.05);
          box-shadow: 0 0 15px rgba(198, 255, 0, 0.2);
        }

        .card-tag {
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 1.2px;
          color: #8994a3;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.05);
          padding: 4px 10px;
          border-radius: 12px;
        }
        .tag-brand {
          color: #C6FF00 !important;
          background: rgba(198, 255, 0, 0.08) !important;
          border-color: rgba(198, 255, 0, 0.2) !important;
        }

        .seo-h2 {
          font-size: 1.35rem;
          color: #ffffff;
          line-height: 1.4;
          font-weight: 700;
          margin-bottom: 0.85rem;
          transition: color 0.3s ease;
        }
        .elite-card:hover .seo-h2 {
          color: #C6FF00;
        }

        .seo-h3 {
          font-size: 1.22rem;
          color: #ffffff;
          line-height: 1.45;
          font-weight: 600;
          margin-bottom: 0.8rem;
          transition: color 0.3s ease;
        }
        .elite-card:hover .seo-h3 {
          color: #C6FF00;
        }

        .seo-h4 {
          font-size: 1.14rem;
          color: #ffffff;
          line-height: 1.45;
          font-weight: 600;
          margin-bottom: 0.75rem;
        }

        .seo-p {
          color: #b0bac7;
          font-size: 0.98rem;
          line-height: 1.75;
          margin-bottom: 0;
        }

        /* Spec List with Checkmarks */
        .seo-spec-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .seo-spec-list li {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #b0bac7;
          font-size: 0.94rem;
          line-height: 1.5;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.05);
          padding: 8px 12px;
          border-radius: 8px;
          transition: all 0.25s ease;
        }
        .seo-spec-list li:hover {
          background: rgba(198, 255, 0, 0.03);
          border-color: rgba(198, 255, 0, 0.15);
          color: #ffffff;
        }
        .spec-check {
          color: #C6FF00;
          background: rgba(198, 255, 0, 0.1);
          width: 20px;
          height: 20px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        /* Showcase Box (Full-Width Upgrade Highlight) */
        .elite-showcase-box {
          background: linear-gradient(145deg, #131720 0%, #0d1016 100%);
          border: 1px solid rgba(198, 255, 0, 0.2);
          box-shadow: 0 12px 36px rgba(0, 0, 0, 0.45);
        }
        .highlight-icon {
          background: rgba(198, 255, 0, 0.12) !important;
          border-color: rgba(198, 255, 0, 0.3) !important;
        }
        .pro-tip-box {
          background: rgba(0, 0, 0, 0.35);
          border-left: 3px solid #C6FF00;
          border-top: 1px solid rgba(255, 255, 255, 0.03);
          border-right: 1px solid rgba(255, 255, 255, 0.03);
          border-bottom: 1px solid rgba(255, 255, 255, 0.03);
        }
        .tip-bullet {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #C6FF00;
          flex-shrink: 0;
          box-shadow: 0 0 8px #C6FF00;
        }

        /* VIP Action Card */
        .action-vip-card {
          background: linear-gradient(145deg, rgba(198, 255, 0, 0.06) 0%, #0f131a 100%) !important;
          border: 1px solid rgba(198, 255, 0, 0.35) !important;
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.5), 0 0 25px rgba(198, 255, 0, 0.06) !important;
        }
        .action-icon {
          background: #C6FF00 !important;
          color: #000000 !important;
          box-shadow: 0 0 15px rgba(198, 255, 0, 0.4);
        }
        .action-highlight-box {
          background: rgba(198, 255, 0, 0.04);
          border: 1px solid rgba(198, 255, 0, 0.2);
        }

        /* Master See More Button */
        .master-see-more-btn {
          background: linear-gradient(135deg, #d2ff1e 0%, #a6d719 100%);
          color: #080a0e;
          border: none;
          padding: 13px 36px;
          font-size: 1.02rem;
          font-weight: 750;
          border-radius: 40px;
          cursor: pointer;
          transition: all 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
          box-shadow: 0 6px 25px rgba(198, 255, 0, 0.28);
          letter-spacing: 0.3px;
        }
        .master-see-more-btn:hover {
          transform: translateY(-3px) scale(1.02);
          box-shadow: 0 10px 32px rgba(198, 255, 0, 0.45);
          background: linear-gradient(135deg, #dcff33 0%, #b2e600 100%);
        }
        .master-see-more-btn:active {
          transform: translateY(0);
        }
        .btn-icon-wrapper {
          display: flex;
          align-items: center;
          transition: transform 0.3s ease;
        }
        .master-see-more-btn:hover .btn-icon-wrapper {
          transform: translateY(2px);
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(16px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fadeIn 0.45s ease-out forwards;
        }

        @media (max-width: 575px) {
          .seo-master-hero {
            padding: 22px 16px !important;
          }
          .seo-h1 {
            font-size: 1.4rem;
            line-height: 1.32;
          }
          .subtitle-lead {
            font-size: 0.94rem;
            line-height: 1.65;
          }
          .elite-card {
            padding: 18px 16px;
            border-radius: 14px;
          }
          .elite-showcase-box {
            padding: 20px 16px !important;
          }
          .seo-h2 {
            font-size: 1.15rem;
          }
          .seo-h3 {
            font-size: 1.08rem;
          }
          .seo-h4 {
            font-size: 1.04rem;
          }
          .seo-p {
            font-size: 0.92rem;
            line-height: 1.65;
          }
          .master-see-more-btn {
            width: 100%;
            max-width: 280px;
            justify-content: center;
            padding: 12px 24px;
            font-size: 0.95rem;
          }
        }
      `}</style>
    </section>
  );
}