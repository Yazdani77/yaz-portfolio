"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
    ArrowLeft, ScanLine, Languages, FileText, Share2, Camera,
    Zap, CheckCircle2, Download, ChevronRight, Search, Copy,
    RefreshCw, X, Type, Sparkles
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const DEMO_TEXTS = [
    {
        label: "Invoice", icon: "🧾",
        raw: "INVOICE #INV-2025-0042\nDate: 06 May 2025\nBill To: Nexus Technologies Ltd.\nDescription: Software License Q2\nAmount Due: ₹48,000\nDue Date: 31 May 2025",
        translated: "FACTURE #INV-2025-0042\nDate : 06 mai 2025\nFacturé à : Nexus Technologies Ltd.\nDescription : Licence logicielle T2\nMontant dû : ₹48,000\nDate d'échéance : 31 mai 2025",
        entities: ["#INV-2025-0042", "Nexus Technologies", "₹48,000", "31 May 2025"],
    },
    {
        label: "Menu", icon: "🍽️",
        raw: "TODAY'S SPECIALS\nGrilled Chicken Tikka Masala — ₹450\nButter Naan (2 pcs) — ₹80\nMango Lassi — ₹120\nGulab Jamun — ₹90",
        translated: "SPECIALS DU JOUR\nPoulet grillé Tikka Masala — ₹450\nNaan au beurre (2 pcs) — ₹80\nLassi à la mangue — ₹120\nGulab Jamun — ₹90",
        entities: ["₹450", "₹80", "₹120", "₹90", "Tikka Masala"],
    },
    {
        label: "Sign", icon: "🚧",
        raw: "CAUTION\nWet Floor\nPlease Watch Your Step\nBuilding Management",
        translated: "ATTENTION\nSol Mouillé\nVeuillez Regarder Vos Pas\nGestion du Bâtiment",
        entities: ["CAUTION", "Building Management"],
    },
];

const FEATURES = [
    { icon: ScanLine, title: "Smart OCR", desc: "Recognize text from any document, sign, or screen with 99% accuracy." },
    { icon: Languages, title: "Live Translation", desc: "Translate detected text into 100+ languages using AR in real-time." },
    { icon: FileText, title: "Format Preservation", desc: "Keep the original layout, fonts, and formatting of your scanned docs." },
    { icon: Sparkles, title: "AI NLP Analysis", desc: "Extract key entities, dates, amounts, and insights from any text." },
    { icon: Share2, title: "Instant Share & Export", desc: "Export as PDF, DOCX, or plain text and share instantly." },
    { icon: Camera, title: "Batch Scanning", desc: "Scan multiple documents in a single session and organize automatically." },
];

export default function OCRToolPage() {
    const [activeDemo, setActiveDemo] = useState(0);
    const [scanning, setScanning] = useState(false);
    const [scanned, setScanned] = useState(false);
    const [translated, setTranslated] = useState(false);
    const [copied, setCopied] = useState(false);
    const [activeTab, setActiveTab] = useState<"raw" | "translated" | "entities">("raw");

    const demo = DEMO_TEXTS[activeDemo];

    const handleScan = () => {
        setScanned(false);
        setTranslated(false);
        setActiveTab("raw");
        setScanning(true);
        setTimeout(() => { setScanning(false); setScanned(true); }, 2000);
    };

    const handleTranslate = () => {
        setTranslated(true);
        setActiveTab("translated");
    };

    const handleCopy = () => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    const handleReset = () => {
        setScanned(false);
        setTranslated(false);
        setScanning(false);
        setActiveTab("raw");
    };

    return (
        <div className="min-h-screen bg-slate-50 font-sans">
            {/* Navigation */}
            <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-slate-200">
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    <Link href="/projects" className="flex items-center gap-2 text-slate-600 hover:text-blue-600 transition-colors group">
                        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                        <span className="font-medium text-sm">Back</span>
                    </Link>
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                            <ScanLine className="w-4 h-4 text-white" />
                        </div>
                        <span className="font-bold text-lg text-slate-900">Scan<span className="text-blue-600">Lens</span></span>
                    </div>
                    <button className="hidden md:flex items-center gap-2 px-5 py-2 bg-slate-900 text-white rounded-full text-sm font-medium hover:bg-slate-700 transition-colors">
                        <Download className="w-4 h-4" /> Download App
                    </button>
                </div>
            </nav>

            {/* Hero */}
            <section className="pt-28 pb-16 px-6 overflow-hidden">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Left Copy */}
                    <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-medium mb-6">
                            <Zap className="w-4 h-4 fill-blue-700" /> AI-Powered Text Recognition
                        </div>
                        <h1 className="text-5xl md:text-6xl font-bold text-slate-900 leading-tight mb-6">
                            Turn the Physical<br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-violet-600">into Digital</span>
                        </h1>
                        <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                            Instantly extract, translate, and analyze text from any image or document using our advanced AI engine — with 99% accuracy.
                        </p>
                        <div className="flex flex-wrap gap-4 mb-8">
                            {["99% Accuracy", "100+ Languages", "Offline Mode", "AI Entity Detection"].map(f => (
                                <div key={f} className="flex items-center gap-2 text-sm text-slate-700">
                                    <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" /> {f}
                                </div>
                            ))}
                        </div>
                        <div className="flex gap-3">
                            <button className="px-7 py-3.5 bg-blue-600 text-white rounded-full font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 flex items-center gap-2">
                                <Download className="w-4 h-4" /> Get Started Free
                            </button>
                            <button className="px-7 py-3.5 bg-white border border-slate-200 text-slate-700 rounded-full font-bold hover:bg-slate-50 transition-all flex items-center gap-2">
                                Watch Demo <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                    </motion.div>

                    {/* Right: Interactive Live Demo */}
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
                        <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">
                            {/* Demo Header */}
                            <div className="bg-slate-900 px-6 py-4 flex items-center justify-between">
                                <div className="flex gap-2">
                                    <div className="w-3 h-3 rounded-full bg-red-400" />
                                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                                    <div className="w-3 h-3 rounded-full bg-green-400" />
                                </div>
                                <span className="text-xs text-slate-400 font-mono">ScanLens Live Demo</span>
                                <button onClick={handleReset} className="text-slate-400 hover:text-white transition-colors">
                                    <RefreshCw className="w-4 h-4" />
                                </button>
                            </div>

                            {/* Select Document Type */}
                            <div className="px-6 pt-5 pb-3 border-b border-slate-100">
                                <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-3">Choose document type</p>
                                <div className="flex gap-2">
                                    {DEMO_TEXTS.map((d, i) => (
                                        <button key={i} onClick={() => { setActiveDemo(i); handleReset(); }}
                                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${activeDemo === i ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>
                                            {d.icon} {d.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Input Area */}
                            <div className="p-6 space-y-4">
                                <div className="bg-slate-50 rounded-2xl border border-slate-200 p-4 min-h-[120px] relative overflow-hidden">
                                    <div className="absolute top-3 right-3">
                                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Document Preview</span>
                                    </div>
                                    <div className="mt-4 font-mono text-sm text-slate-500 whitespace-pre leading-relaxed opacity-60">
                                        {demo.raw}
                                    </div>
                                    {/* Scanning animation overlay */}
                                    <AnimatePresence>
                                        {scanning && (
                                            <motion.div initial={{ top: 0 }} animate={{ top: "100%" }} transition={{ duration: 2, ease: "linear" }}
                                                className="absolute left-0 right-0 h-0.5 bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.9)]" />
                                        )}
                                    </AnimatePresence>
                                </div>

                                <button onClick={handleScan} disabled={scanning}
                                    className="w-full py-3 bg-gradient-to-r from-blue-600 to-violet-600 text-white rounded-xl font-bold hover:opacity-90 transition-all disabled:opacity-60 flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20">
                                    {scanning ? <>
                                        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }}>
                                            <RefreshCw className="w-4 h-4" />
                                        </motion.div> Scanning...
                                    </> : <><ScanLine className="w-4 h-4" /> Scan & Extract Text</>}
                                </button>

                                {/* Results */}
                                <AnimatePresence>
                                    {scanned && (
                                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                                            {/* Tabs */}
                                            <div className="flex gap-1 mb-3 bg-slate-100 p-1 rounded-xl">
                                                {(["raw", "translated", "entities"] as const).map(tab => (
                                                    <button key={tab} onClick={() => { setActiveTab(tab); if (tab === "translated") setTranslated(true); }}
                                                        className={`flex-1 py-1.5 text-xs font-bold rounded-lg capitalize transition-all ${activeTab === tab ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}>
                                                        {tab === "raw" ? "📋 Extracted" : tab === "translated" ? "🌐 Translated" : "🔍 Entities"}
                                                    </button>
                                                ))}
                                            </div>

                                            <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 text-sm font-mono text-slate-700 whitespace-pre leading-relaxed min-h-[100px]">
                                                {activeTab === "raw" && demo.raw}
                                                {activeTab === "translated" && demo.translated}
                                                {activeTab === "entities" && (
                                                    <div className="flex flex-wrap gap-2 font-sans">
                                                        {demo.entities.map((e, i) => (
                                                            <span key={i} className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold">{e}</span>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>

                                            <div className="flex gap-2 mt-3">
                                                <button onClick={handleCopy} className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-blue-600 font-medium transition-colors">
                                                    {copied ? <CheckCircle2 className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                                                    {copied ? "Copied!" : "Copy"}
                                                </button>
                                                <button onClick={handleTranslate} className="flex items-center gap-1.5 text-xs text-blue-600 hover:text-blue-700 font-bold transition-colors">
                                                    <Languages className="w-4 h-4" /> Translate to French
                                                </button>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-14">
                        <h2 className="text-4xl font-bold text-slate-900 mb-4">Powerful Features</h2>
                        <p className="text-slate-500 max-w-xl mx-auto">Everything you need to digitize your world, packed into one intelligent app.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {FEATURES.map((f, i) => (
                            <div key={i} className="p-8 bg-slate-50 rounded-2xl hover:bg-blue-50 hover:shadow-lg transition-all group cursor-pointer">
                                <div className="w-14 h-14 bg-white rounded-xl shadow-sm flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-blue-600 transition-all">
                                    <f.icon className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
                                </div>
                                <h3 className="text-lg font-bold text-slate-900 mb-2">{f.title}</h3>
                                <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats Bar */}
            <section className="bg-blue-600 py-14">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
                    {[
                        { value: "10M+", label: "Documents Scanned" },
                        { value: "99%", label: "OCR Accuracy" },
                        { value: "100+", label: "Languages" },
                        { value: "4.9★", label: "App Store Rating" },
                    ].map((s, i) => (
                        <div key={i}>
                            <p className="text-4xl font-black mb-1">{s.value}</p>
                            <p className="text-blue-200 text-sm font-medium">{s.label}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-slate-900 text-white py-10">
                <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                            <ScanLine className="w-4 h-4 text-white" />
                        </div>
                        <span className="font-bold text-lg">ScanLens</span>
                    </div>
                    <div className="flex gap-6 text-slate-400 text-sm">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-white transition-colors">Support</a>
                    </div>
                    <p className="text-slate-500 text-sm">© 2025 ScanLens · UI/UX by Yazdani Nizami</p>
                </div>
            </footer>
        </div>
    );
}
