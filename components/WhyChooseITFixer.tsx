"use client";

import React, { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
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
  Headphones,
  Keyboard,
  Award,
  Rocket,
  Check,
  Gauge,
  Thermometer,
  HardDrive,
} from "lucide-react";

export default function WhyChooseITFixer() {
  const [isExpanded, setIsExpanded] = useState(false);

  const jumpToChapter = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="itfixer-seo-section py-5 position-relative overflow-hidden">
      {/* Background Ambient Glows & Cyber Grid */}
      <div className="ambient-glow glow-top"></div>
      <div className="ambient-glow glow-bottom"></div>
      <div className="cyber-scanline"></div>

      <div className="container position-relative" style={{ zIndex: 2 }}>
        {/* H1 SEO Hero Blueprint Card */}
        <div className="seo-master-hero p-4 p-md-5 rounded-4 position-relative">
          <div className="hero-accent-line"></div>
          <span className="hud-corner hud-tl" aria-hidden="true"></span>
          <span className="hud-corner hud-tr" aria-hidden="true"></span>
          <span className="hud-corner hud-bl" aria-hidden="true"></span>
          <span className="hud-corner hud-br" aria-hidden="true"></span>

          <div className="row g-4 align-items-center">
            <div className="col-12 col-lg-8 text-center text-lg-start">
              <div className="d-inline-flex align-items-center gap-2 hero-badge mb-3">
                <span className="badge-pulse-dot"></span>
                <span className="badge-text">BALANCED CONFIGURATION</span>
              </div>

              <h1 className="seo-h1 fw-bold tracking-tight mb-3">
                How Do Gaming PC Builders in Chennai Choose the Right Components?
              </h1>

              <p className="seo-p subtitle-lead mb-3">
                Building a gaming PC starts with understanding your preferred games, target resolution, frame-rate expectations and overall usage requirements. As a Gaming PC Builder in Chennai, IT Fixer helps customers identify suitable hardware combinations by considering processor performance, graphics card capabilities, memory requirements and storage options.
              </p>

              <div className="hero-callout-strip">
                <p className="seo-p subtitle-lead mb-0">
                  Our configuration approach focuses on balancing CPU and GPU performance, motherboard compatibility, cooling capacity and power supply requirements.
                </p>
              </div>
            </div>

            {/* Visual Hardware Architecture Telemetry Panel */}
            <div className="col-12 col-lg-4">
              <div className="hero-telemetry-panel rounded-4 p-3 p-md-4">
                <div className="telemetry-header d-flex align-items-center justify-content-between mb-3">
                  <span className="telemetry-code">SYS // ARCHITECTURE</span>
                  <span className="telemetry-live">
                    <span className="live-dot"></span>
                  </span>
                </div>

                <div className="telemetry-stack">
                  <div className="telemetry-row">
                    <div className="telemetry-icon">
                      <Cpu size={16} />
                    </div>
                    <div className="telemetry-bars">
                      <div className="telemetry-track">
                        <div className="telemetry-fill" style={{ width: "92%" }}></div>
                      </div>
                    </div>
                    <span className="telemetry-val">CPU</span>
                  </div>

                  <div className="telemetry-row">
                    <div className="telemetry-icon">
                      <Gauge size={16} />
                    </div>
                    <div className="telemetry-bars">
                      <div className="telemetry-track">
                        <div className="telemetry-fill" style={{ width: "96%" }}></div>
                      </div>
                    </div>
                    <span className="telemetry-val">GPU</span>
                  </div>

                  <div className="telemetry-row">
                    <div className="telemetry-icon">
                      <HardDrive size={16} />
                    </div>
                    <div className="telemetry-bars">
                      <div className="telemetry-track">
                        <div className="telemetry-fill" style={{ width: "88%" }}></div>
                      </div>
                    </div>
                    <span className="telemetry-val">NVMe</span>
                  </div>

                  <div className="telemetry-row">
                    <div className="telemetry-icon">
                      <Thermometer size={16} />
                    </div>
                    <div className="telemetry-bars">
                      <div className="telemetry-track">
                        <div className="telemetry-fill" style={{ width: "90%" }}></div>
                      </div>
                    </div>
                    <span className="telemetry-val">COOL</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Expandable In-Depth SEO Section */}
        {isExpanded && (
          <div className="seo-expanded-container mt-4 animate-fade-in">
            {/* Quick Chapter Jump Bar */}
            <div className="chapter-nav-strip d-flex flex-wrap align-items-center justify-content-center gap-2 mb-4">
              {[
                { id: "chapter-01", label: "01. Strategy" },
                { id: "chapter-02", label: "02. Play Styles & Budget" },
                { id: "chapter-03", label: "03. Streaming & Editing" },
                { id: "chapter-04", label: "04. Prebuilt & Services" },
                { id: "chapter-05", label: "05. Upgrades" },
                { id: "chapter-06", label: "06. Diagnostics & Visit" },
                { id: "chapter-08", label: "07. Peripherals" },
                { id: "chapter-09", label: "08. Why IT Fixer" },
              ].map((nav) => (
                <button
                  key={nav.id}
                  type="button"
                  onClick={() => jumpToChapter(nav.id)}
                  className="chapter-pill-btn"
                >
                  {nav.label}
                </button>
              ))}
            </div>

            {/* Section Chapter: 01 // Configuration Strategy */}
            <div id="chapter-01" className="chapter-label mb-3">
              <span className="chapter-num">// 01</span>
              <span className="chapter-title">CONFIGURATION &amp; SELECTION GUIDANCE</span>
              <span className="chapter-line"></span>
            </div>

            <div className="row g-4 mb-4">
              {/* Card 1: H2 What to Discuss */}
              <div className="col-12 col-lg-6">
                <div className="elite-card card-accent-top h-100">
                  <div className="card-top-bar d-flex align-items-center justify-content-between mb-3">
                    <div className="card-icon-box">
                      <Sliders size={20} />
                    </div>
                    <span className="card-index-chip">01</span>
                  </div>
                  <h2 className="seo-h2">
                    What Should You Ask a Custom Gaming PC Builder in Chennai?
                  </h2>
                  <p className="seo-p mb-0">
                    Before planning your system, discuss the games you play, software you use, preferred resolution, performance expectations and budget. A Gaming PC Build in Chennai should be based on these requirements, with suitable processor, graphics card, memory and storage options.
                  </p>
                </div>
              </div>

              {/* Card 2: H2 How to Choose Gaming PC Store */}
              <div className="col-12 col-lg-6">
                <div className="elite-card card-accent-top h-100">
                  <div className="card-top-bar d-flex align-items-center justify-content-between mb-3">
                    <div className="card-icon-box">
                      <ShieldCheck size={20} />
                    </div>
                    <span className="card-index-chip">02</span>
                  </div>
                  <h2 className="seo-h2">
                    How to Choose the Right Gaming PC Store in Chennai
                  </h2>
                  <p className="seo-p mb-0">
                    Choosing a reliable Gaming PC Store in Chennai involves more than comparing prices. Buyers should look for genuine products, transparent warranty coverage, suitable PC configurations and dependable after-sales support. IT Fixer helps customers explore gaming desktops, creator PCs and laptops with guidance on component selection, system performance, build quality and service support.
                  </p>
                </div>
              </div>
            </div>

            {/* Section Chapter: 02 // Play Styles & Budgets */}
            <div id="chapter-02" className="chapter-label mb-3">
              <span className="chapter-num">// 02</span>
              <span className="chapter-title">PLAY STYLES &amp; BUDGET PLANNING</span>
              <span className="chapter-line"></span>
            </div>

            <div className="row g-4 mb-4">
              {/* Card 3: H2 Play Styles (Bento Wide with 2x2 Matrix) */}
              <div className="col-12 col-lg-7">
                <div className="elite-card h-100">
                  <div className="card-top-bar d-flex align-items-center justify-content-between mb-3">
                    <div className="card-icon-box">
                      <Gamepad2 size={20} />
                    </div>
                    <span className="card-index-chip">03</span>
                  </div>
                  <h2 className="seo-h2">
                    Which Custom Gaming PC Builds Match Your Play Style?
                  </h2>
                  <p className="seo-p mb-3">
                    IT Fixer builds gaming systems for different levels of play, from casual sessions to demanding titles and immersive experiences:
                  </p>
                  <ul className="seo-spec-grid mb-3">
                    <li>
                      <span className="spec-check"><Check size={14} /></span>
                      <span>Competitive esports: Configurations for high-refresh-rate gameplay.</span>
                    </li>
                    <li>
                      <span className="spec-check"><Check size={14} /></span>
                      <span>AAA gaming: Systems suited to graphics-intensive titles.</span>
                    </li>
                    <li>
                      <span className="spec-check"><Check size={14} /></span>
                      <span>Multiple resolutions: Hardware options for 1080p, 1440p and 4K gaming.</span>
                    </li>
                    <li>
                      <span className="spec-check"><Check size={14} /></span>
                      <span>Virtual reality: VR-ready builds with compatible components.</span>
                    </li>
                  </ul>
                  <p className="seo-p mb-0">
                    Each build is planned around your gaming preferences and budget, helping you choose suitable performance without unnecessary hardware expenses.
                  </p>
                </div>
              </div>

              {/* Card 4: H2 Budget */}
              <div className="col-12 col-lg-5">
                <div className="elite-card elite-card-glow h-100 d-flex flex-column justify-content-between">
                  <div>
                    <div className="card-top-bar d-flex align-items-center justify-content-between mb-3">
                      <div className="card-icon-box">
                        <Layers size={20} />
                      </div>
                      <span className="card-index-chip">04</span>
                    </div>
                    <h2 className="seo-h2">
                      How Can a Gaming PC Builder in Chennai Plan Your Budget?
                    </h2>
                    <p className="seo-p mb-0">
                      An experienced Gaming PC Builder in Chennai can help you select suitable components based on your gaming requirements, performance expectations and available budget. IT Fixer offers gaming desktops, streaming PCs and editing systems across different price ranges, helping customers compare configurations and choose a system that matches their intended workload without unnecessary hardware expenses.
                    </p>
                  </div>
                  <div className="card-bottom-pulse mt-4" aria-hidden="true"></div>
                </div>
              </div>
            </div>

            {/* Section Chapter: 03 // Streaming & Creative Workstations */}
            <div id="chapter-03" className="chapter-label mb-3">
              <span className="chapter-num">// 03</span>
              <span className="chapter-title">STREAMING &amp; CREATIVE WORKSTATIONS</span>
              <span className="chapter-line"></span>
            </div>

            <div className="row g-4 mb-4">
              {/* Card 5: H3 Streaming PCs */}
              <div className="col-12 col-lg-6">
                <div className="elite-card creator-card h-100">
                  <div className="card-top-bar d-flex align-items-center justify-content-between mb-3">
                    <div className="card-icon-box">
                      <Tv size={20} />
                    </div>
                    <span className="card-index-chip">05</span>
                  </div>
                  <h3 className="seo-h3">
                    Streaming PCs for YouTubers, Live Creators choosing PC Builder Near Me
                  </h3>
                  <p className="seo-p mb-3">
                    Creating live content requires a PC that can handle multiple tasks, including screen recording, voice capture, video production and live broadcasting. IT Fixer helps YouTubers, Twitch streamers, podcasters and online educators explore PC configurations based on their streaming requirements, software usage and content production needs.
                  </p>
                  <p className="seo-p mb-0">
                    If you&apos;re looking for a PC Builder Near Me, visit IT Fixer to discuss your streaming requirements, compare and explore setup for recording, broadcasting and managing live sessions.
                  </p>
                </div>
              </div>

              {/* Card 6: H3 Editing PCs */}
              <div className="col-12 col-lg-6">
                <div className="elite-card creator-card h-100">
                  <div className="card-top-bar d-flex align-items-center justify-content-between mb-3">
                    <div className="card-icon-box">
                      <Monitor size={20} />
                    </div>
                    <span className="card-index-chip">06</span>
                  </div>
                  <h3 className="seo-h3">
                    Editing PCs &amp; Creative Workstations by a Gaming PC Builder in Chennai
                  </h3>
                  <p className="seo-p mb-3">
                    IT Fixer provides creative workstation configurations for professionals using Adobe Premiere Pro, After Effects, Photoshop, DaVinci Resolve and Blender. Depending on the software requirements and project complexity, these systems can be configured for video production, graphic design, animation and other resource-intensive creative workloads.
                  </p>
                  <p className="seo-p mb-0">
                    As a pc store Chennai offering professional PC solutions, IT Fixer helps content creators and businesses explore suitable hardware configurations for wedding film production, product videos, social media reels and corporate editing.
                  </p>
                </div>
              </div>
            </div>

            {/* Section Chapter: 04 // Buyer Checklist & Store Services */}
            <div id="chapter-04" className="chapter-label mb-3">
              <span className="chapter-num">// 04</span>
              <span className="chapter-title">BUYER CHECKLIST &amp; SERVICES</span>
              <span className="chapter-line"></span>
            </div>

            <div className="row g-4 mb-4">
              {/* Card 7: H3 Questions to Ask (Bento Wide Checklist) */}
              <div className="col-12 col-lg-7">
                <div className="elite-card h-100">
                  <div className="card-top-bar d-flex align-items-center justify-content-between mb-3">
                    <div className="card-icon-box">
                      <HelpCircle size={20} />
                    </div>
                    <span className="card-index-chip">07</span>
                  </div>
                  <h3 className="seo-h3">
                    Questions to Ask at a Prebuilt PC Store in Chennai
                  </h3>
                  <p className="seo-p mb-3">
                    Before purchasing a prebuilt PC in Chennai, review the details that can affect its performance, maintenance and long-term usability:
                  </p>
                  <ul className="seo-spec-grid mb-3">
                    <li>
                      <span className="spec-check"><Check size={14} /></span>
                      <span>Exact component models and included features</span>
                    </li>
                    <li>
                      <span className="spec-check"><Check size={14} /></span>
                      <span>Manufacturer warranty coverage and service terms</span>
                    </li>
                    <li>
                      <span className="spec-check"><Check size={14} /></span>
                      <span>Compatibility with your gaming or work applications</span>
                    </li>
                    <li>
                      <span className="spec-check"><Check size={14} /></span>
                      <span>Availability of compatible replacement parts and upgrade options</span>
                    </li>
                  </ul>
                  <p className="seo-p mb-0">
                    As a Gaming PC Shop Chennai customers can visit for buying guidance, IT Fixer helps users understand specifications, compare available systems and make informed purchasing decisions.
                  </p>
                </div>
              </div>

              {/* Card 8: H3 Services Offered */}
              <div className="col-12 col-lg-5">
                <div className="elite-card h-100">
                  <div className="card-top-bar d-flex align-items-center justify-content-between mb-3">
                    <div className="card-icon-box">
                      <Wrench size={20} />
                    </div>
                    <span className="card-index-chip">08</span>
                  </div>
                  <h3 className="seo-h3">
                    Services Offered by a Gaming PC Store in Chennai
                  </h3>
                  <p className="seo-p mb-3">
                    A Gaming PC Store Chennai customers can approach should offer solutions for different computing requirements beyond gaming. IT Fixer provides gaming laptops, component replacement services and PC solutions for creative work, entertainment and everyday computing.
                  </p>
                  <p className="seo-p mb-0">
                    At IT Fixer, a Gaming PC Shop in Chennai, customers can explore available products and services, compare options and get assistance with selecting a solution that suits their intended use.
                  </p>
                </div>
              </div>
            </div>

            {/* Section Chapter: 05 // Upgrades & Hardware Compatibility */}
            <div id="chapter-05" className="chapter-label mb-3">
              <span className="chapter-num">// 05</span>
              <span className="chapter-title">UPGRADES &amp; HARDWARE COMPATIBILITY</span>
              <span className="chapter-line"></span>
            </div>

            <div className="row g-4 mb-4">
              {/* Card 9: H3 Upgrades & Technical Support */}
              <div className="col-12 col-lg-6">
                <div className="elite-card h-100">
                  <div className="card-top-bar d-flex align-items-center justify-content-between mb-3">
                    <div className="card-icon-box">
                      <Cpu size={20} />
                    </div>
                    <span className="card-index-chip">09</span>
                  </div>
                  <h3 className="seo-h3">
                    Custom PC build in Chennai for Upgrades &amp; Technical Support
                  </h3>
                  <p className="seo-p mb-3">
                    When your PC becomes sluggish or struggles with newer applications, upgrading selected hardware can be more cost-effective than purchasing another computer.
                  </p>
                  <p className="seo-p mb-0">
                    For customers looking for PC Assembly in Chennai, IT Fixer provides hardware upgrade solutions, including SSD and RAM replacements, graphics card upgrades, cooling improvements and hardware diagnostics to identify common performance and system-related issues.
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
                    <span className="card-index-chip">10</span>
                  </div>
                  <h3 className="seo-h3">
                    Choosing a PC Build Shop in Chennai for Component Compatibility
                  </h3>
                  <p className="seo-p mb-0">
                    Before purchasing replacement hardware, check whether the components are compatible with your motherboard, cabinet and existing PC configuration. A PC Assembly Service Chennai customers can approach should help them identify suitable replacement parts, understand installation requirements and avoid compatibility issues when upgrading their systems.
                  </p>
                </div>
              </div>
            </div>

            {/* Section Chapter: 06 // Diagnostics & Local Advice */}
            <div id="chapter-06" className="chapter-label mb-3">
              <span className="chapter-num">// 06</span>
              <span className="chapter-title">SYSTEM DIAGNOSTICS &amp; LOCAL GUIDANCE</span>
              <span className="chapter-line"></span>
            </div>

            <div className="row g-4 mb-4">
              {/* Card 11: H4 When to Visit Computer Shop */}
              <div className="col-12 col-lg-6">
                <div className="elite-card h-100">
                  <div className="card-top-bar d-flex align-items-center justify-content-between mb-3">
                    <div className="card-icon-box">
                      <Activity size={20} />
                    </div>
                    <span className="card-index-chip">11</span>
                  </div>
                  <h4 className="seo-h4">
                    When to Visit Custom PC Build in Chennai
                  </h4>
                  <p className="seo-p mb-3">
                    Unusual fan noise, unexpected shutdowns, slow startup times or frequent system freezes may indicate hardware or software problems. Having these symptoms diagnosed early can help identify the underlying issue and prevent avoidable repair expenses.
                  </p>
                  <p className="seo-p mb-0">
                    If you&apos;re looking for a PC Assembly Shop in Chennai, IT Fixer can help diagnose common system issues, assess potential hardware problems and explain suitable repair or replacement options based on your PC&apos;s condition.
                  </p>
                </div>
              </div>

              {/* Card 12: H4 Find PC Builder Near Me */}
              <div className="col-12 col-lg-6">
                <div className="elite-card local-map-card h-100">
                  <div className="card-top-bar d-flex align-items-center justify-content-between mb-3">
                    <div className="card-icon-box">
                      <MapPin size={20} />
                    </div>
                    <span className="card-index-chip">12</span>
                  </div>
                  <h4 className="seo-h4">
                    Find a PC Builder Near Me for Local Configuration Advice
                  </h4>
                  <p className="seo-p mb-0">
                    Looking for a PC Builder Near Me? IT Fixer provides in-person guidance for custom desktop planning, PC component selection and build enquiries. Visit our store in Ashok Nagar, Jafferkhanpet, to discuss your performance requirements, preferred configuration and budget directly with our team. Customers from across Chennai can visit for assistance with their custom PC requirements.
                  </p>
                </div>
              </div>
            </div>

            {/* Section Chapter: 07 // Hardware Upgrade Showcase */}
            <div id="chapter-07" className="chapter-label mb-3">
              <span className="chapter-num">// 07</span>
              <span className="chapter-title">HARDWARE UPGRADE ADVISORY</span>
              <span className="chapter-line"></span>
            </div>

            {/* Card 13: H4 Full-Width Command Banner */}
            <div className="elite-showcase-box p-4 p-md-5 rounded-4 mb-4 position-relative">
              <div className="showcase-top-bar d-flex align-items-start align-items-sm-center justify-content-between mb-3">
                <div className="d-flex align-items-center gap-3">
                  <div className="card-icon-box highlight-icon">
                    <Cpu size={20} />
                  </div>
                  <h4 className="seo-h4 text-brand fs-4 mb-0">
                    How a PC Build Near Me Can Help with Hardware Upgrades
                  </h4>
                </div>
                <span className="card-index-chip d-none d-sm-inline-flex">13</span>
              </div>

              <div className="row g-4 mt-1">
                <div className="col-12 col-lg-6">
                  <p className="seo-p mb-0">
                    Searching for a PC Build Near Me can help when your existing computer no longer meets your performance requirements. IT Fixer assists customers with hardware upgrades for gaming, video editing and storage expansion, while also helping them explore new PC configurations when upgrading the existing system is no longer practical.
                  </p>
                </div>
                <div className="col-12 col-lg-6">
                  <div className="pro-tip-box p-3 rounded-3 h-100 d-flex align-items-center">
                    <p className="seo-p mb-0">
                      Before visiting IT Fixer, share your current hardware specifications and any performance issues you&apos;ve experienced. This helps our team understand your existing configuration, assess potential compatibility requirements and discuss suitable upgrade options.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Section Chapter: 08 // Peripherals & Accessories */}
            <div id="chapter-08" className="chapter-label mb-3">
              <span className="chapter-num">// 08</span>
              <span className="chapter-title">COMPLETE PERIPHERALS &amp; ACCESSORIES</span>
              <span className="chapter-line"></span>
            </div>

            <div className="row g-4 mb-4">
              {/* Card 14: H4 Complete Your Setup */}
              <div className="col-12 col-lg-5">
                <div className="elite-card h-100">
                  <div className="card-top-bar d-flex align-items-center justify-content-between mb-3">
                    <div className="card-icon-box">
                      <Headphones size={20} />
                    </div>
                    <span className="card-index-chip">14</span>
                  </div>
                  <h4 className="seo-h4">
                    Complete Your Setup with Accessories from a PC build Chennai
                  </h4>
                  <p className="seo-p mb-3">
                    From monitors and keyboards to gaming mice, headsets and microphones, suitable peripherals make your setup more comfortable and functional for gaming, streaming and everyday work.
                  </p>
                  <p className="seo-p mb-0">
                    At IT Fixer, customers looking for PC Build in Chennai solutions can also explore accessories for gaming, education and office use, with guidance on choosing products that match their PC configuration.
                  </p>
                </div>
              </div>

              {/* Card 15: H4 Choosing Peripherals */}
              <div className="col-12 col-lg-7">
                <div className="elite-card h-100">
                  <div className="card-top-bar d-flex align-items-center justify-content-between mb-3">
                    <div className="card-icon-box">
                      <Keyboard size={20} />
                    </div>
                    <span className="card-index-chip">15</span>
                  </div>
                  <h4 className="seo-h4">
                    Choosing Peripherals at PC Build Chennai with 12 months brand warranty
                  </h4>
                  <p className="seo-p mb-3">
                    A PC accessories shop Chennai customers can visit offers peripherals for different computer setups, including:
                  </p>
                  <ul className="seo-chip-list mb-3">
                    <li>
                      <span className="spec-check"><Check size={14} /></span>
                      <span>Gaming keyboards and mice</span>
                    </li>
                    <li>
                      <span className="spec-check"><Check size={14} /></span>
                      <span>Monitors with suitable display settings</span>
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
                    Whether you&apos;re upgrading a gaming desk or creating a streaming workspace, a PC accessories shop Chennai can help you explore suitable peripherals. Compare product features, connectivity and compatibility when selecting a PC build shop in Chennai for your purchase.
                  </p>
                </div>
              </div>
            </div>

            {/* Section Chapter: 09 // Why Us & Call to Action */}
            <div id="chapter-09" className="chapter-label mb-3">
              <span className="chapter-num">// 09</span>
              <span className="chapter-title">WHY IT FIXER &amp; NEXT STEPS</span>
              <span className="chapter-line"></span>
            </div>

            <div className="row g-4 mb-2">
              {/* Card 16: H4 Why Choose */}
              <div className="col-12 col-lg-5">
                <div className="elite-card h-100">
                  <div className="card-top-bar d-flex align-items-center justify-content-between mb-3">
                    <div className="card-icon-box">
                      <Award size={20} />
                    </div>
                    <span className="card-index-chip">16</span>
                  </div>
                  <h4 className="seo-h4">
                    Why Choose a Custom PC Builder in Chennai?
                  </h4>
                  <p className="seo-p mb-3">
                    IT Fixer, powered by Sigmah Enterprises, brings practical hardware knowledge and hands-on PC building experience to every project. We focus on genuine components, careful assembly and dependable workmanship.
                  </p>
                  <p className="seo-p mb-0">
                    When evaluating a Gaming PC Store in Chennai, choose a team that values build quality, transparent recommendations and customer confidence throughout the buying process.
                  </p>
                </div>
              </div>

              {/* Card 17: H4 Plan Your Next PC Build (Glowing Action Card) */}
              <div className="col-12 col-lg-7">
                <div className="elite-card action-vip-card h-100 position-relative">
                  <div className="card-top-bar d-flex align-items-center justify-content-between mb-3">
                    <div className="card-icon-box action-icon">
                      <Rocket size={20} />
                    </div>
                    <span className="card-index-chip chip-brand">17</span>
                  </div>
                  <h4 className="seo-h4 text-brand">
                    Ready to Discuss Your Next PC Build in Chennai with IT Fixer
                  </h4>
                  <p className="seo-p mb-3">
                    Planning a computer for gaming, live streaming, video editing or professional applications? IT Fixer can help you discuss your requirements and explore a configuration that suits your intended workload and budget.
                  </p>
                  <div className="action-highlight-box p-3 p-md-4 rounded-3 border-brand">
                    <p className="seo-p mb-0 text-white fw-semibold">
                      Contact IT Fixer to discuss your Gaming PC Build in Chennai and get guidance on component selection, available configurations and your next steps.
                    </p>
                  </div>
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
            radial-gradient(rgba(198, 255, 0, 0.06) 1px, transparent 1px),
            linear-gradient(180deg, #07090c 0%, #0b0f16 50%, #07090c 100%);
          background-size: 26px 26px, 100% 100%;
        }

        .text-brand { color: #C6FF00; }

        /* Ambient Glow Effects */
        .ambient-glow {
          position: absolute;
          width: 540px;
          height: 540px;
          border-radius: 50%;
          pointer-events: none;
          filter: blur(130px);
          z-index: 1;
        }
        .glow-top {
          top: -120px;
          left: 50%;
          transform: translateX(-50%);
          background: rgba(198, 255, 0, 0.07);
        }
        .glow-bottom {
          bottom: -160px;
          right: 8%;
          background: rgba(198, 255, 0, 0.05);
        }
        .cyber-scanline {
          position: absolute;
          inset: 0;
          background: repeating-linear-gradient(
            0deg,
            transparent,
            transparent 3px,
            rgba(255, 255, 255, 0.01) 4px
          );
          pointer-events: none;
          z-index: 1;
        }

        /* Master Hero Blueprint Card */
        .seo-master-hero {
          background:
            radial-gradient(circle at 85% 20%, rgba(198, 255, 0, 0.08) 0%, transparent 45%),
            linear-gradient(145deg, rgba(19, 24, 33, 0.96) 0%, rgba(10, 13, 18, 0.98) 100%);
          border: 1px solid rgba(198, 255, 0, 0.24);
          box-shadow:
            0 25px 60px rgba(0, 0, 0, 0.65),
            0 0 40px rgba(198, 255, 0, 0.05),
            inset 0 1px 0 rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(12px);
          overflow: hidden;
        }
        .hero-accent-line {
          position: absolute;
          top: 0;
          left: 12%;
          right: 12%;
          height: 2px;
          background: linear-gradient(90deg, transparent, #C6FF00, transparent);
        }

        /* HUD Corner Brackets */
        .hud-corner {
          position: absolute;
          width: 18px;
          height: 18px;
          border-color: rgba(198, 255, 0, 0.55);
          border-style: solid;
          pointer-events: none;
        }
        .hud-tl { top: 12px; left: 12px; border-width: 2px 0 0 2px; border-top-left-radius: 4px; }
        .hud-tr { top: 12px; right: 12px; border-width: 2px 2px 0 0; border-top-right-radius: 4px; }
        .hud-bl { bottom: 12px; left: 12px; border-width: 0 0 2px 2px; border-bottom-left-radius: 4px; }
        .hud-br { bottom: 12px; right: 12px; border-width: 0 2px 2px 0; border-bottom-right-radius: 4px; }

        /* Hero Badge */
        .hero-badge {
          background: rgba(198, 255, 0, 0.08);
          border: 1px solid rgba(198, 255, 0, 0.28);
          padding: 6px 16px;
          border-radius: 30px;
          box-shadow: 0 0 18px rgba(198, 255, 0, 0.12);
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
          font-size: 0.76rem;
          font-weight: 700;
          letter-spacing: 1.6px;
        }

        .seo-h1 {
          font-size: 2.05rem;
          color: #ffffff;
          line-height: 1.28;
          letter-spacing: -0.6px;
          text-shadow: 0 2px 12px rgba(0, 0, 0, 0.55);
        }
        @media (max-width: 768px) {
          .seo-h1 { font-size: 1.55rem; }
        }

        .subtitle-lead {
          font-size: 1.04rem;
          color: #c6cfda;
          line-height: 1.75;
        }

        .hero-callout-strip {
          border-left: 3px solid #C6FF00;
          background: rgba(198, 255, 0, 0.04);
          padding: 12px 16px;
          border-radius: 0 10px 10px 0;
        }
        @media (max-width: 991px) {
          .hero-callout-strip {
            border-left: none;
            border-top: 2px solid rgba(198, 255, 0, 0.45);
            border-radius: 10px;
          }
        }

        /* Hero Telemetry Panel */
        .hero-telemetry-panel {
          background: linear-gradient(160deg, rgba(13, 17, 24, 0.92) 0%, rgba(8, 10, 14, 0.96) 100%);
          border: 1px solid rgba(198, 255, 0, 0.18);
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06), 0 12px 28px rgba(0, 0, 0, 0.45);
        }
        .telemetry-header {
          padding-bottom: 10px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.07);
        }
        .telemetry-code {
          font-family: monospace;
          font-size: 0.74rem;
          letter-spacing: 1.4px;
          color: #9ba6b5;
          font-weight: 700;
        }
        .live-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          display: inline-block;
          background: #C6FF00;
          box-shadow: 0 0 10px #C6FF00;
          animation: badgePulse 1.8s infinite ease-in-out;
        }
        .telemetry-stack {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .telemetry-row {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .telemetry-icon {
          width: 30px;
          height: 30px;
          border-radius: 8px;
          background: rgba(198, 255, 0, 0.08);
          border: 1px solid rgba(198, 255, 0, 0.2);
          color: #C6FF00;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .telemetry-bars {
          flex: 1;
        }
        .telemetry-track {
          height: 7px;
          background: rgba(255, 255, 255, 0.06);
          border-radius: 999px;
          overflow: hidden;
        }
        .telemetry-fill {
          height: 100%;
          border-radius: 999px;
          background: linear-gradient(90deg, rgba(198, 255, 0, 0.55) 0%, #C6FF00 100%);
          box-shadow: 0 0 10px rgba(198, 255, 0, 0.35);
        }
        .telemetry-val {
          font-family: monospace;
          font-size: 0.72rem;
          font-weight: 700;
          color: #d6dde6;
          min-width: 36px;
          text-align: right;
        }

        /* Chapter Navigation Strip */
        .chapter-nav-strip {
          background: rgba(16, 20, 28, 0.78);
          border: 1px solid rgba(255, 255, 255, 0.07);
          border-radius: 14px;
          padding: 10px 14px;
          backdrop-filter: blur(8px);
        }
        .chapter-pill-btn {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          color: #b8c2cf;
          font-size: 0.8rem;
          font-weight: 600;
          padding: 6px 13px;
          border-radius: 999px;
          cursor: pointer;
          transition: all 0.25s ease;
        }
        .chapter-pill-btn:hover {
          background: rgba(198, 255, 0, 0.12);
          border-color: rgba(198, 255, 0, 0.4);
          color: #C6FF00;
          transform: translateY(-1px);
        }

        /* Chapter Labels */
        .chapter-label {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 8px 0;
          margin-top: 1.75rem;
          scroll-margin-top: 90px;
        }
        .chapter-num {
          color: #C6FF00;
          font-family: monospace;
          font-weight: 700;
          font-size: 0.86rem;
          letter-spacing: 1px;
          flex-shrink: 0;
        }
        .chapter-title {
          color: #9ba6b5;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 1.6px;
          text-transform: uppercase;
          flex-shrink: 1;
          min-width: 0;
        }
        .chapter-line {
          flex: 1;
          height: 1px;
          background: linear-gradient(90deg, rgba(198, 255, 0, 0.3), rgba(255, 255, 255, 0.04));
        }

        /* Elite Cards */
        .elite-card {
          background: linear-gradient(155deg, #131821 0%, #0b0e13 100%);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 18px;
          padding: 26px;
          transition: all 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
          box-shadow: 0 10px 28px rgba(0, 0, 0, 0.38);
          position: relative;
          overflow: hidden;
        }
        .elite-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 20px;
          right: 20px;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(198, 255, 0, 0.35), transparent);
          opacity: 0;
          transition: opacity 0.35s ease;
        }
        .elite-card:hover {
          border-color: rgba(198, 255, 0, 0.38);
          transform: translateY(-5px);
          box-shadow: 0 18px 40px rgba(0, 0, 0, 0.55), 0 0 24px rgba(198, 255, 0, 0.09);
        }
        .elite-card:hover::before {
          opacity: 1;
        }

        .elite-card-glow {
          background:
            radial-gradient(circle at 100% 0%, rgba(198, 255, 0, 0.07) 0%, transparent 50%),
            linear-gradient(155deg, #131821 0%, #0b0e13 100%);
        }
        .card-bottom-pulse {
          height: 3px;
          width: 48px;
          border-radius: 999px;
          background: linear-gradient(90deg, #C6FF00, transparent);
        }
        .creator-card {
          background:
            radial-gradient(circle at 0% 100%, rgba(198, 255, 0, 0.05) 0%, transparent 45%),
            linear-gradient(155deg, #131821 0%, #0b0e13 100%);
        }
        .local-map-card {
          background-image:
            radial-gradient(rgba(198, 255, 0, 0.08) 1px, transparent 1px),
            linear-gradient(155deg, #131821 0%, #0b0e13 100%);
          background-size: 18px 18px, 100% 100%;
        }

        .card-top-bar {
          width: 100%;
        }
        .card-icon-box {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          background: rgba(198, 255, 0, 0.07);
          border: 1px solid rgba(198, 255, 0, 0.22);
          color: #C6FF00;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }
        .elite-card:hover .card-icon-box {
          background: rgba(198, 255, 0, 0.14);
          transform: scale(1.06);
          box-shadow: 0 0 18px rgba(198, 255, 0, 0.24);
        }

        .card-index-chip {
          font-family: monospace;
          font-size: 0.74rem;
          font-weight: 700;
          letter-spacing: 1px;
          color: #8f9ba9;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          padding: 4px 10px;
          border-radius: 8px;
          transition: all 0.3s ease;
        }
        .elite-card:hover .card-index-chip {
          color: #C6FF00;
          border-color: rgba(198, 255, 0, 0.3);
          background: rgba(198, 255, 0, 0.06);
        }
        .chip-brand {
          color: #C6FF00;
          border-color: rgba(198, 255, 0, 0.35);
          background: rgba(198, 255, 0, 0.1);
        }

        .seo-h2 {
          font-size: 1.32rem;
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
          font-size: 1.2rem;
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
          color: #b2bcc9;
          font-size: 0.97rem;
          line-height: 1.75;
          margin-bottom: 0;
        }

        /* 2x2 Interactive Spec Grid */
        .seo-spec-grid {
          list-style: none;
          padding: 0;
          margin: 0;
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px;
        }
        @media (max-width: 767px) {
          .seo-spec-grid {
            grid-template-columns: 1fr;
          }
        }
        .seo-spec-grid li {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          color: #c2cbd6;
          font-size: 0.92rem;
          line-height: 1.5;
          background: rgba(255, 255, 255, 0.025);
          border: 1px solid rgba(255, 255, 255, 0.06);
          padding: 10px 12px;
          border-radius: 10px;
          transition: all 0.25s ease;
        }
        .seo-spec-grid li:hover {
          background: rgba(198, 255, 0, 0.05);
          border-color: rgba(198, 255, 0, 0.22);
          color: #ffffff;
          transform: translateY(-2px);
        }

        /* Peripheral Chip List */
        .seo-chip-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }
        .seo-chip-list li {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #c6cfda;
          font-size: 0.91rem;
          line-height: 1.4;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.07);
          padding: 8px 13px;
          border-radius: 999px;
          transition: all 0.25s ease;
        }
        .seo-chip-list li:hover {
          background: rgba(198, 255, 0, 0.07);
          border-color: rgba(198, 255, 0, 0.28);
          color: #ffffff;
        }

        .spec-check {
          color: #C6FF00;
          background: rgba(198, 255, 0, 0.12);
          width: 20px;
          height: 20px;
          margin-top: 1px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        /* Showcase Banner */
        .elite-showcase-box {
          background:
            radial-gradient(circle at 15% 50%, rgba(198, 255, 0, 0.06) 0%, transparent 45%),
            linear-gradient(145deg, #131822 0%, #0b0e14 100%);
          border: 1px solid rgba(198, 255, 0, 0.24);
          box-shadow: 0 14px 38px rgba(0, 0, 0, 0.48);
        }
        .highlight-icon {
          background: rgba(198, 255, 0, 0.14) !important;
          border-color: rgba(198, 255, 0, 0.34) !important;
        }
        .pro-tip-box {
          background: rgba(0, 0, 0, 0.38);
          border-left: 3px solid #C6FF00;
          border-top: 1px solid rgba(255, 255, 255, 0.04);
          border-right: 1px solid rgba(255, 255, 255, 0.04);
          border-bottom: 1px solid rgba(255, 255, 255, 0.04);
        }

        /* VIP Action Card */
        .action-vip-card {
          background:
            radial-gradient(circle at 90% 10%, rgba(198, 255, 0, 0.11) 0%, transparent 45%),
            linear-gradient(145deg, rgba(198, 255, 0, 0.05) 0%, #0e1219 100%) !important;
          border: 1px solid rgba(198, 255, 0, 0.38) !important;
          box-shadow: 0 16px 42px rgba(0, 0, 0, 0.52), 0 0 28px rgba(198, 255, 0, 0.08) !important;
        }
        .action-icon {
          background: #C6FF00 !important;
          color: #000000 !important;
          box-shadow: 0 0 18px rgba(198, 255, 0, 0.45);
        }
        .action-highlight-box {
          background: rgba(198, 255, 0, 0.06);
          border: 1px solid rgba(198, 255, 0, 0.25);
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
            padding: 24px 16px !important;
          }
          .hud-corner {
            width: 12px;
            height: 12px;
          }
          .seo-h1 {
            font-size: 1.38rem;
            line-height: 1.32;
          }
          .subtitle-lead {
            font-size: 0.94rem;
            line-height: 1.65;
          }
          .chapter-title {
            font-size: 0.72rem;
            letter-spacing: 1.1px;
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
          .seo-chip-list li {
            width: 100%;
            border-radius: 10px;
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
