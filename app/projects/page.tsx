"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, X } from "lucide-react";
import { LightRays } from "@/components/magicui/light-rays";
import { useState } from "react";

const projects = [
    {
        title: "CryptoVault Pro",
        category: "Web Application",
        description: "Real-time crypto analytics platform featuring whale tracking, market heatmaps, and AI-driven sentiment analysis.",
        tags: ["JavaScript", "Chart.js", "API Integration"],
        color: "bg-cyan-100 text-cyan-900",
        pageUrl: "/crypto-analytics/index.html",
        status: "New",
        image: "https://images.unsplash.com/photo-1605792657660-596af9009e82?q=80&w=800&auto=format&fit=crop"
    },
    {
        title: "Food Delivery App",
        category: "Mobile UI",
        description: "User-friendly food delivery interface with real-time tracking and intuitive navigation.",
        tags: ["Figma", "Mobile App"],
        color: "bg-orange-100 text-orange-900",
        pageUrl: "/projects/food-delivery",
        image: "/food-north-indian.png"
    },
    {
        title: "Fashion E-commerce",
        category: "Website UI",
        description: "A modern, high-end fashion retail interface with seamless checkout flow.",
        tags: ["Figma", "UI Design", "E-commerce"],
        color: "bg-rose-100 text-rose-900",
        image: "/fashion-preview.png",
        figmaUrl: "https://www.figma.com/proto/xWFaDDIyLgk5EMedWPfmBa/Street-fashion-Website?node-id=2015-11&t=RKjiJ2RiPcEpcOVy-1&scaling=min-zoom&content-scaling=fixed&page-id=2015%3A10&starting-point-node-id=2015%3A11&embed-host=share"
    },
    {
        title: "Luxury Jewellery",
        category: "Website UI",
        description: "Elegant and minimal design for a luxury jewellery brand focusing on visual storytelling.",
        tags: ["Adobe XD", "Prototyping"],
        color: "bg-amber-100 text-amber-900",
        image: "/jewellery-preview.png",
        pageUrl: "/projects/luxury-jewellery"
    },
    {
        title: "Analytics Dashboard",
        category: "Dashboard UI",
        description: "Comprehensive data visualization dashboard for business intelligence.",
        tags: ["Figma", "Data Viz", "SaaS"],
        color: "bg-teal-100 text-teal-900",
        pageUrl: "/projects/analytics-dashboard",
        status: "Work in Progress",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop"
    },
    {
        title: "OCR & NLP Tool",
        category: "Mobile App Flow",
        description: "Complex flow design for an optical character recognition and natural language processing tool.",
        tags: ["Mobile Flow", "UX Research"],
        color: "bg-purple-100 text-purple-900",
        pageUrl: "/projects/ocr-nlp-tool",
        status: "Work in Progress",
        image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=800&auto=format&fit=crop"
    }
];

export default function ProjectsPage() {
    const router = useRouter();
    const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

    const handleProjectClick = (project: typeof projects[0]) => {
        if (project.pageUrl) {
            if (project.pageUrl.endsWith('.html')) {
                window.location.href = project.pageUrl;
            } else {
                router.push(project.pageUrl);
            }
        } else if (project.figmaUrl) {
            setSelectedProject(project);
        }
    };

    return (
        <div className="min-h-screen p-8 md:p-24 relative overflow-hidden">
            <LightRays
                className="absolute inset-0 z-0"
                count={10}
                color="rgba(120, 180, 255, 0.3)"
                blur={50}
                speed={12}
                length="80vh"
            />
            <div className="max-w-6xl mx-auto relative z-10">
                <div className="mb-12">
                    <Link href="/" className="inline-flex items-center text-muted-foreground hover:text-primary mb-6 transition-colors">
                        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
                    </Link>
                    <h1 className="text-4xl font-bold font-outfit mb-4">Selected Works</h1>
                    <p className="text-muted-foreground max-w-2xl">
                        A collection of projects highlighting my expertise in UI/UX design across various industries.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            onClick={() => (project.pageUrl || project.figmaUrl) && handleProjectClick(project)}
                            className={`group relative overflow-hidden rounded-xl border bg-card text-card-foreground shadow transition-all hover:shadow-lg ${(project.pageUrl || project.figmaUrl) ? 'cursor-pointer' : ''}`}
                        >
                            <div className={`h-48 w-full ${project.color} flex items-center justify-center relative overflow-hidden`}>
                                {project.image ? (
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <span className="font-outfit font-bold text-2xl opacity-20">{project.category}</span>
                                )}
                            </div>
                            <div className="p-6">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-xs font-medium px-2 py-1 rounded-full bg-secondary text-secondary-foreground">
                                        {project.category}
                                    </span>
                                    {(project.pageUrl || project.figmaUrl) && (
                                        <div className="flex items-center gap-2">
                                            {project.status && (
                                                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-yellow-100 text-yellow-700 border border-yellow-200">
                                                    {project.status}
                                                </span>
                                            )}
                                            <span className="text-xs text-primary font-medium">Click to view →</span>
                                        </div>
                                    )}
                                </div>
                                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                                    {project.description}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map((tag, i) => (
                                        <span key={i} className="text-xs text-muted-foreground bg-secondary/50 px-2 py-1 rounded">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Modal for Figma Prototype */}
            {selectedProject && selectedProject.figmaUrl && (
                <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setSelectedProject(null)}>
                    <div className="relative w-full h-full max-w-7xl max-h-[90vh] bg-white rounded-lg overflow-hidden" onClick={(e) => e.stopPropagation()}>
                        <div className="absolute top-4 right-4 z-10">
                            <button
                                onClick={() => setSelectedProject(null)}
                                className="bg-black/50 hover:bg-black/70 text-white rounded-full p-2 transition-colors"
                            >
                                <X className="w-6 h-6" />
                            </button>
                        </div>
                        <iframe
                            src={selectedProject.figmaUrl}
                            className="w-full h-full"
                            allowFullScreen
                        />
                    </div>
                </div>
            )}
        </div>
    );
}
