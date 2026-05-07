"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { LightRays } from "@/components/magicui/light-rays";
import { Particles } from "@/components/magicui/particles";
import Marquee from "@/components/magicui/marquee";
import { useState } from "react";
import { cn } from "@/lib/utils";

const projects = [
    {
        title: "CryptoVault Pro",
        category: "Web Application",
        description: "Real-time crypto analytics platform featuring whale tracking, market heatmaps, and AI-driven sentiment analysis.",
        tags: ["JavaScript", "Chart.js", "API Integration"],
        color: "from-cyan-500/20 to-blue-500/20",
        pageUrl: "/crypto-analytics/index.html",
        status: "New",
        image: "https://images.unsplash.com/photo-1605792657660-596af9009e82?q=80&w=800&auto=format&fit=crop"
    },
    {
        title: "Food Delivery App",
        category: "Mobile UI",
        description: "User-friendly food delivery interface with real-time tracking and intuitive navigation.",
        tags: ["Figma", "Mobile App"],
        color: "from-orange-500/20 to-red-500/20",
        pageUrl: "/projects/food-delivery",
        image: "/food-north-indian.png"
    },
    {
        title: "Fashion E-commerce",
        category: "Website UI",
        description: "A modern high-end fashion retail experience with cart, wishlist, product modals, and a live checkout flow.",
        tags: ["Next.js", "E-commerce", "Interactive"],
        color: "from-rose-500/20 to-pink-500/20",
        pageUrl: "/projects/fashion-ecommerce",
        status: "New",
        image: "https://images.unsplash.com/photo-1551854838-212c50b4c184?q=80&w=800&auto=format&fit=crop"
    },
    {
        title: "Luxury Jewellery",
        category: "Website UI",
        description: "Elegant jewellery store with product catalog, cart, detailed product pages, and a full billing flow.",
        tags: ["Next.js", "E-commerce", "Interactive"],
        color: "from-amber-500/20 to-yellow-500/20",
        image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800&auto=format&fit=crop",
        pageUrl: "/projects/luxury-jewellery"
    },
    {
        title: "Analytics Dashboard",
        category: "Dashboard UI",
        description: "Interactive business intelligence dashboard with animated charts, date range filtering, top pages, and live transaction table.",
        tags: ["Next.js", "Data Viz", "Interactive"],
        color: "from-teal-500/20 to-emerald-500/20",
        pageUrl: "/projects/analytics-dashboard",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop"
    },
    {
        title: "OCR & NLP Tool",
        category: "Mobile App Flow",
        description: "Live interactive demo for an AI-powered OCR app — scan documents, extract text, translate to 100+ languages, and detect entities.",
        tags: ["Next.js", "AI/NLP", "Interactive"],
        color: "from-purple-500/20 to-indigo-500/20",
        pageUrl: "/projects/ocr-nlp-tool",
        image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=800&auto=format&fit=crop"
    }
];

const skills = [
    "Figma", "Adobe XD", "Canva", "HTML5", "CSS3", "JavaScript", "React", "Next.js", "Tailwind CSS", "SQL", "Excel", "Power BI"
];

export default function ProjectsPage() {
    const router = useRouter();

    const handleProjectClick = (project: typeof projects[0]) => {
        if (project.pageUrl) {
            if (project.pageUrl.endsWith('.html')) {
                window.location.href = project.pageUrl;
            } else {
                router.push(project.pageUrl);
            }
        }
    };

    return (
        <div className="min-h-screen bg-background relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 z-0">
                <Particles
                    className="absolute inset-0"
                    quantity={80}
                    staticity={60}
                    ease={40}
                    color="#3b82f6"
                    refresh
                />
                <LightRays
                    className="absolute inset-0 opacity-30"
                    count={8}
                    color="rgba(59, 130, 246, 0.15)"
                    blur={80}
                    speed={6}
                    length="100vh"
                />
            </div>

            <div className="max-w-7xl mx-auto px-6 py-12 md:py-24 relative z-10">
                {/* Header */}
                <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
                    <div className="space-y-4">
                        <Link href="/" className="group inline-flex items-center text-muted-foreground hover:text-foreground transition-colors">
                            <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
                            Back to Home
                        </Link>
                        <h1 className="text-5xl md:text-7xl font-bold font-outfit tracking-tight">
                            Selected <span className="text-primary">Works</span>
                        </h1>
                        <p className="text-lg text-muted-foreground max-w-2xl font-inter leading-relaxed">
                            A curated selection of digital experiences, focusing on user-centric design and technical excellence.
                        </p>
                    </div>
                </div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            onClick={() => project.pageUrl && handleProjectClick(project)}
                            className={cn(
                                "group relative flex flex-col h-full rounded-3xl border border-black/5 dark:border-white/5",
                                "bg-white/40 dark:bg-neutral-900/40 backdrop-blur-md",
                                "transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-primary/10",
                                project.pageUrl ? 'cursor-pointer' : ''
                            )}
                        >
                            {/* Image Container */}
                            <div className={cn(
                                "relative h-64 w-full overflow-hidden rounded-t-3xl bg-gradient-to-br",
                                project.color
                            )}>
                                {project.image ? (
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center">
                                        <span className="font-outfit font-bold text-3xl opacity-20">{project.category}</span>
                                    </div>
                                )}

                                {/* Overlay on Hover */}
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                    <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-full p-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                        <ExternalLink className="w-6 h-6 text-white" />
                                    </div>
                                </div>

                                {project.status && (
                                    <div className="absolute top-4 right-4 z-10">
                                        <span className="text-[10px] font-bold px-3 py-1 rounded-full bg-primary/90 text-primary-foreground backdrop-blur-sm">
                                            {project.status}
                                        </span>
                                    </div>
                                )}
                            </div>

                            {/* Content */}
                            <div className="p-8 flex flex-col flex-grow">
                                <div className="flex items-center gap-2 mb-4">
                                    <span className="text-[10px] uppercase tracking-widest font-bold text-primary/60">
                                        {project.category}
                                    </span>
                                </div>
                                <h3 className="text-2xl font-bold mb-3 font-outfit group-hover:text-primary transition-colors">
                                    {project.title}
                                </h3>
                                <p className="text-muted-foreground text-sm mb-6 line-clamp-3 font-inter leading-relaxed">
                                    {project.description}
                                </p>

                                <div className="mt-auto pt-4 flex flex-wrap gap-2">
                                    {project.tags.map((tag, i) => (
                                        <span key={i} className="text-[10px] font-medium text-muted-foreground bg-neutral-100 dark:bg-neutral-800 px-3 py-1 rounded-full">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Skills Marquee */}
                <div className="mt-32 pt-12 border-t border-black/5 dark:border-white/5">
                    <h2 className="text-2xl font-bold font-outfit mb-8 text-center opacity-50">Tools & Technologies</h2>
                    <Marquee className="py-4" pauseOnHover>
                        {skills.map((skill, i) => (
                            <div key={i} className="mx-8 flex items-center gap-2 text-xl font-medium text-muted-foreground hover:text-primary transition-colors cursor-default">
                                <span className="w-2 h-2 rounded-full bg-primary/40" />
                                {skill}
                            </div>
                        ))}
                    </Marquee>
                </div>
            </div>

        </div>
    );
}
