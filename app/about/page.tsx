"use client";

import Link from "next/link";
import { ArrowLeft, Download, User, Code, Palette, Briefcase } from "lucide-react";
import { LightRays } from "@/components/magicui/light-rays";
import { Particles } from "@/components/magicui/particles";
import { RainbowButton } from "@/components/magicui/rainbow-button";
import { AnimatedShinyText } from "@/components/magicui/animated-shiny-text";
import { cn } from "@/lib/utils";

const designSkills = [
    "Figma", "Adobe XD", "Canva", "Prototyping", "Wireframing", "User Research", "UI Design",
];

const techSkills = [
    "HTML & CSS", "SQL", "Python", "Excel", "Power BI", "Data Mining", "Data Visualization", "React", "Next.js",
];

const experience = [
    {
        role: "UI/UX Designer",
        company: "Freelance",
        period: "2023 - Present",
        description: "Designing user-centric interfaces for various clients, focusing on e-commerce and dashboard solutions."
    },
    {
        role: "Software Engineer Intern",
        company: "Tech Solutions",
        period: "2022 - 2023",
        description: "Developed and maintained web applications using React and Next.js, collaborating with design teams."
    }
];

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-background relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 z-0">
                <Particles
                    className="absolute inset-0"
                    quantity={60}
                    staticity={70}
                    ease={30}
                    color="#3b82f6"
                    refresh
                />
                <LightRays
                    className="absolute inset-0 opacity-20"
                    count={6}
                    color="rgba(59, 130, 246, 0.1)"
                    blur={100}
                    speed={4}
                    length="100vh"
                />
            </div>

            <div className="max-w-6xl mx-auto px-6 py-12 md:py-24 relative z-10">
                <Link href="/" className="group inline-flex items-center text-muted-foreground hover:text-foreground mb-12 transition-colors">
                    <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
                    Back to Home
                </Link>

                <div className="grid lg:grid-cols-[1fr_1.5fr] gap-16 items-start">
                    {/* Left Column: Profile & Info */}
                    <div className="space-y-10">
                        <div className="relative group">
                            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-blue-600 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                            <div className="relative aspect-square rounded-3xl bg-neutral-100 dark:bg-neutral-900 overflow-hidden border border-black/5 dark:border-white/5">
                                <img
                                    src="/profile-new.jpg"
                                    alt="Yazdani Nizami"
                                    className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                                />
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/40 dark:bg-neutral-900/40 backdrop-blur-md border border-black/5 dark:border-white/5">
                                <div className="p-3 rounded-xl bg-primary/10 text-primary">
                                    <Briefcase className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Experience</p>
                                    <p className="font-semibold">2+ Years Designing</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/40 dark:bg-neutral-900/40 backdrop-blur-md border border-black/5 dark:border-white/5">
                                <div className="p-3 rounded-xl bg-primary/10 text-primary">
                                    <User className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Education</p>
                                    <p className="font-semibold">B.Tech in CS</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Content */}
                    <div className="space-y-12">
                        <div className="space-y-6">
                            <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full border border-black/5 bg-neutral-100/50 backdrop-blur-sm dark:border-white/5 dark:bg-neutral-900/50">
                                <AnimatedShinyText className="text-sm font-medium">
                                    ✨ Get to know me
                                </AnimatedShinyText>
                            </div>
                            <h1 className="text-5xl md:text-7xl font-bold font-outfit tracking-tight">
                                Passionate about <span className="text-primary">Design</span> & <span className="text-primary">Code</span>
                            </h1>
                            <div className="prose prose-lg prose-neutral dark:prose-invert max-w-none">
                                <p className="text-xl text-muted-foreground leading-relaxed">
                                    I'm <span className="text-foreground font-semibold">Yazdani Nizami</span>, a UI/UX Designer and Software Engineer who loves building products that are as functional as they are beautiful.
                                </p>
                                <p className="text-muted-foreground leading-relaxed">
                                    With a strong foundation in both design principles and technical implementation, I bridge the gap between how a product looks and how it works. My goal is to create seamless digital experiences that solve real problems.
                                </p>
                            </div>
                        </div>

                        {/* Skills Section */}
                        <div className="space-y-8">
                            <h2 className="text-3xl font-bold font-outfit">Skills & Expertise</h2>
                            <div className="grid md:grid-cols-2 gap-8">
                                <div className="space-y-4">
                                    <div className="flex items-center gap-2 text-primary">
                                        <Palette className="w-5 h-5" />
                                        <h3 className="font-bold uppercase tracking-widest text-sm">Design</h3>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {designSkills.map((skill) => (
                                            <span key={skill} className="px-4 py-2 rounded-xl bg-white/50 dark:bg-neutral-800/50 border border-black/5 dark:border-white/5 text-sm font-medium backdrop-blur-sm">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <div className="flex items-center gap-2 text-primary">
                                        <Code className="w-5 h-5" />
                                        <h3 className="font-bold uppercase tracking-widest text-sm">Technical</h3>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {techSkills.map((skill) => (
                                            <span key={skill} className="px-4 py-2 rounded-xl bg-white/50 dark:bg-neutral-800/50 border border-black/5 dark:border-white/5 text-sm font-medium backdrop-blur-sm">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* CTA */}
                        <div className="pt-8 flex flex-col sm:flex-row gap-6">
                            <a href="/YAZDANI UIUX resume.pdf" download className="flex-1 sm:flex-none">
                                <RainbowButton className="w-full sm:w-auto px-8">
                                    <Download className="mr-2 h-4 w-4" /> Download Resume
                                </RainbowButton>
                            </a>
                            <Link href="/contact" className="flex-1 sm:flex-none">
                                <button className="w-full sm:w-auto h-11 px-8 font-medium rounded-xl border border-black/10 dark:border-white/10 hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors">
                                    Let's Talk
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
