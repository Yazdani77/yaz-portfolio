"use client";

import Link from "next/link";
import { ArrowLeft, Mail, MapPin, Phone, Send } from "lucide-react";
import { RainbowButton } from "@/components/magicui/rainbow-button";
import { LightRays } from "@/components/magicui/light-rays";
import { Particles } from "@/components/magicui/particles";
import { AnimatedShinyText } from "@/components/magicui/animated-shiny-text";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const { name, email, subject, message } = formData;

        const mailtoLink = `mailto:yazdaninizami77@gmail.com?subject=${encodeURIComponent(subject || "Portfolio Inquiry")}&body=${encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
        )}`;

        window.location.href = mailtoLink;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.id]: e.target.value
        });
    };

    return (
        <div className="min-h-screen bg-background relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 z-0">
                <Particles
                    className="absolute inset-0"
                    quantity={50}
                    staticity={80}
                    ease={20}
                    color="#3b82f6"
                    refresh
                />
                <LightRays
                    className="absolute inset-0 opacity-20"
                    count={5}
                    color="rgba(59, 130, 246, 0.1)"
                    blur={120}
                    speed={3}
                    length="100vh"
                />
            </div>

            <div className="max-w-5xl mx-auto px-6 py-12 md:py-24 relative z-10">
                <Link href="/" className="group inline-flex items-center text-muted-foreground hover:text-foreground mb-12 transition-colors">
                    <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
                    Back to Home
                </Link>

                <div className="grid lg:grid-cols-[1fr_1.5fr] gap-16">
                    {/* Left Column: Info */}
                    <div className="space-y-12">
                        <div className="space-y-6">
                            <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full border border-black/5 bg-neutral-100/50 backdrop-blur-sm dark:border-white/5 dark:bg-neutral-900/50">
                                <AnimatedShinyText className="text-sm font-medium">
                                    👋 Let's Connect
                                </AnimatedShinyText>
                            </div>
                            <h1 className="text-5xl md:text-7xl font-bold font-outfit tracking-tight">
                                Have a <span className="text-primary">Project?</span>
                            </h1>
                            <p className="text-xl text-muted-foreground leading-relaxed font-inter">
                                I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
                            </p>
                        </div>

                        <div className="space-y-6">
                            <div className="flex items-center gap-6 p-6 rounded-3xl bg-white/40 dark:bg-neutral-900/40 backdrop-blur-md border border-black/5 dark:border-white/5 group transition-all hover:bg-white/60 dark:hover:bg-neutral-900/60">
                                <div className="p-4 rounded-2xl bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                                    <Mail className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">Email Me</p>
                                    <p className="font-semibold text-lg">yazdaninizami77@gmail.com</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-6 p-6 rounded-3xl bg-white/40 dark:bg-neutral-900/40 backdrop-blur-md border border-black/5 dark:border-white/5 group transition-all hover:bg-white/60 dark:hover:bg-neutral-900/60">
                                <div className="p-4 rounded-2xl bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                                    <Phone className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">Call Me</p>
                                    <p className="font-semibold text-lg">+91-7760603216</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-6 p-6 rounded-3xl bg-white/40 dark:bg-neutral-900/40 backdrop-blur-md border border-black/5 dark:border-white/5 group transition-all hover:bg-white/60 dark:hover:bg-neutral-900/60">
                                <div className="p-4 rounded-2xl bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">Location</p>
                                    <p className="font-semibold text-lg">Remote / Worldwide</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Form */}
                    <div className="relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-primary to-blue-600 rounded-[2rem] blur opacity-10 group-hover:opacity-20 transition duration-1000"></div>
                        <div className="relative bg-white/60 dark:bg-neutral-900/60 backdrop-blur-xl border border-black/5 dark:border-white/5 rounded-[2rem] p-8 md:p-12 shadow-2xl">
                            <form onSubmit={handleSubmit} className="space-y-8">
                                <div className="grid md:grid-cols-2 gap-8">
                                    <div className="space-y-3">
                                        <label htmlFor="name" className="text-sm font-bold uppercase tracking-widest text-muted-foreground ml-1">Your Name</label>
                                        <input
                                            type="text"
                                            id="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            className="w-full h-14 rounded-2xl bg-neutral-100/50 dark:bg-neutral-800/50 border border-black/5 dark:border-white/5 px-6 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                                            placeholder="John Doe"
                                            required
                                        />
                                    </div>
                                    <div className="space-y-3">
                                        <label htmlFor="email" className="text-sm font-bold uppercase tracking-widest text-muted-foreground ml-1">Email Address</label>
                                        <input
                                            type="email"
                                            id="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="w-full h-14 rounded-2xl bg-neutral-100/50 dark:bg-neutral-800/50 border border-black/5 dark:border-white/5 px-6 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                                            placeholder="john@example.com"
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <label htmlFor="subject" className="text-sm font-bold uppercase tracking-widest text-muted-foreground ml-1">Subject</label>
                                    <input
                                        type="text"
                                        id="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        className="w-full h-14 rounded-2xl bg-neutral-100/50 dark:bg-neutral-800/50 border border-black/5 dark:border-white/5 px-6 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                                        placeholder="Project Inquiry"
                                        required
                                    />
                                </div>
                                <div className="space-y-3">
                                    <label htmlFor="message" className="text-sm font-bold uppercase tracking-widest text-muted-foreground ml-1">Message</label>
                                    <textarea
                                        id="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        className="w-full min-h-[180px] rounded-2xl bg-neutral-100/50 dark:bg-neutral-800/50 border border-black/5 dark:border-white/5 p-6 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
                                        placeholder="Tell me about your project..."
                                        required
                                    ></textarea>
                                </div>
                                <RainbowButton className="w-full h-14 text-lg font-bold rounded-2xl">
                                    <Send className="w-5 h-5 mr-2" /> Send Message
                                </RainbowButton>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
