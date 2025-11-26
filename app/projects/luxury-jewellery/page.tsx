"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ShoppingCart, Heart, Search, Star } from "lucide-react";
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
    { name: "Minimalist Band Ring", price: "₹899", rating: 4.8, category: "Rings", collection: "College Essentials", icon: "💍" },
    { name: "Dainty Stone Ring", price: "₹1,299", rating: 4.7, category: "Rings", collection: "Office Chic", icon: "💍" },
    { name: "Stackable Ring Set", price: "₹1,599", rating: 4.9, category: "Rings", collection: "Teen Favorites", icon: "💍" },
    { name: "Pearl Accent Ring", price: "₹1,899", rating: 4.6, category: "Rings", collection: "Office Chic", icon: "💍" },
    { name: "Geometric Ring", price: "₹1,099", rating: 4.8, category: "Rings", collection: "College Essentials", icon: "💍" },
    { name: "Delicate Midi Ring", price: "₹749", rating: 4.5, category: "Rings", collection: "Teen Favorites", icon: "💍" },

    // Necklaces
    { name: "Simple Chain Necklace", price: "₹1,499", rating: 4.9, category: "Necklaces", collection: "College Essentials", icon: "📿" },
    { name: "Pendant Necklace", price: "₹2,199", rating: 4.8, category: "Necklaces", collection: "Office Chic", icon: "📿" },
    { name: "Layered Chain Set", price: "₹2,499", rating: 4.7, category: "Necklaces", collection: "Teen Favorites", icon: "📿" },
    { name: "Bar Necklace", price: "₹1,799", rating: 4.6, category: "Necklaces", collection: "Office Chic", icon: "📿" },
    { name: "Choker Necklace", price: "₹1,299", rating: 4.8, category: "Necklaces", collection: "Teen Favorites", icon: "📿" },
    { name: "Coin Pendant Chain", price: "₹1,899", rating: 4.7, category: "Necklaces", collection: "College Essentials", icon: "📿" },

    // Earrings
    { name: "Stud Earrings", price: "₹699", rating: 4.9, category: "Earrings", collection: "College Essentials", icon: "✨" },
    { name: "Hoop Earrings", price: "₹1,199", rating: 4.8, category: "Earrings", collection: "Office Chic", icon: "✨" },
    { name: "Drop Earrings", price: "₹1,499", rating: 4.7, category: "Earrings", collection: "Teen Favorites", icon: "✨" },
    { name: "Pearl Studs", price: "₹899", rating: 4.8, category: "Earrings", collection: "Office Chic", icon: "✨" },
    { name: "Tiny Hoops", price: "₹799", rating: 4.6, category: "Earrings", collection: "College Essentials", icon: "✨" },
    { name: "Threader Earrings", price: "₹1,099", rating: 4.9, category: "Earrings", collection: "Teen Favorites", icon: "✨" },

    // Bracelets
    { name: "Chain Bracelet", price: "₹1,299", rating: 4.7, category: "Bracelets", collection: "College Essentials", icon: "🔗" },
    { name: "Bangle Set", price: "₹1,799", rating: 4.8, category: "Bracelets", collection: "Office Chic", icon: "🔗" },
    { name: "Charm Bracelet", price: "₹1,599", rating: 4.9, category: "Bracelets", collection: "Teen Favorites", icon: "🔗" },
    { name: "Cuff Bracelet", price: "₹1,399", rating: 4.6, category: "Bracelets", collection: "Office Chic", icon: "🔗" },
    { name: "Beaded Bracelet", price: "₹999", rating: 4.7, category: "Bracelets", collection: "College Essentials", icon: "🔗" },
    { name: "Adjustable Chain Bracelet", price: "₹1,199", rating: 4.8, category: "Bracelets", collection: "Teen Favorites", icon: "🔗" },
];

const newCollections = [
    { name: "College Essentials", description: "Everyday minimal pieces", color: "from-blue-100 to-purple-100" },
    { name: "Office Chic", description: "Professional & elegant", color: "from-pink-100 to-rose-100" },
    { name: "Teen Favorites", description: "Trendy & playful", color: "from-purple-100 to-pink-100" },
];

export default function LuxuryJewelleryPage() {
    const [selectedCategory, setSelectedCategory] = useState<string>("All");

    const filteredProducts = selectedCategory === "All"
        ? allProducts
        : allProducts.filter(p => p.category === selectedCategory);

    return (
        <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 relative overflow-hidden">
            <LightRays
                className="absolute inset-0 z-0"
                count={8}
                color="rgba(219, 39, 119, 0.15)"
                blur={60}
                speed={10}
                length="70vh"
            />

            <div className="relative z-10">
                {/* Header */}
                <header className="bg-white/80 backdrop-blur-md border-b border-pink-100 sticky top-0 z-20">
                    <div className="max-w-7xl mx-auto px-6 py-4">
                        <div className="flex items-center justify-between">
                            <Link href="/projects" className="flex items-center text-gray-600 hover:text-pink-600 transition-colors">
                                <ArrowLeft className="mr-2 h-4 w-4" /> Back to Projects
                            </Link>
                            <h1 className="text-2xl font-serif font-bold bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
                                Lunaria by Yaz
                            </h1>
                            <div className="flex items-center gap-4">
                                <Search className="h-5 w-5 text-gray-600 cursor-pointer hover:text-pink-600 transition-colors" />
                                <Heart className="h-5 w-5 text-gray-600 cursor-pointer hover:text-pink-600 transition-colors" />
                                <div className="relative">
                                    <ShoppingCart className="h-5 w-5 text-gray-600 cursor-pointer hover:text-pink-600 transition-colors" />
                                    <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">0</span>
                                </div>
                            </div>
                        </div>
                        <nav className="flex gap-8 mt-4 text-sm">
                            <button
                                onClick={() => setSelectedCategory("All")}
                                className={`transition-colors ${selectedCategory === "All" ? "text-pink-600 font-medium" : "text-gray-700 hover:text-pink-600"}`}
                            >
                                All
                            </button>
                            <button
                                onClick={() => setSelectedCategory("Rings")}
                                className={`transition-colors ${selectedCategory === "Rings" ? "text-pink-600 font-medium" : "text-gray-700 hover:text-pink-600"}`}
                            >
                                Rings
                            </button>
                            <button
                                onClick={() => setSelectedCategory("Necklaces")}
                                className={`transition-colors ${selectedCategory === "Necklaces" ? "text-pink-600 font-medium" : "text-gray-700 hover:text-pink-600"}`}
                            >
                                Necklaces
                            </button>
                            <button
                                onClick={() => setSelectedCategory("Earrings")}
                                className={`transition-colors ${selectedCategory === "Earrings" ? "text-pink-600 font-medium" : "text-gray-700 hover:text-pink-600"}`}
                            >
                                Earrings
                            </button>
                            <button
                                onClick={() => setSelectedCategory("Bracelets")}
                                className={`transition-colors ${selectedCategory === "Bracelets" ? "text-pink-600 font-medium" : "text-gray-700 hover:text-pink-600"}`}
                            >
                                Bracelets
                            </button>
                        </nav>
                    </div>
                </header>

                {/* Hero Section */}
                <section className="max-w-7xl mx-auto px-6 py-16">
                    <div className="text-center">
                        <p className="text-pink-600 font-medium mb-2">Minimal Jewellery for Modern Life</p>
                        <h2 className="text-5xl font-serif font-bold mb-6 bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                            Designed for College, Office & Everyday
                        </h2>
                        <p className="text-gray-600 text-lg mb-8 leading-relaxed max-w-2xl mx-auto">
                            Discover our curated collection of minimal, affordable jewellery perfect for students, young professionals, and trendsetters.
                        </p>
                    </div>
                </section>

                {/* Featured Products */}
                <section className="max-w-7xl mx-auto px-6 py-12">
                    <h3 className="text-3xl font-serif font-bold mb-8 text-center bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                        Featured Collection
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {featuredProducts.map((product, index) => (
                            <div key={index} className="bg-white/70 backdrop-blur-sm rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-pointer border border-pink-100 group">
                                <div className="relative h-80 bg-white overflow-hidden">
                                    <Heart className="absolute top-4 right-4 h-6 w-6 text-gray-400 hover:text-pink-500 hover:fill-pink-500 transition-all z-10 cursor-pointer" />
                                    <Image
                                        src={product.image}
                                        alt={product.name}
                                        fill
                                        className="object-contain p-6 group-hover:scale-105 transition-transform duration-300"
                                    />
                                </div>
                                <div className="p-6">
                                    <span className="text-xs text-pink-600 font-medium uppercase tracking-wide">{product.collection}</span>
                                    <h4 className="font-semibold text-gray-800 mb-2 mt-1 text-lg">{product.name}</h4>
                                    <p className="text-sm text-gray-600 mb-3">{product.description}</p>
                                    <div className="flex items-center gap-1 mb-3">
                                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                        <span className="text-sm text-gray-600 font-medium">{product.rating}</span>
                                        <span className="text-xs text-gray-400 ml-1">(120+ reviews)</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <p className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">{product.price}</p>
                                        <button className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-2.5 rounded-full text-sm font-medium hover:shadow-lg hover:scale-105 transition-all">
                                            Add to Cart
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* New Collections */}
                <section className="max-w-7xl mx-auto px-6 py-12">
                    <h3 className="text-3xl font-serif font-bold mb-8 text-center bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                        Our Collections
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {newCollections.map((collection, index) => (
                            <div key={index} className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 text-center hover:shadow-xl transition-all cursor-pointer border border-pink-100">
                                <div className={`w-24 h-24 mx-auto bg-gradient-to-br ${collection.color} rounded-full flex items-center justify-center mb-4`}>
                                    <span className="text-4xl">✨</span>
                                </div>
                                <h4 className="font-semibold text-gray-800 mb-2 text-lg">{collection.name}</h4>
                                <p className="text-sm text-gray-500">{collection.description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Products Grid */}
                <section className="max-w-7xl mx-auto px-6 py-12">
                    <h3 className="text-3xl font-serif font-bold mb-8 text-center bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                        {selectedCategory === "All" ? "All Products" : selectedCategory}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {filteredProducts.map((product, index) => (
                            <div key={index} className="bg-white/60 backdrop-blur-sm rounded-2xl overflow-hidden hover:shadow-xl transition-all cursor-pointer border border-pink-100 group">
                                <div className="h-64 bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 flex items-center justify-center relative">
                                    <Heart className="absolute top-4 right-4 h-5 w-5 text-gray-400 hover:text-pink-500 transition-colors" />
                                    <span className="text-6xl group-hover:scale-110 transition-transform">{product.icon}</span>
                                </div>
                                <div className="p-4">
                                    <span className="text-xs text-pink-600 font-medium">{product.collection}</span>
                                    <h4 className="font-semibold text-gray-800 mb-2 mt-1">{product.name}</h4>
                                    <div className="flex items-center gap-1 mb-2">
                                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                        <span className="text-sm text-gray-600">{product.rating}</span>
                                    </div>
                                    <p className="text-lg font-bold text-pink-600">{product.price}</p>
                                    <button className="w-full mt-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white py-2 rounded-lg text-sm font-medium hover:shadow-lg transition-all">
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Footer */}
                <footer className="bg-white/60 backdrop-blur-md border-t border-pink-100 mt-16">
                    <div className="max-w-7xl mx-auto px-6 py-8 text-center">
                        <p className="text-gray-600 text-sm">© 2024 Lunaria by Yaz. Minimal jewellery for modern life. Designed by Yazdani Nizami</p>
                    </div>
                </footer>
            </div>
        </div>
    );
}
