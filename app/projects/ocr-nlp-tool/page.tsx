"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
    ArrowLeft,
    ScanLine,
    Languages,
    FileText,
    Share2,
    Camera,
    Zap,
    CheckCircle2,
    Smartphone,
    Download,
    ChevronRight,
    Search
} from "lucide-react";
import { motion } from "framer-motion";

export default function OCRToolPage() {
    const [isScanning, setIsScanning] = useState(true);

    return (
        <div className="min-h-screen bg-slate-50 font-sans selection:bg-blue-500/30">
            {/* Navigation */}
            <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-slate-200">
                <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                    <Link href="/projects" className="flex items-center gap-2 text-slate-600 hover:text-blue-600 transition-colors group">
                        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                        <span className="font-medium">Back to Projects</span>
                    </Link>
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                            <ScanLine className="w-5 h-5 text-white" />
                        </div>
                        <span className="font-bold text-xl text-slate-900">Scan<span className="text-blue-600">Lens</span></span>
                    </div>
                    <button className="hidden md:flex items-center gap-2 px-5 py-2.5 bg-slate-900 text-white rounded-full font-medium hover:bg-slate-800 transition-colors">
                        Download App
                    </button>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="pt-32 pb-20 px-6 overflow-hidden">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-xl"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full font-medium text-sm mb-6">
                            <Zap className="w-4 h-4 fill-blue-700" />
                            <span>AI-Powered Text Recognition</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-bold text-slate-900 leading-tight mb-6">
                            Turn the Physical <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-violet-600">
                                into Digital
                            </span>
                        </h1>
                        <p className="text-xl text-slate-600 mb-8 leading-relaxed">
                            Instantly extract text from images, translate between 100+ languages, and digitize your documents with 99% accuracy using our advanced NLP engine.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <button className="px-8 py-4 bg-blue-600 text-white rounded-full font-bold text-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/25 flex items-center justify-center gap-2">
                                <Download className="w-5 h-5" />
                                Get Started
                            </button>
                            <button className="px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-full font-bold text-lg hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
                                Watch Demo
                                <div className="w-6 h-6 bg-slate-100 rounded-full flex items-center justify-center">
                                    <ChevronRight className="w-4 h-4" />
                                </div>
                            </button>
                        </div>
                        <div className="mt-10 flex items-center gap-6 text-sm text-slate-500 font-medium">
                            <div className="flex items-center gap-2">
                                <CheckCircle2 className="w-5 h-5 text-green-500" />
                                <span>99% Accuracy</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <CheckCircle2 className="w-5 h-5 text-green-500" />
                                <span>100+ Languages</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <CheckCircle2 className="w-5 h-5 text-green-500" />
                                <span>Offline Mode</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Interactive Phone Demo */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative flex justify-center"
                    >
                        {/* Decorative Circles */}
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div className="w-[500px] h-[500px] bg-blue-100/50 rounded-full blur-3xl animate-pulse" />
                            <div className="absolute w-[300px] h-[300px] bg-violet-100/50 rounded-full blur-3xl animate-pulse delay-700" />
                        </div>

                        {/* Phone Mockup */}
                        <div className="relative w-[320px] h-[640px] bg-slate-900 rounded-[3rem] border-8 border-slate-900 shadow-2xl overflow-hidden z-10">
                            {/* Dynamic Island */}
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-black rounded-b-2xl z-20" />

                            {/* App UI */}
                            <div className="w-full h-full bg-slate-50 flex flex-col relative">
                                {/* Camera View */}
                                <div className="flex-1 relative overflow-hidden bg-slate-200">
                                    <img
                                        src="https://images.unsplash.com/photo-1555601568-c99daf68655f?q=80&w=1000&auto=format&fit=crop"
                                        alt="Document"
                                        className="w-full h-full object-cover opacity-80"
                                    />

                                    {/* Scanning Overlay */}
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-64 h-40 border-2 border-white/50 rounded-lg relative">
                                            <div className="absolute top-0 left-0 w-4 h-4 border-t-4 border-l-4 border-blue-500 -mt-1 -ml-1" />
                                            <div className="absolute top-0 right-0 w-4 h-4 border-t-4 border-r-4 border-blue-500 -mt-1 -mr-1" />
                                            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-4 border-l-4 border-blue-500 -mb-1 -ml-1" />
                                            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-4 border-r-4 border-blue-500 -mb-1 -mr-1" />

                                            {/* Scanning Line */}
                                            <motion.div
                                                animate={{ top: ["0%", "100%", "0%"] }}
                                                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                                                className="absolute left-0 w-full h-0.5 bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,1)]"
                                            />
                                        </div>
                                    </div>

                                    {/* Detected Text Bubbles */}
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: 1, duration: 0.5 }}
                                        className="absolute top-1/3 left-8 bg-white/90 backdrop-blur px-3 py-1 rounded-lg text-xs font-medium text-slate-800 shadow-lg"
                                    >
                                        Invoice #2024
                                    </motion.div>
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: 1.2, duration: 0.5 }}
                                        className="absolute bottom-1/3 right-8 bg-white/90 backdrop-blur px-3 py-1 rounded-lg text-xs font-medium text-slate-800 shadow-lg"
                                    >
                                        $450.00
                                    </motion.div>
                                </div>

                                {/* Bottom Controls */}
                                <div className="h-48 bg-white rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.1)] p-6 relative z-20">
                                    <div className="w-12 h-1 bg-slate-200 rounded-full mx-auto mb-6" />
                                    <div className="flex justify-between items-center mb-6">
                                        <div className="flex flex-col items-center gap-1 text-blue-600">
                                            <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
                                                <FileText className="w-5 h-5" />
                                            </div>
                                            <span className="text-[10px] font-medium">Text</span>
                                        </div>
                                        <div className="flex flex-col items-center gap-1 text-slate-400">
                                            <div className="w-10 h-10 rounded-full flex items-center justify-center">
                                                <Languages className="w-5 h-5" />
                                            </div>
                                            <span className="text-[10px] font-medium">Translate</span>
                                        </div>
                                        <div className="flex flex-col items-center gap-1 text-slate-400">
                                            <div className="w-10 h-10 rounded-full flex items-center justify-center">
                                                <Search className="w-5 h-5" />
                                            </div>
                                            <span className="text-[10px] font-medium">Search</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-center gap-8">
                                        <button className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
                                            <Languages className="w-5 h-5" />
                                        </button>
                                        <button className="w-16 h-16 rounded-full bg-blue-600 border-4 border-blue-100 flex items-center justify-center shadow-lg shadow-blue-600/30">
                                            <Camera className="w-8 h-8 text-white" />
                                        </button>
                                        <button className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
                                            <Share2 className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Powerful Features</h2>
                        <p className="text-slate-600 max-w-2xl mx-auto">Everything you need to digitize your world, packed into one powerful app.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { icon: ScanLine, title: "Smart OCR", desc: "Instantly recognize text from any document, sign, or screen with high precision." },
                            { icon: Languages, title: "Live Translation", desc: "Translate detected text into over 100 languages in real-time using AR." },
                            { icon: FileText, title: "Format Preservation", desc: "Keep the original layout, fonts, and formatting of your scanned documents." },
                        ].map((feature, index) => (
                            <div key={index} className="p-8 bg-slate-50 rounded-2xl hover:bg-blue-50 transition-colors group">
                                <div className="w-14 h-14 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                    <feature.icon className="w-7 h-7 text-blue-600" />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* App Screens Showcase */}
            <section className="py-20 overflow-hidden">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex flex-col md:flex-row items-center justify-between mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900">App Interface</h2>
                        <div className="flex gap-2 mt-4 md:mt-0">
                            <button className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-50">
                                <ArrowLeft className="w-5 h-5 text-slate-600" />
                            </button>
                            <button className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-white">
                                <ChevronRight className="w-5 h-5" />
                            </button>
                        </div>
                    </div>

                    <div className="flex gap-8 overflow-x-auto pb-8 scrollbar-hide snap-x">
                        {[1, 2, 3, 4].map((item) => (
                            <div key={item} className="flex-none w-[280px] h-[560px] bg-slate-100 rounded-[2.5rem] border-4 border-white shadow-xl snap-center relative overflow-hidden group">
                                <div className="absolute inset-0 bg-slate-200 animate-pulse" />
                                <div className="absolute inset-0 flex items-center justify-center text-slate-400 font-medium">
                                    Screen {item}
                                </div>
                                {/* Overlay on hover */}
                                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <button className="px-6 py-2 bg-white rounded-full font-bold text-sm hover:scale-105 transition-transform">View Details</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-slate-900 text-white py-12">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                                <ScanLine className="w-5 h-5 text-white" />
                            </div>
                            <span className="font-bold text-xl">ScanLens</span>
                        </div>
                        <div className="flex gap-8 text-slate-400 text-sm">
                            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                            <a href="#" className="hover:text-white transition-colors">Contact Support</a>
                        </div>
                        <p className="text-slate-500 text-sm">© 2024 ScanLens App. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
