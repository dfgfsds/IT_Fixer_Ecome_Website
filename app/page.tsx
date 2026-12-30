import { Metadata } from "next";
import Script from "next/script";

import { Search } from "lucide-react";

import HeroSection from "@/components/HeroSection";
import BrandSection from "@/components/BrandSection";
import AboutSection from "@/components/AboutSection";
import VideoSection from "@/components/VideoSection";
import BestGameSection from "@/components/BestGameSection";
import TrendingSection from "@/components/TrendingSection";
import TestimonialSection from "@/components/TestimonialSection";
import SponsorSection from "@/components/SponsorSection";
import TeamMemberSection from "@/components/TeamMemberSection";
import NewsSection from "@/components/NewsSection";
import RepairBannerSection from "@/components/RepairBannerSection";
import WhyChooseITFixer from "@/components/WhyChooseITFixer";

export async function generateMetadata(): Promise<Metadata> {
    return {
        title: "Custom PC Build in Chennai for gaming & Editing - IT Fixer",

        description:
            "Get custom PC builds in Chennai for gaming, streaming and editing. Explore high-performance PCs, workstations and upgrades at IT Fixer.",

        keywords: [
            "custom PC build in Chennai",
            "gaming PC builder in Chennai",
            "gaming PC shop in Chennai",
            "gaming PC store in Chennai",
            "PC builder Chennai",
            "PC assembly Chennai",
            "gaming desktops Chennai",
            "streaming PC Chennai",
            "editing PC Chennai",
            "editing workstation Chennai",
            "gaming laptops Chennai",
            "computer shop Chennai",
            "PC components Chennai",
            "PC upgrades Chennai",
            "PC accessories Chennai",
            "custom gaming computers",
            "high performance PCs",
            "creator PCs",
            "professional workstations",
        ],

        robots: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
        },

        alternates: {
            canonical: "https://www.itfixer.in/",
        },

        openGraph: {
            type: "website",
            siteName: "IT Fixer",
            title: "Custom PC Build in Chennai for gaming & Editing - IT Fixer",
            description:
                "Get custom PC builds in Chennai for gaming, streaming and editing. Explore high-performance PCs, workstations and upgrades at IT Fixer.",
            url: "https://www.itfixer.in/",
            locale: "en_IN",
            images: [
                {
                    url: "https://www.itfixer.in/assets/img/pc-build.webp",
                    alt: "Custom gaming PCs, streaming setups and editing workstations at IT Fixer in Chennai",
                },
            ],
        },

        twitter: {
            card: "summary_large_image",
            title: "Custom PC Build in Chennai for gaming & Editing - IT Fixer",
            description:
                "Get custom PC builds in Chennai for gaming, streaming and editing. Explore high-performance PCs, workstations and upgrades at IT Fixer.",
            images: [
                {
                    url: "https://www.itfixer.in/assets/img/pc-build.webp",
                    alt: "Gaming PCs and editing workstations from IT Fixer",
                },
            ],
        },

        other: {
            image_src:
                "https://www.itfixer.in/assets/img/pc-build.webp",
        },
    };
}

export default function Home() {
    return (
        <div style={{ overflowX: "hidden" }}>
            <link
                rel="image_src"
                href="https://www.itfixer.in/assets/img/pc-build.webp"
            />
            <script
                id="schema-graph"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@graph": [
                            {
                                "@context": "https://schema.org",
                                "@type": "FAQPage",
                                "@id": "https://www.itfixer.in/#faq",
                                "mainEntity": [
                                    {
                                        "@type": "Question",
                                        "name": "Where is the best place to build a custom gaming PC in Chennai?",
                                        "acceptedAnswer": {
                                            "@type": "Answer",
                                            "text": "IT Fixer (https://www.itfixer.in/) provides custom gaming PC building services in Chennai. Customers can explore genuine branded hardware, transparent component-level pricing, professional assembly, cable management, BIOS configuration and pre-delivery stress testing. The Interactive Experience Zone also allows customers to experience gaming systems before purchasing.",
                                        },
                                    },
                                    {
                                        "@type": "Question",
                                        "name": "Can I test a gaming or editing PC build in Chennai before purchasing?",
                                        "acceptedAnswer": {
                                            "@type": "Answer",
                                            "text": "Yes. At IT Fixer's Chennai showroom, customers can visit the Interactive Experience Zone to experience gaming PCs, check real-time gaming performance, test peripherals and explore editing workstations, including systems designed for 4K video editing, before finalising a custom PC build.",
                                        },
                                    },
                                    {
                                        "@type": "Question",
                                        "name": "What is the cost of a custom PC build in Chennai?",
                                        "acceptedAnswer": {
                                            "@type": "Answer",
                                            "text": "Custom gaming PC builds at IT Fixer start around ₹45,000–₹50,000 for entry-level 1080p gaming and can exceed ₹2,50,000 for high-end 4K RTX gaming PCs and workstation systems. Customers receive an itemised component quotation with transparent pricing and no hidden charges.",
                                        },
                                    },
                                    {
                                        "@type": "Question",
                                        "name": "Where can I buy genuine computer components in Chennai with manufacturer warranty?",
                                        "acceptedAnswer": {
                                            "@type": "Answer",
                                            "text": "IT Fixer in Chennai offers genuine computer components with manufacturer warranty, including processors, motherboards, graphics cards, RAM, SSDs, PC cases and cooling solutions. Available brands include Intel, AMD, NVIDIA, ASUS, MSI, Gigabyte, Corsair and Cooler Master.",
                                        },
                                    },
                                    {
                                        "@type": "Question",
                                        "name": "How do I fix a gaming PC that is overheating or dropping FPS in Chennai?",
                                        "acceptedAnswer": {
                                            "@type": "Answer",
                                            "text": "IT Fixer provides gaming PC troubleshooting and performance optimisation in Chennai. Services include internal dust cleaning, thermal paste replacement, airflow improvements and BIOS and driver checks to help address overheating and inconsistent gaming performance.",
                                        },
                                    },
                                    {
                                        "@type": "Question",
                                        "name": "Where can I buy affordable PC components and gaming PC builds in Chennai?",
                                        "acceptedAnswer": {
                                            "@type": "Answer",
                                            "text": "IT Fixer Computers is located at New No. 29 (Old No. 31 & 32), Anjugam Nagar, 1st Street, Jafferkhanpet, opposite Kasi Theatre, Ashok Nagar, Chennai – 600083, Tamil Nadu, India. Customers can explore budget gaming PC builds and genuine computer components with manufacturer warranty and transparent pricing. Business hours are Monday to Sunday, 9:00 AM to 9:00 PM.",
                                        },
                                    },
                                ],
                            },
                            {
                                "@context": "https://schema.org",
                                "@type": "WebSite",
                                "@id": "https://www.itfixer.in/#website",
                                "url": "https://www.itfixer.in/",
                                "name": "IT Fixer",
                                "description":
                                    "IT Fixer provides custom gaming PCs, streaming PCs, editing workstations, gaming laptops and PC building services in Chennai.",
                                "inLanguage": "en-IN",
                                "publisher": {
                                    "@id": "https://www.itfixer.in/#localbusiness",
                                },
                            },
                            {
                                "@context": "https://schema.org",
                                "@type": "Organization",
                                "@id": "https://www.itfixer.in/#organization",
                                "name": "IT Fixer",
                                "legalName": "Sigmah Enterprises",
                                "url": "https://www.itfixer.in/",
                                "logo": "https://www.itfixer.in/assets/img/logo.png",
                                "image": "https://www.itfixer.in/assets/img/logo.png",
                                "description":
                                    "IT Fixer provides custom gaming PCs, editing workstations, streaming setups, gaming laptops and computer solutions.",
                                "email": "info@itfixer.in",
                                "telephone": "+91 8585858768",
                                "address": {
                                    "@type": "PostalAddress",
                                    "streetAddress":
                                        "New No 29, Old No 31 & 32, Anjugam Nagar, 1st Street, Jafferkhanpet, Opposite Kasi Theatre, Ashok Nagar",
                                    "addressLocality": "Chennai",
                                    "addressRegion": "Tamil Nadu",
                                    "postalCode": "600083",
                                    "addressCountry": "IN",
                                },
                                "sameAs": [
                                    "https://www.facebook.com/itfixer7",
                                    "https://www.instagram.com/it__fixer",
                                    "https://www.youtube.com/@Itfixer_fix-it-fast",
                                    "https://www.linkedin.com/company/it-fixer-gaming",
                                ],
                            },
                            {
                                "@context": "https://schema.org",
                                "@type": "ComputerStore",
                                "@id": "https://www.itfixer.in/#localbusiness",
                                "name": "IT Fixer",
                                "url": "https://www.itfixer.in/",
                                "description":
                                    "IT Fixer, powered by Sigmah Enterprises, offers custom gaming PCs, gaming laptops, streaming PCs, editing workstations, PC components, accessories and computer upgrade services in Chennai.",
                                "telephone": "+91-8585858768",
                                "email": "info@itfixer.in",
                                "address": {
                                    "@type": "PostalAddress",
                                    "streetAddress":
                                        "New No. 29, Old No. 31 & 32, Anjugam Nagar, 1st Street, Jafferkhanpet, Opposite Kasi Theatre, Ashok Nagar",
                                    "addressLocality": "Chennai",
                                    "addressRegion": "Tamil Nadu",
                                    "postalCode": "600083",
                                    "addressCountry": "IN",
                                },
                                "parentOrganization": {
                                    "@type": "Organization",
                                    "name": "Sigmah Enterprises",
                                },
                                "areaServed": {
                                    "@type": "City",
                                    "name": "Chennai",
                                },
                                "sameAs": [
                                    "https://www.facebook.com/itfixer7",
                                    "https://www.instagram.com/it__fixer/",
                                    "https://www.youtube.com/@Itfixer_fix-it-fast",
                                    "https://x.com/itfixer7",
                                ],
                                "openingHoursSpecification": [
                                    {
                                        "@type": "OpeningHoursSpecification",
                                        "dayOfWeek": [
                                            "Monday",
                                            "Tuesday",
                                            "Wednesday",
                                            "Thursday",
                                            "Friday",
                                            "Saturday",
                                            "Sunday",
                                        ],
                                        "opens": "09:00",
                                        "closes": "21:00",
                                    },
                                ],
                            },
                            {
                                "@context": "https://schema.org",
                                "@type": "WebPage",
                                "@id": "https://www.itfixer.in/#webpage",
                                "url": "https://www.itfixer.in/",
                                "name": "Custom PC Build in Chennai for gaming & Editing - IT Fixer",
                                "headline":
                                    "Custom PC Build in Chennai for gaming & Editing - IT Fixer",
                                "description":
                                    "IT Fixer, powered by Sigmah Enterprises, offers custom gaming PCs, gaming laptops, streaming PCs, editing workstations, PC components, accessories and computer upgrade services in Chennai.",
                                "inLanguage": "en-IN",
                                "isPartOf": {
                                    "@id": "https://www.itfixer.in/#website",
                                },
                                "about": {
                                    "@id": "https://www.itfixer.in/#localbusiness",
                                },
                                "publisher": {
                                    "@id": "https://www.itfixer.in/#localbusiness",
                                },
                                "mainEntity": {
                                    "@id": "https://www.itfixer.in/#localbusiness",
                                },
                            },
                            {
                                "@context": "https://schema.org",
                                "@type": "BreadcrumbList",
                                "@id": "https://www.itfixer.in/#breadcrumb",
                                "itemListElement": [
                                    {
                                        "@type": "ListItem",
                                        "position": 1,
                                        "name": "Home",
                                        "item": "https://www.itfixer.in/",
                                    },
                                ],
                            },
                        ],
                    }),
                }}
            />

            <HeroSection />
            <BrandSection />
            <AboutSection />
            <BestGameSection />
            <TrendingSection />
            <WhyChooseITFixer />
            <TestimonialSection />
            <NewsSection />
        </div>
    );
}