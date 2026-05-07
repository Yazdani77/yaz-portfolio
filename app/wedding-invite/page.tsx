"use client";

import React, { useState, useEffect } from 'react';
import { Playfair_Display, Inter, Great_Vibes } from 'next/font/google';
import { Calendar, MapPin, Heart, Share2 } from 'lucide-react';
import { AnimatedShinyText } from '@/components/magicui/animated-shiny-text';
import { cn } from '@/lib/utils';
import Link from 'next/link';

const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const greatVibes = Great_Vibes({ weight: '400', subsets: ['latin'], variable: '--font-great-vibes' });

function Countdown() {
    const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

    useEffect(() => {
        const targetDate = new Date('2026-02-01T19:30:00');

        const interval = setInterval(() => {
            const now = new Date();
            const difference = targetDate.getTime() - now.getTime();

            if (difference > 0) {
                setTimeLeft({
                    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
                    minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
                    seconds: Math.floor((difference % (1000 * 60)) / 1000),
                });
            } else {
                setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
                clearInterval(interval);
            }
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex flex-wrap justify-center gap-4 md:gap-8 mt-8 font-serif text-[#fcf6e3]">
            {Object.entries(timeLeft).map(([unit, value]) => (
                <div key={unit} className="flex flex-col items-center bg-[#145c46]/50 p-3 rounded-lg border border-[#d4af37]/30 min-w-[80px]">
                    <span className="text-2xl md:text-4xl font-bold">{value}</span>
                    <span className="text-xs md:text-sm uppercase tracking-wider text-[#d4af37]">{unit}</span>
                </div>
            ))}
        </div>
    );
}

export default function WeddingInvite() {
    return (
        <main className={cn(
            "min-h-screen w-full bg-[#0f4c3a] text-[#d4af37] overflow-x-hidden",
            playfair.variable,
            inter.variable,
            greatVibes.variable
        )}>
            {/* Ornamental Border/Frame Effect */}
            <div className="fixed inset-0 pointer-events-none border-[16px] border-double border-[#d4af37]/20 z-50 rounded-3xl m-2 hidden md:block"></div>

            {/* Hero Section */}
            <section className="relative min-h-screen flex flex-col items-center justify-center p-6 text-center space-y-8">
                {/* Islamic Pattern Overlay (CSS based simple pattern) */}
                <div className="absolute inset-0 opacity-5 pointer-events-none"
                    style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #d4af37 1px, transparent 0)', backgroundSize: '40px 40px' }}>
                </div>

                <div className="z-10 animate-in fade-in slide-in-from-bottom-10 duration-1000 space-y-6 w-full max-w-4xl">
                    <div className="text-xl md:text-2xl font-arabic mb-4 opacity-90">
                        بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم
                    </div>

                    <p className="font-serif italic text-sm md:text-base tracking-widest uppercase opacity-80">
                        In The Name Of Allah, the Most Beneficent and The Most Merciful
                    </p>

                    <div className="h-px w-32 bg-[#d4af37]/50 mx-auto my-6"></div>

                    <p className="font-sans text-sm md:text-base tracking-wide leading-relaxed max-w-lg mx-auto text-[#e8d5a0]">
                        Together with our families, <br />
                        We cordially invite you to partake in the wedding ceremony of
                    </p>

                    <div className="py-8 space-y-4">
                        <h1 className="font-great-vibes text-5xl md:text-7xl lg:text-8xl leading-tight text-[#fcf6e3] drop-shadow-lg">
                            Sha Sirajuddin <br />
                            <span className="text-3xl md:text-5xl text-[#d4af37]">&</span> <br />
                            Shaistha Mehdi
                        </h1>
                    </div>

                    <div className="flex justify-center items-center gap-2 text-[#e8d5a0] animate-pulse">
                        <Heart className="w-4 h-4 fill-current" />
                        <span className="text-sm tracking-widest uppercase">Save The Dates</span>
                        <Heart className="w-4 h-4 fill-current" />
                    </div>

                    <Countdown />
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
                    <div className="w-6 h-10 border-2 border-[#d4af37]/30 rounded-full flex justify-center pt-2">
                        <div className="w-1 h-2 bg-[#d4af37] rounded-full"></div>
                    </div>
                </div>
            </section>

            {/* Events Section */}
            <section className="py-20 px-4 md:px-10 max-w-4xl mx-auto space-y-16">

                {/* Nikkah Card */}
                <div className="group relative bg-[#145c46] border border-[#d4af37]/20 rounded-2xl p-8 md:p-12 shadow-2xl hover:shadow-[#d4af37]/10 transition-all duration-500 hover:-translate-y-1">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#0f4c3a] px-6 py-2 border border-[#d4af37]/30 rounded-full">
                        <span className="font-serif text-xl tracking-widest text-[#fcf6e3]">NIKKAH</span>
                    </div>

                    <div className="flex flex-col md:flex-row items-center justify-between gap-8 mt-4">
                        <div className="text-center md:text-left space-y-2">
                            <div className="flex items-center justify-center md:justify-start gap-2 text-[#e8d5a0]">
                                <Calendar className="w-5 h-5" />
                                <span className="font-sans font-medium">February 1st, 2026</span>
                            </div>
                            <div className="text-4xl font-serif text-[#fcf6e3]">Sunday</div>
                            <div className="text-[#d4af37] font-medium">at 7:30 PM</div>
                        </div>

                        <div className="h-px w-full md:w-px md:h-24 bg-[#d4af37]/20"></div>

                        <div className="text-center md:text-right space-y-2">
                            <div className="flex items-center justify-center md:justify-end gap-2 text-[#e8d5a0]">
                                <MapPin className="w-5 h-5" />
                                <span className="font-sans font-medium">Dastagir Function Hall</span>
                            </div>
                            <p className="text-sm text-[#e8d5a0]/80">Rajiv Nagar, Mysore</p>
                            <button className="mt-4 px-6 py-2 bg-[#d4af37] text-[#0f4c3a] text-sm font-bold tracking-wide rounded-full hover:bg-[#fcf6e3] transition-colors">
                                Get Directions
                            </button>
                        </div>
                    </div>
                </div>

                {/* Valima Card */}
                <div className="group relative bg-[#145c46] border border-[#d4af37]/20 rounded-2xl p-8 md:p-12 shadow-2xl hover:shadow-[#d4af37]/10 transition-all duration-500 hover:-translate-y-1">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#0f4c3a] px-6 py-2 border border-[#d4af37]/30 rounded-full">
                        <span className="font-serif text-xl tracking-widest text-[#fcf6e3]">VALIMA</span>
                    </div>

                    <div className="flex flex-col md:flex-row items-center justify-between gap-8 mt-4">
                        <div className="text-center md:text-left space-y-2">
                            <div className="flex items-center justify-center md:justify-start gap-2 text-[#e8d5a0]">
                                <Calendar className="w-5 h-5" />
                                <span className="font-sans font-medium">February 2nd, 2026</span>
                            </div>
                            <div className="text-4xl font-serif text-[#fcf6e3]">Monday</div>
                            <div className="text-[#d4af37] font-medium">at 7:30 PM</div>
                        </div>

                        <div className="h-px w-full md:w-px md:h-24 bg-[#d4af37]/20"></div>

                        <div className="text-center md:text-right space-y-2">
                            <div className="flex items-center justify-center md:justify-end gap-2 text-[#e8d5a0]">
                                <MapPin className="w-5 h-5" />
                                <span className="font-sans font-medium">Farah Function Hall</span>
                            </div>
                            <p className="text-sm text-[#e8d5a0]/80">Channapatna</p>
                            <button className="mt-4 px-6 py-2 bg-[#d4af37] text-[#0f4c3a] text-sm font-bold tracking-wide rounded-full hover:bg-[#fcf6e3] transition-colors">
                                Get Directions
                            </button>
                        </div>
                    </div>
                </div>

            </section>

            {/* Footer / RSVP */}
            <footer className="py-12 text-center space-y-6 bg-[#0a3528]">
                <div className="flex justify-center items-center gap-4">
                    <div className="h-px w-12 bg-[#d4af37]/30"></div>
                    <Heart className="w-5 h-5 text-[#d4af37]" />
                    <div className="h-px w-12 bg-[#d4af37]/30"></div>
                </div>
                <p className="font-serif text-[#e8d5a0] text-lg">We look forward to celebrating with you!</p>

                <div className="flex justify-center gap-4 pt-4">
                    <button className="flex items-center gap-2 px-6 py-3 border border-[#d4af37]/50 rounded-full text-[#d4af37] hover:bg-[#d4af37] hover:text-[#0f4c3a] transition-all">
                        <Share2 className="w-4 h-4" />
                        <span>Share Invitation</span>
                    </button>
                </div>

                <p className="text-xs text-[#e8d5a0]/40 mt-12 font-sans">
                    Designed with ❤️ by Yazdani
                </p>
            </footer>
        </main>
    );
}
