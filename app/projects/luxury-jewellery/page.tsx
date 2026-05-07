"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ShoppingCart, Heart, Star, Sparkles, Search } from "lucide-react";
import { useState } from "react";
import { products, categories } from "./data";
import { useCart } from "./CartContext";

export default function LuxuryJewelleryPage() {
    const [selectedCategory, setSelectedCategory] = useState<string>("All");
    const [searchQuery, setSearchQuery] = useState("");
    const { addToCart, totalItems } = useCart();

    const filteredProducts = products.filter(p => {
        const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
        const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.material.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 via-rose-50 to-purple-50 relative overflow-hidden">
            {/* Decorative blobs */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[-15%] left-[-10%] w-[50%] h-[50%] rounded-full bg-amber-300/30 blur-[120px]" />
                <div className="absolute top-[5%] right-[-10%] w-[45%] h-[45%] rounded-full bg-rose-300/30 blur-[120px]" />
                <div className="absolute bottom-[-15%] left-[10%] w-[55%] h-[55%] rounded-full bg-purple-300/20 blur-[120px]" />
            </div>

            <div className="relative z-10">
                {/* Header */}
                <header className="bg-white/70 backdrop-blur-xl border-b border-amber-100/50 sticky top-0 z-50 shadow-sm">
                    <div className="max-w-7xl mx-auto px-6 py-4">
                        <div className="flex items-center justify-between">
                            <Link href="/projects" className="flex items-center text-gray-600 hover:text-amber-600 transition-all group text-sm font-medium">
                                <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" /> Back
                            </Link>
                            <div className="flex flex-col items-center">
                                <h1 className="text-3xl font-serif font-black bg-gradient-to-r from-amber-600 via-rose-600 to-purple-600 bg-clip-text text-transparent tracking-tight">
                                    LUNARIA
                                </h1>
                                <span className="text-[10px] tracking-[0.3em] text-gray-500 uppercase">Fine Jewellery</span>
                            </div>
                            <div className="flex items-center gap-5">
                                <Heart className="h-5 w-5 text-gray-500 cursor-pointer hover:text-rose-500 hover:fill-rose-500 transition-all" />
                                <Link href="/projects/luxury-jewellery/checkout" className="relative cursor-pointer block">
                                    <ShoppingCart className="h-5 w-5 text-gray-500 hover:text-amber-600 transition-all" />
                                    {totalItems > 0 && (
                                        <span className="absolute -top-2 -right-2 bg-gradient-to-r from-amber-500 to-rose-500 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center font-bold shadow">
                                            {totalItems}
                                        </span>
                                    )}
                                </Link>
                            </div>
                        </div>

                        {/* Category Nav */}
                        <nav className="flex justify-center gap-8 mt-5 pb-1">
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    onClick={() => setSelectedCategory(cat)}
                                    className={`relative pb-2 text-sm font-medium transition-all ${selectedCategory === cat ? "text-amber-700" : "text-gray-500 hover:text-amber-600"}`}
                                >
                                    {cat}
                                    {selectedCategory === cat && (
                                        <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-amber-400 to-rose-400 rounded-full" />
                                    )}
                                </button>
                            ))}
                        </nav>
                    </div>
                </header>

                {/* Hero */}
                <section className="max-w-7xl mx-auto px-6 py-20 text-center">
                    <div className="inline-flex items-center gap-2 px-5 py-2 bg-white/60 backdrop-blur-md border border-amber-200 rounded-full mb-8 shadow-sm">
                        <Sparkles className="w-4 h-4 text-amber-500" />
                        <span className="text-amber-800 text-sm font-medium">New Collection 2025</span>
                    </div>

                    <h2 className="text-6xl md:text-8xl font-serif font-black mb-6 leading-tight">
                        <span className="block bg-gradient-to-r from-amber-700 via-rose-700 to-purple-700 bg-clip-text text-transparent">
                            Timeless Elegance
                        </span>
                        <span className="block text-4xl md:text-5xl font-light text-gray-500 mt-2">
                            for the Modern Soul
                        </span>
                    </h2>

                    <p className="text-gray-600 text-xl mb-10 leading-relaxed max-w-2xl mx-auto font-light">
                        Discover exquisite jewellery crafted with the finest materials. All pieces priced under ₹30,000.
                    </p>

                    {/* Search */}
                    <div className="max-w-lg mx-auto relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={e => setSearchQuery(e.target.value)}
                            placeholder="Search rings, necklaces, bracelets..."
                            className="w-full pl-12 pr-6 py-4 bg-white/80 border border-amber-200 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-400 text-gray-700 placeholder:text-gray-400 backdrop-blur-sm"
                        />
                    </div>
                </section>

                {/* Products Grid */}
                <section className="max-w-7xl mx-auto px-6 pb-24">
                    <div className="flex items-center justify-between mb-10">
                        <h3 className="text-3xl font-serif font-bold text-gray-800">
                            {selectedCategory === "All" ? "All Collections" : `${selectedCategory} Collection`}
                        </h3>
                        <span className="text-sm text-gray-500 font-medium">{filteredProducts.length} pieces</span>
                    </div>

                    {filteredProducts.length === 0 ? (
                        <div className="text-center py-20">
                            <p className="text-2xl font-serif text-gray-400">No items found.</p>
                            <button onClick={() => { setSearchQuery(""); setSelectedCategory("All"); }} className="mt-4 text-amber-600 hover:underline text-sm">
                                Clear filters
                            </button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {filteredProducts.map((product) => (
                                <div key={product.id} className="group bg-white/70 backdrop-blur-sm rounded-3xl overflow-hidden border border-white/80 shadow-md hover:shadow-2xl hover:shadow-amber-500/10 transition-all duration-500 flex flex-col">
                                    {/* Image */}
                                    <Link href={`/projects/luxury-jewellery/${product.id}`}>
                                        <div className="relative h-64 bg-gradient-to-br from-gray-50 to-amber-50/30 overflow-hidden cursor-pointer">
                                            <div className="absolute inset-0 bg-gradient-to-br from-amber-50/50 to-rose-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                            <div className="relative w-full h-full transform group-hover:scale-105 transition-transform duration-500">
                                                <Image
                                                    src={product.image}
                                                    alt={product.name}
                                                    fill
                                                    className="object-contain p-6 drop-shadow-lg"
                                                />
                                            </div>
                                            <button className="absolute top-3 right-3 p-2 rounded-full bg-white/90 text-gray-400 hover:text-rose-500 hover:fill-rose-500 transition-colors shadow-sm opacity-0 group-hover:opacity-100 duration-300">
                                                <Heart className="h-4 w-4" />
                                            </button>
                                            {!product.inStock && (
                                                <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
                                                    <span className="bg-gray-800 text-white px-4 py-2 rounded-full text-sm font-medium">Out of Stock</span>
                                                </div>
                                            )}
                                        </div>
                                    </Link>

                                    {/* Info */}
                                    <div className="p-5 flex-1 flex flex-col">
                                        <span className="text-[10px] text-amber-600 font-bold uppercase tracking-wider">{product.category}</span>
                                        <Link href={`/projects/luxury-jewellery/${product.id}`}>
                                            <h4 className="font-serif font-bold text-gray-900 text-lg mt-1 hover:text-amber-700 transition-colors cursor-pointer line-clamp-2">{product.name}</h4>
                                        </Link>
                                        <p className="text-xs text-gray-400 mt-1">{product.material}</p>

                                        <div className="flex items-center gap-1 mt-2">
                                            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                                            <span className="text-xs text-gray-500">{product.rating} ({product.reviews})</span>
                                        </div>

                                        <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
                                            <p className="text-xl font-serif font-bold text-gray-900">₹{product.price.toLocaleString()}</p>
                                            <button
                                                onClick={() => addToCart(product)}
                                                disabled={!product.inStock}
                                                className="flex items-center gap-1.5 bg-gray-900 text-white text-xs font-medium px-4 py-2.5 rounded-xl hover:bg-amber-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                                            >
                                                <ShoppingCart className="w-3.5 h-3.5" /> Add
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>

                {/* Footer */}
                <footer className="bg-white/60 backdrop-blur-md border-t border-amber-100">
                    <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between items-center gap-4">
                        <h4 className="font-serif font-bold text-2xl text-gray-900">LUNARIA</h4>
                        <p className="text-gray-500 text-sm">Fine jewellery for the modern soul.</p>
                        <p className="text-gray-400 text-sm">© 2025 Lunaria · UI/UX by Yazdani Nizami</p>
                    </div>
                </footer>
            </div>

            {/* Floating Cart Bar */}
            {totalItems > 0 && (
                <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-t border-amber-100 shadow-[0_-10px_40px_rgba(0,0,0,0.08)] z-50">
                    <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                        <div>
                            <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">{totalItems} item{totalItems > 1 ? 's' : ''} in bag</p>
                        </div>
                        <Link href="/projects/luxury-jewellery/checkout">
                            <button className="bg-gradient-to-r from-amber-600 to-rose-600 text-white px-8 py-3 rounded-xl font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all">
                                View Bag →
                            </button>
                        </Link>
                    </div>
                </div>
            )}
        </div>
    );
}
