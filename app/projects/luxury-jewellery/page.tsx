"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ShoppingCart, Heart, Search, Star, Diamond, Sparkles, Gem, Crown } from "lucide-react";
import { LightRays } from "@/components/magicui/light-rays";
import { useState } from "react";

const collections = [
    { name: "Rings", items: "45+ Designs", icon: "💍" },
    { name: "Necklaces", items: "38+ Designs", icon: "📿" },
    { name: "Earrings", items: "52+ Designs", icon: "✨" },
    { name: "Bracelets", items: "28+ Designs", icon: "🔗" },
];

const featuredProducts = [
    {
        name: "Interlocking Circles Necklace",
        price: "₹2,499",
        rating: 4.9,
        category: "Necklaces",
        collection: "Office Chic",
        image: "/jewelry-necklace-1.png",
        description: "Elegant interlocking design symbolizing connection"
    },
    {
        name: "Diamond Accent Bracelet",
        price: "₹3,299",
        rating: 4.8,
        category: "Bracelets",
        collection: "Office Chic",
        image: "/jewelry-bracelet-1.png",
        description: "Delicate chain with sparkling diamond accents"
    },
    {
        name: "Diamond Bangle",
        price: "₹4,999",
        rating: 4.9,
        category: "Bracelets",
        collection: "Office Chic",
        image: "/jewelry-bangle-1.png",
        description: "Classic bangle with continuous diamond setting"
    },
    {
        name: "Traditional Pendant Set",
        price: "₹2,899",
        rating: 4.7,
        category: "Necklaces",
        collection: "College Essentials",
        image: "/jewelry-set-1.jpg",
        description: "Beautiful traditional design with matching earrings"
    },
    {
        name: "Geometric Drop Set",
        price: "₹2,699",
        rating: 4.8,
        category: "Necklaces",
        collection: "Teen Favorites",
        image: "/jewelry-set-2.jpg",
        description: "Modern geometric pendant with matching earrings"
    },
];

const allProducts = [
    // Rings
    { name: "Minimalist Band Ring", price: "₹899", rating: 4.8, category: "Rings", collection: "College Essentials", image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800&auto=format&fit=crop" },
    { name: "Stackable Ring Set", price: "₹1,599", rating: 4.9, category: "Rings", collection: "Teen Favorites", image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=800&auto=format&fit=crop" },
    { name: "Pearl Accent Ring", price: "₹1,899", rating: 4.6, category: "Rings", collection: "Office Chic", image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop" },
    { name: "Geometric Ring", price: "₹1,099", rating: 4.8, category: "Rings", collection: "College Essentials", image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800&auto=format&fit=crop" },
    { name: "Delicate Midi Ring", price: "₹749", rating: 4.5, category: "Rings", collection: "Teen Favorites", image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=800&auto=format&fit=crop" },

    // Necklaces
    { name: "Simple Chain Necklace", price: "₹1,499", rating: 4.9, category: "Necklaces", collection: "College Essentials", image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=800&auto=format&fit=crop" },
    { name: "Pendant Necklace", price: "₹2,199", rating: 4.8, category: "Necklaces", collection: "Office Chic", image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=800&auto=format&fit=crop" },
    { name: "Layered Chain Set", price: "₹2,499", rating: 4.7, category: "Necklaces", collection: "Teen Favorites", image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop" },
    { name: "Bar Necklace", price: "₹1,799", rating: 4.6, category: "Necklaces", collection: "Office Chic", image: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=800&auto=format&fit=crop" },
    { name: "Choker Necklace", price: "₹1,299", rating: 4.8, category: "Necklaces", collection: "Teen Favorites", image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=800&auto=format&fit=crop" },
    { name: "Coin Pendant Chain", price: "₹1,899", rating: 4.7, category: "Necklaces", collection: "College Essentials", image: "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?q=80&w=800&auto=format&fit=crop" },

    // Earrings
    { name: "Stud Earrings", price: "₹699", rating: 4.9, category: "Earrings", collection: "College Essentials", image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop" },
    { name: "Drop Earrings", price: "₹1,499", rating: 4.7, category: "Earrings", collection: "Teen Favorites", image: "https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?q=80&w=800&auto=format&fit=crop" },
    { name: "Pearl Studs", price: "₹899", rating: 4.8, category: "Earrings", collection: "Office Chic", image: "https://images.unsplash.com/photo-1543294001-f7cd5d7fb516?q=80&w=800&auto=format&fit=crop" },
    { name: "Tiny Hoops", price: "₹799", rating: 4.6, category: "Earrings", collection: "College Essentials", image: "https://images.unsplash.com/photo-1615655406736-b37c4fabf923?q=80&w=800&auto=format&fit=crop" },

    // Bracelets
    { name: "Chain Bracelet", price: "₹1,299", rating: 4.7, category: "Bracelets", collection: "College Essentials", image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop" },
    { name: "Charm Bracelet", price: "₹1,599", rating: 4.9, category: "Bracelets", collection: "Teen Favorites", image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?q=80&w=800&auto=format&fit=crop" },
    { name: "Cuff Bracelet", price: "₹1,399", rating: 4.6, category: "Bracelets", collection: "Office Chic", image: "https://images.unsplash.com/photo-1611085583191-a3b181a88401?q=80&w=800&auto=format&fit=crop" },
    { name: "Beaded Bracelet", price: "₹999", rating: 4.7, category: "Bracelets", collection: "College Essentials", image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop" },
    { name: "Adjustable Chain Bracelet", price: "₹1,199", rating: 4.8, category: "Bracelets", collection: "Teen Favorites", image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=800&auto=format&fit=crop" },
];

const newCollections = [
    { name: "College Essentials", description: "Everyday minimal pieces", color: "from-blue-100 to-purple-100", icon: Sparkles },
    { name: "Office Chic", description: "Professional & elegant", color: "from-pink-100 to-rose-100", icon: Diamond },
    { name: "Teen Favorites", description: "Trendy & playful", color: "from-purple-100 to-pink-100", icon: Crown },
];

export default function LuxuryJewelleryPage() {
    const [selectedCategory, setSelectedCategory] = useState<string>("All");

    const filteredProducts = selectedCategory === "All"
        ? allProducts
        : allProducts.filter(p => p.category === selectedCategory);

    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 via-rose-50 to-purple-50 relative overflow-hidden font-serif">
            {/* Animated Background Blobs */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-amber-200/20 rounded-full blur-[100px] animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-rose-200/20 rounded-full blur-[100px] animate-pulse delay-1000" />
                <div className="absolute top-[40%] left-[40%] w-[20%] h-[20%] bg-purple-200/20 rounded-full blur-[80px] animate-pulse delay-500" />
            </div>

            <LightRays
                className="absolute inset-0 z-0 opacity-40"
                count={12}
                color="rgba(251, 191, 36, 0.2)"
                blur={80}
                speed={8}
                length="80vh"
            />

            <div className="relative z-10">
                {/* Header */}
                <header className="bg-white/70 backdrop-blur-xl border-b border-amber-100/50 sticky top-0 z-50 shadow-sm">
                    <div className="max-w-7xl mx-auto px-6 py-4">
                        <div className="flex items-center justify-between">
                            <Link href="/projects" className="flex items-center text-gray-600 hover:text-amber-600 transition-all duration-300 group font-sans">
                                <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" /> Back to Projects
                            </Link>
                            <div className="flex flex-col items-center">
                                <h1 className="text-3xl font-serif font-black bg-gradient-to-r from-amber-600 via-rose-600 to-purple-600 bg-clip-text text-transparent tracking-tight">
                                    LUNARIA
                                </h1>
                                <span className="text-[10px] tracking-[0.3em] text-gray-500 uppercase font-sans">By Yaz</span>
                            </div>
                            <div className="flex items-center gap-6">
                                <Search className="h-5 w-5 text-gray-600 cursor-pointer hover:text-amber-600 hover:scale-110 transition-all" />
                                <Heart className="h-5 w-5 text-gray-600 cursor-pointer hover:text-rose-500 hover:fill-rose-500 hover:scale-110 transition-all" />
                                <div className="relative group">
                                    <ShoppingCart className="h-5 w-5 text-gray-600 cursor-pointer hover:text-amber-600 hover:scale-110 transition-all" />
                                    <span className="absolute -top-2 -right-2 bg-gradient-to-r from-amber-500 to-rose-500 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center font-bold shadow-lg group-hover:scale-110 transition-transform">0</span>
                                </div>
                            </div>
                        </div>
                        <nav className="flex justify-center gap-10 mt-6 text-sm font-sans tracking-wide">
                            {["All", "Rings", "Necklaces", "Earrings", "Bracelets"].map((category) => (
                                <button
                                    key={category}
                                    onClick={() => setSelectedCategory(category)}
                                    className={`relative px-2 py-1 transition-all duration-300 ${selectedCategory === category
                                        ? "text-amber-700 font-semibold"
                                        : "text-gray-500 hover:text-amber-600"
                                        }`}
                                >
                                    {category}
                                    {selectedCategory === category && (
                                        <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-amber-400 to-rose-400 rounded-full animate-slide-in-left" />
                                    )}
                                </button>
                            ))}
                        </nav>
                    </div>
                </header>

                {/* Hero Section */}
                <section className="max-w-7xl mx-auto px-6 py-24 relative">
                    {/* Floating Jewelry Elements */}
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        <div className="absolute top-10 left-10 w-48 h-48 opacity-80 animate-float delay-0">
                            <Image src="/jewelry-necklace-1.png" alt="Floating Necklace" fill className="object-contain drop-shadow-2xl" />
                        </div>
                        <div className="absolute top-20 right-32 w-32 h-32 opacity-60 animate-float delay-500">
                            <Image src="/jewelry-bracelet-1.png" alt="Floating Bracelet" fill className="object-contain drop-shadow-xl -rotate-12" />
                        </div>
                    </div>

                    <div className="text-center relative z-10">
                        <div className="inline-flex items-center gap-2 px-6 py-2 bg-white/50 backdrop-blur-md border border-amber-200 rounded-full mb-8 shadow-sm animate-pulse">
                            <Sparkles className="w-4 h-4 text-amber-500" />
                            <span className="text-amber-800 font-sans text-sm font-medium tracking-wide">New Collection Available</span>
                        </div>

                        <h2 className="text-6xl md:text-8xl font-serif font-black mb-8 leading-tight">
                            <span className="block bg-gradient-to-r from-amber-700 via-rose-700 to-purple-700 bg-clip-text text-transparent drop-shadow-lg animate-slide-in-left">
                                Timeless Elegance
                            </span>
                            <span className="block text-4xl md:text-6xl font-light text-gray-600 mt-2 animate-slide-in-right delay-200">
                                for the Modern Soul
                            </span>
                        </h2>

                        <p className="text-gray-600 text-xl mb-10 leading-relaxed max-w-2xl mx-auto font-sans font-light">
                            Discover our curated collection of minimal, affordable jewellery designed to elevate your everyday style.
                        </p>

                        <div className="flex items-center justify-center gap-4">
                            <button className="bg-gradient-to-r from-amber-600 to-rose-600 text-white px-10 py-4 rounded-full text-lg font-sans font-medium hover:shadow-xl hover:scale-105 transition-all duration-300 shadow-amber-500/20">
                                Shop Collection
                            </button>
                            <button className="bg-white/80 backdrop-blur-sm text-gray-800 border border-amber-200 px-10 py-4 rounded-full text-lg font-sans font-medium hover:bg-white hover:shadow-lg transition-all duration-300">
                                View Lookbook
                            </button>
                        </div>
                    </div>
                </section>

                {/* Featured Products */}
                <section className="max-w-7xl mx-auto px-6 py-16">
                    <div className="flex items-end justify-between mb-12">
                        <div>
                            <span className="text-amber-600 font-sans font-bold tracking-wider text-sm uppercase">Handpicked for You</span>
                            <h3 className="text-4xl font-serif font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mt-2">
                                Featured Masterpieces
                            </h3>
                        </div>
                        <Link href="#" className="text-amber-700 font-sans font-medium hover:text-amber-800 flex items-center gap-2 group">
                            View All <ArrowLeft className="w-4 h-4 rotate-180 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {featuredProducts.map((product, index) => (
                            <div key={index} className="group relative bg-white/60 backdrop-blur-xl rounded-[2rem] overflow-hidden border border-white/50 shadow-lg hover:shadow-2xl hover:shadow-amber-500/10 transition-all duration-500 cursor-pointer">
                                <div className="relative h-96 bg-gradient-to-b from-white/50 to-transparent overflow-hidden p-8 flex items-center justify-center">
                                    <div className="absolute top-4 right-4 z-20">
                                        <button className="p-3 rounded-full bg-white/80 backdrop-blur-md hover:bg-rose-50 text-gray-400 hover:text-rose-500 transition-colors shadow-sm">
                                            <Heart className="w-5 h-5" />
                                        </button>
                                    </div>
                                    <div className="relative w-full h-full transform group-hover:scale-110 group-hover:rotate-2 transition-all duration-700 ease-out">
                                        <Image
                                            src={product.image}
                                            alt={product.name}
                                            fill
                                            className="object-contain drop-shadow-xl"
                                        />
                                    </div>

                                    {/* Glass Overlay on Hover */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-amber-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                </div>

                                <div className="p-8 relative bg-white/40 backdrop-blur-md">
                                    <div className="absolute -top-6 left-8 bg-white px-4 py-2 rounded-full shadow-md border border-amber-100">
                                        <div className="flex items-center gap-1">
                                            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                                            <span className="text-xs font-bold text-gray-800">{product.rating}</span>
                                        </div>
                                    </div>

                                    <span className="text-xs text-amber-600 font-bold uppercase tracking-wider font-sans">{product.collection}</span>
                                    <h4 className="font-serif font-bold text-gray-900 mb-2 mt-2 text-xl group-hover:text-amber-700 transition-colors">{product.name}</h4>
                                    <p className="text-sm text-gray-500 mb-6 font-sans line-clamp-2">{product.description}</p>

                                    <div className="flex items-center justify-between pt-4 border-t border-amber-100/50">
                                        <p className="text-2xl font-serif font-bold text-gray-900">{product.price}</p>
                                        <button className="bg-gray-900 text-white px-6 py-3 rounded-xl text-sm font-sans font-medium hover:bg-amber-600 transition-colors shadow-lg shadow-gray-900/20">
                                            Add to Cart
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* All Products Grid */}
                <section className="max-w-7xl mx-auto px-6 py-16 bg-white/30 backdrop-blur-sm">
                    <div className="text-center mb-12">
                        <h3 className="text-4xl font-serif font-bold text-gray-900 mb-4">
                            {selectedCategory === "All" ? "Complete Catalogue" : `${selectedCategory} Collection`}
                        </h3>
                        <p className="text-gray-500 font-sans max-w-xl mx-auto">
                            Explore our wide range of meticulously crafted pieces designed to add a touch of sparkle to your life.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {filteredProducts.map((product, index) => (
                            <div key={index} className="group bg-white rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-100">
                                <div className="h-64 bg-gray-50 flex items-center justify-center relative overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-br from-amber-50/50 to-rose-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                    <button className="absolute top-3 right-3 p-2 rounded-full bg-white/80 hover:bg-rose-50 text-gray-400 hover:text-rose-500 transition-colors z-10 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 duration-300">
                                        <Heart className="h-4 w-4" />
                                    </button>
                                    <div className="relative w-full h-full transform group-hover:scale-110 transition-transform duration-500">
                                        <Image
                                            src={product.image}
                                            alt={product.name}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                </div>
                                <div className="p-5">
                                    <span className="text-[10px] text-amber-600 font-bold uppercase tracking-wider font-sans">{product.collection}</span>
                                    <h4 className="font-serif font-bold text-gray-900 mb-1 mt-1 text-lg truncate">{product.name}</h4>
                                    <div className="flex items-center gap-1 mb-3">
                                        <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                                        <span className="text-xs text-gray-500 font-medium">{product.rating}</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <p className="text-lg font-bold text-gray-900">{product.price}</p>
                                        <button className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-amber-600 hover:text-white transition-colors">
                                            <ShoppingCart className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Footer */}
                <footer className="bg-white border-t border-amber-100 mt-20">
                    <div className="max-w-7xl mx-auto px-6 py-12">
                        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                            <div className="text-center md:text-left">
                                <h4 className="font-serif font-bold text-2xl text-gray-900">LUNARIA</h4>
                                <p className="text-gray-500 text-sm mt-2">Minimal jewellery for the modern soul.</p>
                            </div>
                            <div className="flex gap-8 text-sm font-sans text-gray-600">
                                <Link href="#" className="hover:text-amber-600 transition-colors">Collections</Link>
                                <Link href="#" className="hover:text-amber-600 transition-colors">About Us</Link>
                                <Link href="#" className="hover:text-amber-600 transition-colors">Contact</Link>
                                <Link href="#" className="hover:text-amber-600 transition-colors">FAQ</Link>
                            </div>
                            <div className="text-gray-400 text-sm">
                                © 2024 Lunaria by Yaz
                            </div>
                        </div>
                    </div>
                </footer>
            </div>
        </div>
    );
}
