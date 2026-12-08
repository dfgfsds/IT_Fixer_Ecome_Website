import CustomPcBuild from "./ClientPage";
import { Metadata } from "next";
import Script from "next/script";

/* ================= META (SEO) ================= */
export async function generateMetadata(): Promise<Metadata> {
    return {
        title: "Custom PC Builder in Chennai | Gaming & Workstation PCs",

        description:
            "Build a custom PC in Chennai with IT Fixer. Explore gaming PCs, workstations and budget desktop builds with compatible components and warranty support.",

        keywords: [
            "custom PC build in Chennai",
            "custom PC builder Chennai",
            "custom desktop computer Chennai",
            "gaming PC builder in Chennai",
            "gaming PC build Chennai",
            "workstation PC build Chennai",
            "PC assembly Chennai",
            "custom gaming PC",
            "budget custom PC",
            "video editing PC Chennai",
            "3D rendering PC",
            "streaming PC",
            "office desktop PC",
            "PC build shop in Chennai",
            "custom computer configuration",
            "IT Fixer",
        ],

        alternates: {
            canonical: "https://www.itfixer.in/custom-pc-build",
        },

        robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",

        openGraph: {
            type: "website",
            locale: "en_IN",
            siteName: "IT Fixer",
            title: "Custom PC Builder in Chennai | Gaming & Workstation PCs",
            description:
                "Build a custom PC in Chennai with IT Fixer. Explore gaming PCs, workstations and budget desktop builds with compatible components and warranty support.",
            url: "https://www.itfixer.in/custom-pc-build",
            images: [
                {
                    url: "https://www.itfixer.in/assets/img/pc-build.webp",
                    width: 1200,
                    height: 630,
                    alt: "Custom gaming PC and workstation builds by IT Fixer in Chennai",
                },
            ],
        },

        twitter: {
            card: "summary_large_image",
            title: "Custom PC Builder in Chennai | Gaming & Workstation PCs",
            description:
                "Build a custom PC in Chennai with IT Fixer. Explore gaming PCs, workstations and budget desktop builds with compatible components and warranty support.",
            images: [
                {
                    url: "https://www.itfixer.in/assets/img/pc-build.webp",
                    alt: "Custom gaming PC and workstation builds by IT Fixer in Chennai",
                },
            ],
        },

        other: {
            "geo.region": "IN-TN",
            "geo.placename": "Chennai, Tamil Nadu, India",
            "geo.position": "13.0336;80.2126",
            ICBM: "13.0336, 80.2126",
        },
    };
}

/* ================= PAGE ================= */
export default function Page() {
    return (
        <>
            {/* ================= IMAGE SRC LINK ================= */}
            <link
                rel="image_src"
                href="https://www.itfixer.in/assets/img/pc-build.webp"
            />

            {/* ================= FAQ SCHEMA ================= */}
            <Script
                id="faq-schema"
                type="application/ld+json"
                strategy="beforeInteractive"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "FAQPage",
                        mainEntity: [
                            {
                                "@type": "Question",
                                name: "Where can I get a custom PC built in Chennai?",
                                acceptedAnswer: {
                                    "@type": "Answer",
                                    text: "You can get a custom PC built at IT Fixer in Chennai. We help customers choose compatible components and configurations for gaming, video editing, streaming, office work, and professional applications.",
                                },
                            },
                            {
                                "@type": "Question",
                                name: "How much does it cost to build a custom PC in Chennai?",
                                acceptedAnswer: {
                                    "@type": "Answer",
                                    text: "Custom PC build prices at IT Fixer start from ₹25,000 for budget office PCs and ₹40,000 for budget gaming PCs. Mid-range gaming PCs range from ₹60,000 to ₹90,000, while high-end and workstation builds depend on the selected components.",
                                },
                            },
                            {
                                "@type": "Question",
                                name: "Can I build a gaming PC according to my budget?",
                                acceptedAnswer: {
                                    "@type": "Answer",
                                    text: "Yes. IT Fixer offers gaming PC configurations for different budgets, from entry-level gaming systems to high-end PCs. Component selection depends on your preferred games, resolution, and performance expectations.",
                                },
                            },
                            {
                                "@type": "Question",
                                name: "Which is better for gaming: Intel or AMD?",
                                acceptedAnswer: {
                                    "@type": "Answer",
                                    text: "Both Intel and AMD offer processors suitable for gaming. The right choice depends on your budget, graphics card, preferred games, and overall PC configuration.",
                                },
                            },
                            {
                                "@type": "Question",
                                name: "Can I customize every component of my desktop PC?",
                                acceptedAnswer: {
                                    "@type": "Answer",
                                    text: "Yes. You can choose the processor, motherboard, RAM, storage, graphics card, power supply, cabinet, and cooling according to your requirements and hardware compatibility.",
                                },
                            },
                            {
                                "@type": "Question",
                                name: "What components are needed to build a gaming PC?",
                                acceptedAnswer: {
                                    "@type": "Answer",
                                    text: "A gaming PC generally requires a processor, motherboard, RAM, SSD storage, dedicated graphics card, power supply, cabinet, and cooling solution. The component selection depends on the games and resolution you plan to use.",
                                },
                            },
                        ],
                    }),
                }}
            />

            {/* ================= 1. LOCALBUSINESS SCHEMA ================= */}
            <Script
                id="localbusiness-schema"
                type="application/ld+json"
                strategy="beforeInteractive"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "ComputerStore",
                        "@id": "https://www.itfixer.in/#localbusiness",
                        name: "IT Fixer",
                        url: "https://www.itfixer.in/",
                        telephone: "+91 8585858768",
                        email: "info@itfixer.in",
                        description:
                            "IT Fixer provides custom PC building, gaming PC assembly and workstation PC configurations in Chennai, Tamil Nadu.",
                        address: {
                            "@type": "PostalAddress",
                            streetAddress:
                                "New No.29, Old No.31 & 32, Anjugam Nagar, 1st Street, Jafferkhanpet (Opp. Kasi Theatre), Ashok Nagar",
                            addressLocality: "Chennai",
                            addressRegion: "Tamil Nadu",
                            postalCode: "600083",
                            addressCountry: "IN",
                        },
                        areaServed: [
                            {
                                "@type": "City",
                                name: "Chennai",
                            },
                            {
                                "@type": "State",
                                name: "Tamil Nadu",
                            },
                        ],
                        hasOfferCatalog: {
                            "@type": "OfferCatalog",
                            name: "Custom PC Building Services",
                            itemListElement: [
                                {
                                    "@type": "OfferCatalog",
                                    name: "Gaming PC Builds",
                                },
                                {
                                    "@type": "OfferCatalog",
                                    name: "Workstation PC Builds",
                                },
                                {
                                    "@type": "OfferCatalog",
                                    name: "Video Editing PC Builds",
                                },
                                {
                                    "@type": "OfferCatalog",
                                    name: "Office PC Builds",
                                },
                                {
                                    "@type": "OfferCatalog",
                                    name: "3D Rendering PC Builds",
                                },
                            ],
                        },
                    }),
                }}
            />

            {/* ================= 2. WEBPAGE SCHEMA ================= */}
            <Script
                id="webpage-schema"
                type="application/ld+json"
                strategy="beforeInteractive"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "WebPage",
                        "@id": "https://www.itfixer.in/custom-pc-build#webpage",
                        url: "https://www.itfixer.in/custom-pc-build",
                        name: "Custom PC Build in Chennai – IT Fixer",
                        headline: "Custom PC Build in Chennai – IT Fixer",
                        description:
                            "Explore custom PC builds in Chennai for gaming, video editing, streaming, office work and professional applications. IT Fixer helps you choose compatible components and configurations.",
                        inLanguage: "en-IN",
                        isPartOf: {
                            "@type": "WebSite",
                            "@id": "https://www.itfixer.in/#website",
                            name: "IT Fixer",
                            url: "https://www.itfixer.in/",
                        },
                        about: {
                            "@id": "https://www.itfixer.in/custom-pc-build#service",
                        },
                        publisher: {
                            "@id": "https://www.itfixer.in/#organization",
                        },
                        breadcrumb: {
                            "@id": "https://www.itfixer.in/custom-pc-build#breadcrumb",
                        },
                        mainEntity: {
                            "@id": "https://www.itfixer.in/custom-pc-build#service",
                        },
                    }),
                }}
            />

            {/* ================= 3. SERVICE SCHEMA ================= */}
            <Script
                id="service-schema"
                type="application/ld+json"
                strategy="beforeInteractive"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "Service",
                        "@id": "https://www.itfixer.in/custom-pc-build#service",
                        name: "Custom PC Build in Chennai",
                        serviceType: "Custom PC Building and Computer Assembly",
                        url: "https://www.itfixer.in/custom-pc-build",
                        description:
                            "IT Fixer provides custom PC building services in Chennai, including gaming PC builds, workstation PCs, video editing PCs, streaming PCs, office desktops and 3D rendering systems.",
                        provider: {
                            "@id": "https://www.itfixer.in/#organization",
                        },
                        areaServed: [
                            {
                                "@type": "City",
                                name: "Chennai",
                            },
                            {
                                "@type": "State",
                                name: "Tamil Nadu",
                            },
                        ],
                        hasOfferCatalog: {
                            "@type": "OfferCatalog",
                            name: "Custom PC Configurations",
                            itemListElement: [
                                {
                                    "@type": "OfferCatalog",
                                    name: "Gaming PC Build",
                                },
                                {
                                    "@type": "OfferCatalog",
                                    name: "Video Editing PC",
                                },
                                {
                                    "@type": "OfferCatalog",
                                    name: "Streaming PC",
                                },
                                {
                                    "@type": "OfferCatalog",
                                    name: "Office PC",
                                },
                                {
                                    "@type": "OfferCatalog",
                                    name: "3D Rendering PC",
                                },
                                {
                                    "@type": "OfferCatalog",
                                    name: "Workstation PC",
                                },
                            ],
                        },
                    }),
                }}
            />

            {/* ================= 4. ORGANIZATION SCHEMA ================= */}
            <Script
                id="organization-schema"
                type="application/ld+json"
                strategy="beforeInteractive"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "Organization",
                        "@id": "https://www.itfixer.in/#organization",
                        name: "IT Fixer",
                        url: "https://www.itfixer.in/",
                        email: "info@itfixer.in",
                        telephone: "+91 8585858768",
                        description:
                            "IT Fixer provides custom PC building, gaming PC assembly, workstation configurations and computer-related services in Chennai, Tamil Nadu.",
                        address: {
                            "@type": "PostalAddress",
                            streetAddress:
                                "New No.29, Old No.31 & 32, Anjugam Nagar, 1st Street, Jafferkhanpet (Opp. Kasi Theatre), Ashok Nagar",
                            addressLocality: "Chennai",
                            addressRegion: "Tamil Nadu",
                            postalCode: "600083",
                            addressCountry: "IN",
                        },
                    }),
                }}
            />

            {/* ================= 5. BREADCRUMB SCHEMA ================= */}
            <Script
                id="breadcrumb-schema"
                type="application/ld+json"
                strategy="beforeInteractive"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "BreadcrumbList",
                        "@id": "https://www.itfixer.in/custom-pc-build#breadcrumb",
                        itemListElement: [
                            {
                                "@type": "ListItem",
                                position: 1,
                                name: "Home",
                                item: "https://www.itfixer.in/",
                            },
                            {
                                "@type": "ListItem",
                                position: 2,
                                name: "Custom PC Build in Chennai",
                                item: "https://www.itfixer.in/custom-pc-build",
                            },
                        ],
                    }),
                }}
            />

            {/* ================= UI ================= */}
            <CustomPcBuild />
        </>
    );
}