"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ShoppingBag, Heart, Search, Star, Filter, ChevronRight, X, Plus, Minus, ShoppingCart, Sparkles, Tag, Truck } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Product {
    id: number;
    name: string;
    brand: string;
    category: string;
    price: number;
    originalPrice: number;
    rating: number;
    reviews: number;
    image: string;
    colors: string[];
    sizes: string[];
    isNew?: boolean;
    isSale?: boolean;
}

const PRODUCTS: Product[] = [
    { id: 1, name: "Oversized Linen Blazer", brand: "ZARA", category: "Tops", price: 4299, originalPrice: 5999, rating: 4.8, reviews: 234, image: "https://images.unsplash.com/photo-1551854838-212c50b4c184?q=80&w=800&auto=format&fit=crop", colors: ["#1a1a1a", "#f5f5f5", "#c8a882"], sizes: ["XS", "S", "M", "L", "XL"], isNew: true },
    { id: 2, name: "Pleated Midi Skirt", brand: "H&M", category: "Bottoms", price: 1899, originalPrice: 2499, rating: 4.6, reviews: 188, image: "https://images.unsplash.com/photo-1594938298603-c8148c4b0b26?q=80&w=800&auto=format&fit=crop", colors: ["#e8d5c4", "#2d2d2d"], sizes: ["XS", "S", "M", "L"], isSale: true },
    { id: 3, name: "Chunky Knit Sweater", brand: "MANGO", category: "Tops", price: 3499, originalPrice: 4200, rating: 4.9, reviews: 312, image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=800&auto=format&fit=crop", colors: ["#c8a882", "#8b6fae", "#1a1a1a"], sizes: ["S", "M", "L", "XL", "XXL"], isNew: true },
    { id: 4, name: "Wide Leg Trousers", brand: "ZARA", category: "Bottoms", price: 2799, originalPrice: 3499, rating: 4.7, reviews: 156, image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?q=80&w=800&auto=format&fit=crop", colors: ["#f5f5f5", "#1a1a1a", "#8b6fae"], sizes: ["XS", "S", "M", "L", "XL"] },
    { id: 5, name: "Satin Slip Dress", brand: "ASOS", category: "Dresses", price: 2299, originalPrice: 2900, rating: 4.5, reviews: 201, image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=800&auto=format&fit=crop", colors: ["#c8a882", "#1a1a1a", "#8b6fae"], sizes: ["XS", "S", "M", "L"], isSale: true },
    { id: 6, name: "Leather Biker Jacket", brand: "MANGO", category: "Outerwear", price: 7999, originalPrice: 10000, rating: 4.9, reviews: 289, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=800&auto=format&fit=crop", colors: ["#1a1a1a", "#4a3000"], sizes: ["XS", "S", "M", "L", "XL"] },
    { id: 7, name: "Floral Wrap Dress", brand: "H&M", category: "Dresses", price: 1799, originalPrice: 2299, rating: 4.4, reviews: 142, image: "https://images.unsplash.com/photo-1572804013427-4d7ca7268217?q=80&w=800&auto=format&fit=crop", colors: ["#e8d5c4", "#c8a882"], sizes: ["XS", "S", "M", "L", "XL"], isNew: true },
    { id: 8, name: "Structured Tote Bag", brand: "ZARA", category: "Bags", price: 4999, originalPrice: 6000, rating: 4.7, reviews: 178, image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=800&auto=format&fit=crop", colors: ["#1a1a1a", "#c8a882", "#f5f5f5"], sizes: ["One Size"] },
    { id: 9, name: "High-Waist Denim Jeans", brand: "Levi's", category: "Bottoms", price: 3999, originalPrice: 4999, rating: 4.8, reviews: 445, image: "https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=800&auto=format&fit=crop", colors: ["#4a6fa5", "#1a1a1a"], sizes: ["XS", "S", "M", "L", "XL", "XXL"] },
    { id: 10, name: "Suede Chelsea Boots", brand: "ASOS", category: "Footwear", price: 5499, originalPrice: 7000, rating: 4.6, reviews: 127, image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=800&auto=format&fit=crop", colors: ["#4a3000", "#1a1a1a"], sizes: ["36", "37", "38", "39", "40", "41"], isSale: true },
    { id: 11, name: "Ribbed Crop Top", brand: "H&M", category: "Tops", price: 999, originalPrice: 1299, rating: 4.3, reviews: 312, image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=800&auto=format&fit=crop", colors: ["#f5f5f5", "#1a1a1a", "#c8a882", "#8b6fae"], sizes: ["XS", "S", "M", "L"] },
    { id: 12, name: "Trench Coat", brand: "MANGO", category: "Outerwear", price: 8499, originalPrice: 11000, rating: 4.9, reviews: 198, image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?q=80&w=800&auto=format&fit=crop", colors: ["#c8a882", "#1a1a1a"], sizes: ["XS", "S", "M", "L", "XL"], isNew: true },
];

const CATEGORIES = ["All", "Tops", "Bottoms", "Dresses", "Outerwear", "Bags", "Footwear"];

interface CartItem extends Product { quantity: number; selectedSize: string; selectedColor: string; }

export default function FashionEcommercePage() {
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");
    const [cart, setCart] = useState<CartItem[]>([]);
    const [wishlist, setWishlist] = useState<number[]>([]);
    const [cartOpen, setCartOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [selectedSize, setSelectedSize] = useState("");
    const [selectedColor, setSelectedColor] = useState("");

    const filtered = PRODUCTS.filter(p => {
        const matchCat = selectedCategory === "All" || p.category === selectedCategory;
        const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.brand.toLowerCase().includes(searchQuery.toLowerCase());
        return matchCat && matchSearch;
    });

    const totalItems = cart.reduce((sum, i) => sum + i.quantity, 0);
    const totalPrice = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

    const addToCart = (product: Product) => {
        const size = selectedSize || product.sizes[0];
        const color = selectedColor || product.colors[0];
        setCart(prev => {
            const exists = prev.find(i => i.id === product.id && i.selectedSize === size && i.selectedColor === color);
            if (exists) return prev.map(i => i.id === product.id && i.selectedSize === size ? { ...i, quantity: i.quantity + 1 } : i);
            return [...prev, { ...product, quantity: 1, selectedSize: size, selectedColor: color }];
        });
        setCartOpen(true);
        setSelectedProduct(null);
        setSelectedSize("");
        setSelectedColor("");
    };

    const toggleWishlist = (id: number) => setWishlist(prev => prev.includes(id) ? prev.filter(w => w !== id) : [...prev, id]);

    const removeFromCart = (id: number, size: string) => setCart(prev => prev.filter(i => !(i.id === id && i.selectedSize === size)));

    return (
        <div className="min-h-screen bg-gray-50 font-sans">
            {/* Header */}
            <header className="bg-white sticky top-0 z-50 border-b border-gray-200 shadow-sm">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex items-center justify-between h-16">
                        <Link href="/projects" className="flex items-center text-gray-500 hover:text-gray-800 transition-colors text-sm font-medium gap-1">
                            <ArrowLeft className="w-4 h-4" /> Back
                        </Link>
                        <h1 className="text-2xl font-black tracking-[0.2em] text-gray-900">VOGUE<span className="text-rose-500">X</span></h1>
                        <div className="flex items-center gap-5">
                            <button onClick={() => setWishlist([])} className="relative text-gray-500 hover:text-rose-500 transition-colors">
                                <Heart className="w-5 h-5" />
                                {wishlist.length > 0 && <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-rose-500 text-white text-[10px] rounded-full flex items-center justify-center font-bold">{wishlist.length}</span>}
                            </button>
                            <button onClick={() => setCartOpen(true)} className="relative text-gray-500 hover:text-gray-900 transition-colors">
                                <ShoppingBag className="w-5 h-5" />
                                {totalItems > 0 && <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-gray-900 text-white text-[10px] rounded-full flex items-center justify-center font-bold">{totalItems}</span>}
                            </button>
                        </div>
                    </div>

                    {/* Category + Search */}
                    <div className="flex items-center justify-between py-3 gap-4 border-t border-gray-100">
                        <div className="flex gap-1 overflow-x-auto scrollbar-hide">
                            {CATEGORIES.map(cat => (
                                <button key={cat} onClick={() => setSelectedCategory(cat)}
                                    className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all ${selectedCategory === cat ? "bg-gray-900 text-white" : "text-gray-500 hover:text-gray-800 hover:bg-gray-100"}`}>
                                    {cat}
                                </button>
                            ))}
                        </div>
                        <div className="relative shrink-0">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search..."
                                className="pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-gray-300 w-44" />
                        </div>
                    </div>
                </div>
            </header>

            {/* Hero Banner */}
            <section className="bg-gray-900 text-white">
                <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div>
                        <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-rose-400 uppercase mb-4">
                            <Sparkles className="w-4 h-4" /> New Season Collection
                        </div>
                        <h2 className="text-5xl md:text-6xl font-black leading-tight mb-4">
                            Dress Your<br /><span className="text-rose-400">Story.</span>
                        </h2>
                        <p className="text-gray-400 max-w-lg mb-8">Curated fashion for the modern wardrobe. Premium pieces at accessible prices.</p>
                        <div className="flex items-center gap-4">
                            <button onClick={() => setSelectedCategory("All")} className="px-8 py-3 bg-white text-gray-900 rounded-full font-bold hover:bg-rose-400 hover:text-white transition-all">
                                Shop Now
                            </button>
                            <div className="flex items-center gap-2 text-sm text-gray-400">
                                <Truck className="w-4 h-4" /> Free delivery over ₹2,999
                            </div>
                        </div>
                    </div>
                    <div className="flex gap-3">
                        {["#1", "#2", "#3"].map((k, i) => (
                            <div key={k} className={`rounded-2xl overflow-hidden bg-gray-800 ${i === 1 ? "w-28 h-48 mt-8" : "w-24 h-40"}`}>
                                <img src={PRODUCTS[i * 2].image} alt="Fashion" className="w-full h-full object-cover opacity-80" />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Products Grid */}
            <section className="max-w-7xl mx-auto px-6 py-12">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h3 className="text-2xl font-bold text-gray-900">{selectedCategory === "All" ? "All Products" : selectedCategory}</h3>
                        <p className="text-gray-400 text-sm">{filtered.length} items</p>
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-full text-sm font-medium text-gray-600 hover:border-gray-400 transition-colors">
                        <Filter className="w-4 h-4" /> Sort
                    </button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                    {filtered.map(product => (
                        <div key={product.id} className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300">
                            {/* Image */}
                            <div className="relative h-72 bg-gray-100 overflow-hidden cursor-pointer" onClick={() => { setSelectedProduct(product); setSelectedSize(""); setSelectedColor(""); }}>
                                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                <button onClick={e => { e.stopPropagation(); toggleWishlist(product.id); }}
                                    className={`absolute top-3 right-3 w-8 h-8 rounded-full bg-white shadow flex items-center justify-center transition-all ${wishlist.includes(product.id) ? "text-rose-500" : "text-gray-300 hover:text-rose-400"}`}>
                                    <Heart className={`w-4 h-4 ${wishlist.includes(product.id) ? "fill-rose-500" : ""}`} />
                                </button>
                                {product.isNew && <span className="absolute top-3 left-3 bg-gray-900 text-white text-[9px] font-bold px-2 py-1 rounded-full">NEW</span>}
                                {product.isSale && <span className="absolute top-3 left-3 bg-rose-500 text-white text-[9px] font-bold px-2 py-1 rounded-full">SALE</span>}

                                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button onClick={e => { e.stopPropagation(); addToCart(product); }}
                                        className="w-full py-2 bg-white text-gray-900 rounded-xl text-xs font-bold hover:bg-gray-900 hover:text-white transition-colors flex items-center justify-center gap-1.5">
                                        <ShoppingBag className="w-3.5 h-3.5" /> Quick Add
                                    </button>
                                </div>
                            </div>
                            {/* Info */}
                            <div className="p-4">
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{product.brand}</p>
                                <h4 className="text-sm font-bold text-gray-900 mt-1 line-clamp-1">{product.name}</h4>
                                <div className="flex items-center gap-1 mt-1">
                                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                                    <span className="text-xs text-gray-500">{product.rating} ({product.reviews})</span>
                                </div>
                                <div className="flex items-center gap-2 mt-2">
                                    <span className="font-bold text-gray-900">₹{product.price.toLocaleString()}</span>
                                    {product.originalPrice > product.price && (
                                        <span className="text-xs text-gray-400 line-through">₹{product.originalPrice.toLocaleString()}</span>
                                    )}
                                    {product.originalPrice > product.price && (
                                        <span className="text-xs font-bold text-rose-500">{Math.round((1 - product.price / product.originalPrice) * 100)}% off</span>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Product Detail Modal */}
            <AnimatePresence>
                {selectedProduct && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end md:items-center justify-center p-4"
                        onClick={() => setSelectedProduct(null)}>
                        <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 50, opacity: 0 }}
                            className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
                            onClick={e => e.stopPropagation()}>
                            <div className="flex flex-col md:flex-row">
                                <div className="w-full md:w-1/2 h-72 md:h-auto relative shrink-0">
                                    <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover rounded-t-3xl md:rounded-l-3xl md:rounded-tr-none" />
                                </div>
                                <div className="p-8 flex flex-col">
                                    <div className="flex items-start justify-between mb-4">
                                        <div>
                                            <p className="text-xs font-bold text-gray-400 tracking-widest uppercase">{selectedProduct.brand}</p>
                                            <h3 className="text-2xl font-bold text-gray-900 mt-1">{selectedProduct.name}</h3>
                                            <div className="flex items-center gap-2 mt-1">
                                                <span className="text-xl font-bold">₹{selectedProduct.price.toLocaleString()}</span>
                                                {selectedProduct.originalPrice > selectedProduct.price && (
                                                    <span className="text-gray-400 line-through text-sm">₹{selectedProduct.originalPrice.toLocaleString()}</span>
                                                )}
                                            </div>
                                        </div>
                                        <button onClick={() => setSelectedProduct(null)} className="text-gray-400 hover:text-gray-700">
                                            <X className="w-5 h-5" />
                                        </button>
                                    </div>

                                    <div className="mb-4">
                                        <p className="text-xs font-bold text-gray-500 mb-2">Color</p>
                                        <div className="flex gap-2">
                                            {selectedProduct.colors.map((c, i) => (
                                                <button key={i} onClick={() => setSelectedColor(c)} style={{ background: c }}
                                                    className={`w-7 h-7 rounded-full border-2 transition-all ${selectedColor === c ? "border-gray-900 scale-110" : "border-white shadow"}`} />
                                            ))}
                                        </div>
                                    </div>

                                    <div className="mb-6">
                                        <p className="text-xs font-bold text-gray-500 mb-2">Size</p>
                                        <div className="flex flex-wrap gap-2">
                                            {selectedProduct.sizes.map(size => (
                                                <button key={size} onClick={() => setSelectedSize(size)}
                                                    className={`px-3 py-1.5 rounded-xl text-sm font-medium border transition-all ${selectedSize === size ? "bg-gray-900 text-white border-gray-900" : "border-gray-200 text-gray-600 hover:border-gray-400"}`}>
                                                    {size}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="flex gap-3 mt-auto">
                                        <button onClick={() => addToCart(selectedProduct)}
                                            className="flex-1 py-3.5 bg-gray-900 text-white rounded-2xl font-bold hover:bg-rose-500 transition-colors flex items-center justify-center gap-2">
                                            <ShoppingBag className="w-4 h-4" /> Add to Bag
                                        </button>
                                        <button onClick={() => toggleWishlist(selectedProduct.id)}
                                            className={`w-12 h-12 rounded-2xl border flex items-center justify-center transition-all ${wishlist.includes(selectedProduct.id) ? "bg-rose-50 border-rose-200 text-rose-500" : "border-gray-200 text-gray-400 hover:border-rose-300"}`}>
                                            <Heart className={`w-5 h-5 ${wishlist.includes(selectedProduct.id) ? "fill-rose-500" : ""}`} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Cart Side Drawer */}
            <AnimatePresence>
                {cartOpen && (
                    <>
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm" onClick={() => setCartOpen(false)} />
                        <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 30, stiffness: 300 }}
                            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-white shadow-2xl flex flex-col">
                            <div className="flex items-center justify-between p-6 border-b">
                                <h3 className="text-xl font-bold text-gray-900">Shopping Bag ({totalItems})</h3>
                                <button onClick={() => setCartOpen(false)} className="text-gray-400 hover:text-gray-700"><X className="w-5 h-5" /></button>
                            </div>

                            <div className="flex-1 overflow-y-auto p-6 space-y-4">
                                {cart.length === 0 ? (
                                    <div className="text-center py-16">
                                        <ShoppingBag className="w-16 h-16 text-gray-200 mx-auto mb-4" />
                                        <p className="text-gray-500 font-medium">Your bag is empty</p>
                                        <button onClick={() => setCartOpen(false)} className="mt-4 text-sm text-rose-500 font-bold hover:underline">Continue Shopping</button>
                                    </div>
                                ) : (
                                    cart.map(item => (
                                        <div key={`${item.id}-${item.selectedSize}`} className="flex gap-4 p-4 bg-gray-50 rounded-2xl">
                                            <img src={item.image} alt={item.name} className="w-20 h-24 object-cover rounded-xl shrink-0" />
                                            <div className="flex-1 min-w-0">
                                                <p className="font-bold text-gray-900 text-sm truncate">{item.name}</p>
                                                <p className="text-xs text-gray-400 mt-0.5">{item.brand} · Size: {item.selectedSize}</p>
                                                <p className="font-bold text-gray-900 mt-2">₹{(item.price * item.quantity).toLocaleString()}</p>
                                                <div className="flex items-center gap-3 mt-2">
                                                    <button onClick={() => item.quantity <= 1 ? removeFromCart(item.id, item.selectedSize) : setCart(prev => prev.map(i => i.id === item.id && i.selectedSize === item.selectedSize ? { ...i, quantity: i.quantity - 1 } : i))}
                                                        className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:border-gray-500">
                                                        <Minus className="w-3 h-3" />
                                                    </button>
                                                    <span className="text-sm font-bold">{item.quantity}</span>
                                                    <button onClick={() => setCart(prev => prev.map(i => i.id === item.id && i.selectedSize === item.selectedSize ? { ...i, quantity: i.quantity + 1 } : i))}
                                                        className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:border-gray-500">
                                                        <Plus className="w-3 h-3" />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>

                            {cart.length > 0 && (
                                <div className="p-6 border-t bg-white">
                                    <div className="flex justify-between text-sm text-gray-600 mb-2">
                                        <span>Subtotal</span><span>₹{totalPrice.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between text-sm text-gray-600 mb-4">
                                        <span>Delivery</span><span className="text-green-600 font-semibold">{totalPrice >= 2999 ? "FREE" : "₹99"}</span>
                                    </div>
                                    <div className="flex justify-between font-bold text-lg mb-5">
                                        <span>Total</span><span>₹{(totalPrice + (totalPrice >= 2999 ? 0 : 99)).toLocaleString()}</span>
                                    </div>
                                    <button className="w-full py-4 bg-gray-900 text-white rounded-2xl font-bold text-lg hover:bg-rose-500 transition-colors">
                                        Checkout →
                                    </button>
                                </div>
                            )}
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12 mt-8">
                <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
                    <h4 className="text-xl font-black tracking-widest">VOGUEX</h4>
                    <p className="text-gray-500 text-sm">Premium fashion for the modern wardrobe.</p>
                    <p className="text-gray-600 text-sm">© 2025 VogueX · UI/UX by Yazdani Nizami</p>
                </div>
            </footer>
        </div>
    );
}
