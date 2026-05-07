"use client";

import { useParams, useRouter } from "next/navigation";
import { products } from "../data";
import { useCart } from "../CartContext";
import { ArrowLeft, ShoppingCart, Heart, Star, ShieldCheck, Truck, RotateCcw } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function ProductPage() {
    const params = useParams();
    const router = useRouter();
    const productId = params.id as string;
    const { addToCart, totalItems } = useCart();

    const product = products.find(p => p.id === productId);

    if (!product) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-amber-50">
                <h1 className="text-4xl font-serif font-bold text-gray-800 mb-4">Product Not Found</h1>
                <button onClick={() => router.push('/projects/luxury-jewellery')} className="text-amber-600 hover:underline font-sans">
                    Go back to Collection
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 via-rose-50 to-purple-50 font-serif pb-20">
            {/* Header */}
            <header className="bg-white/70 backdrop-blur-xl border-b border-amber-100/50 sticky top-0 z-50 shadow-sm">
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                    <button onClick={() => router.push('/projects/luxury-jewellery')} className="flex items-center text-gray-600 hover:text-amber-600 transition-all duration-300 group font-sans">
                        <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" /> Back
                    </button>
                    <h1 className="text-2xl font-serif font-black bg-gradient-to-r from-amber-600 via-rose-600 to-purple-600 bg-clip-text text-transparent tracking-tight">
                        LUNARIA
                    </h1>
                    <div className="flex items-center gap-6">
                        <Heart className="h-5 w-5 text-gray-600 cursor-pointer hover:text-rose-500 hover:fill-rose-500 hover:scale-110 transition-all" />
                        <Link href="/projects/luxury-jewellery/checkout" className="relative group cursor-pointer block">
                            <ShoppingCart className="h-5 w-5 text-gray-600 hover:text-amber-600 hover:scale-110 transition-all" />
                            {totalItems > 0 && (
                                <span className="absolute -top-2 -right-2 bg-gradient-to-r from-amber-500 to-rose-500 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center font-bold shadow-lg group-hover:scale-110 transition-transform">{totalItems}</span>
                            )}
                        </Link>
                    </div>
                </div>
            </header>

            <div className="max-w-7xl mx-auto px-6 py-12">
                <div className="bg-white/80 backdrop-blur-xl rounded-[2rem] shadow-xl overflow-hidden border border-white/50">
                    <div className="flex flex-col md:flex-row">
                        {/* Product Image */}
                        <div className="w-full md:w-1/2 p-8 md:p-12 bg-gradient-to-br from-gray-50 to-amber-50/30 flex items-center justify-center relative">
                            <div className="absolute top-8 left-8">
                                <span className="text-xs text-amber-600 font-bold uppercase tracking-wider font-sans bg-amber-100/50 px-3 py-1 rounded-full">{product.category}</span>
                            </div>
                            <div className="relative w-full aspect-square max-w-md transform hover:scale-105 transition-transform duration-500">
                                <Image
                                    src={product.image}
                                    alt={product.name}
                                    fill
                                    className="object-contain drop-shadow-2xl"
                                />
                            </div>
                        </div>

                        {/* Product Details */}
                        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">{product.name}</h2>

                            <div className="flex items-center gap-4 mb-6">
                                <div className="flex items-center gap-1">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className={`h-4 w-4 ${i < Math.floor(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`} />
                                    ))}
                                </div>
                                <span className="text-sm text-gray-500 font-sans">{product.rating} ({product.reviews} reviews)</span>
                            </div>

                            <p className="text-3xl font-serif font-bold text-gray-900 mb-6">₹{product.price.toLocaleString()}</p>

                            <p className="text-gray-600 font-sans leading-relaxed mb-8">
                                {product.description}
                            </p>

                            <div className="space-y-4 mb-10">
                                <div className="flex items-center gap-3 text-sm font-sans text-gray-700">
                                    <ShieldCheck className="w-5 h-5 text-amber-600" />
                                    <span className="font-medium">Material:</span> {product.material}
                                </div>
                                <div className="flex items-center gap-3 text-sm font-sans text-gray-700">
                                    <Truck className="w-5 h-5 text-amber-600" />
                                    <span>Free insured shipping on all orders</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm font-sans text-gray-700">
                                    <RotateCcw className="w-5 h-5 text-amber-600" />
                                    <span>30-day easy returns</span>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <button
                                    onClick={() => addToCart(product)}
                                    className="flex-1 bg-gray-900 text-white px-8 py-4 rounded-xl text-lg font-sans font-medium hover:bg-amber-600 transition-colors shadow-lg shadow-gray-900/20 flex items-center justify-center gap-2"
                                >
                                    <ShoppingCart className="w-5 h-5" /> Add to Cart
                                </button>
                                <button className="w-14 h-14 rounded-xl border border-gray-200 flex items-center justify-center text-gray-600 hover:border-rose-300 hover:text-rose-500 hover:bg-rose-50 transition-all">
                                    <Heart className="w-6 h-6" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
