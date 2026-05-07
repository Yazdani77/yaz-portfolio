"use client";

import { useCart } from "../CartContext";
import { ArrowLeft, ShoppingBag, MapPin, CreditCard, CheckCircle2, Trash2, Package } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Image from "next/image";

export default function JewelleryCheckoutPage() {
    const { items, removeFromCart, totalItems, totalPrice, clearCart } = useCart();
    const router = useRouter();
    const [isPlaced, setIsPlaced] = useState(false);

    const handlePlaceOrder = () => {
        setIsPlaced(true);
        setTimeout(() => {
            clearCart();
            router.push('/projects/luxury-jewellery');
        }, 4000);
    };

    if (isPlaced) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-amber-50 via-rose-50 to-purple-50 flex flex-col items-center justify-center p-6 text-center font-serif">
                <div className="bg-white/80 backdrop-blur-xl p-12 rounded-[2rem] shadow-2xl border border-white/50 max-w-md w-full">
                    <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-amber-100 to-rose-100 rounded-full flex items-center justify-center">
                        <CheckCircle2 className="w-14 h-14 text-amber-600 animate-bounce" />
                    </div>
                    <h1 className="text-3xl font-serif font-black text-gray-800 mb-3">Order Confirmed!</h1>
                    <p className="text-gray-600 font-sans mb-2">Thank you for your purchase.</p>
                    <p className="text-gray-500 font-sans text-sm">Your precious jewellery will be delivered in 3-5 business days.</p>
                    <p className="text-amber-600 font-sans text-sm mt-6 animate-pulse">Redirecting to collection...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 via-rose-50 to-purple-50 font-serif pb-32">
            {/* Header */}
            <header className="bg-white/70 backdrop-blur-xl border-b border-amber-100/50 sticky top-0 z-50 shadow-sm">
                <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
                    <button onClick={() => router.back()} className="flex items-center text-gray-600 hover:text-amber-600 transition-all group font-sans text-sm">
                        <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" /> Back
                    </button>
                    <h1 className="text-2xl font-serif font-black bg-gradient-to-r from-amber-600 via-rose-600 to-purple-600 bg-clip-text text-transparent">
                        Checkout
                    </h1>
                    <div className="w-16" />
                </div>
            </header>

            <div className="max-w-5xl mx-auto px-6 py-8">
                {totalItems === 0 ? (
                    <div className="bg-white/80 backdrop-blur-xl rounded-[2rem] p-16 text-center shadow-xl border border-white/50">
                        <ShoppingBag className="w-24 h-24 text-amber-200 mx-auto mb-6" />
                        <h2 className="text-2xl font-serif font-bold text-gray-800 mb-4">Your cart is empty</h2>
                        <p className="text-gray-500 font-sans mb-8">Explore our exquisite collection and find something you love.</p>
                        <button
                            onClick={() => router.push('/projects/luxury-jewellery')}
                            className="bg-gray-900 text-white px-8 py-3 rounded-xl font-sans font-medium hover:bg-amber-600 transition-colors shadow-lg"
                        >
                            Browse Collection
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Left: Delivery & Payment */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* Delivery Address */}
                            <div className="bg-white/80 backdrop-blur-xl rounded-[2rem] p-8 shadow-sm border border-white/50">
                                <h3 className="text-xl font-serif font-bold text-gray-800 mb-6 flex items-center gap-3">
                                    <MapPin className="text-amber-600 w-5 h-5" /> Delivery Address
                                </h3>
                                <div className="bg-amber-50/50 p-5 rounded-2xl border border-amber-100">
                                    <p className="font-bold text-gray-800 mb-1 font-sans">Home</p>
                                    <p className="text-gray-600 font-sans text-sm">123, Luxury Heights, Bandra West, Mumbai - 400050</p>
                                </div>
                            </div>

                            {/* Your Items */}
                            <div className="bg-white/80 backdrop-blur-xl rounded-[2rem] p-8 shadow-sm border border-white/50">
                                <h3 className="text-xl font-serif font-bold text-gray-800 mb-6 flex items-center gap-3">
                                    <Package className="text-amber-600 w-5 h-5" /> Your Items ({totalItems})
                                </h3>
                                <div className="space-y-5">
                                    {items.map(item => (
                                        <div key={item.id} className="flex gap-5 items-center border-b border-gray-100 pb-5">
                                            <div className="relative w-20 h-20 rounded-2xl overflow-hidden bg-amber-50 shrink-0">
                                                <Image src={item.image} alt={item.name} fill className="object-contain p-2" />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="font-bold text-gray-800 truncate">{item.name}</p>
                                                <p className="text-xs text-amber-600 font-sans uppercase tracking-wide font-bold">{item.category}</p>
                                                <p className="text-xs text-gray-500 font-sans">{item.material}</p>
                                            </div>
                                            <div className="text-right shrink-0">
                                                <p className="font-bold text-gray-800 font-sans">₹{(item.price * item.quantity).toLocaleString()}</p>
                                                <p className="text-xs text-gray-500 font-sans">Qty: {item.quantity}</p>
                                                <button onClick={() => removeFromCart(item.id)} className="text-red-400 hover:text-red-600 mt-1">
                                                    <Trash2 className="w-3.5 h-3.5" />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Payment Method */}
                            <div className="bg-white/80 backdrop-blur-xl rounded-[2rem] p-8 shadow-sm border border-white/50">
                                <h3 className="text-xl font-serif font-bold text-gray-800 mb-6 flex items-center gap-3">
                                    <CreditCard className="text-amber-600 w-5 h-5" /> Payment Method
                                </h3>
                                <div className="space-y-3">
                                    {["Credit / Debit Card", "UPI", "Net Banking", "Cash on Delivery"].map((method, i) => (
                                        <label key={i} className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all ${i === 0 ? 'border-amber-300 bg-amber-50/30' : 'border-gray-100 hover:border-amber-200 bg-white'}`}>
                                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${i === 0 ? 'border-amber-500 bg-white' : 'border-gray-300'}`}>
                                                {i === 0 && <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />}
                                            </div>
                                            <span className="font-sans text-gray-700">{method}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Right: Order Summary */}
                        <div className="lg:col-span-1">
                            <div className="bg-white/80 backdrop-blur-xl rounded-[2rem] p-8 shadow-sm border border-white/50 sticky top-24">
                                <h3 className="text-xl font-serif font-bold text-gray-800 mb-6">Order Summary</h3>
                                <div className="space-y-3 text-sm font-sans">
                                    <div className="flex justify-between text-gray-600">
                                        <span>Subtotal ({totalItems} items)</span>
                                        <span>₹{totalPrice.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-600">
                                        <span>Shipping</span>
                                        <span className="text-green-600 font-semibold">FREE</span>
                                    </div>
                                    <div className="flex justify-between text-gray-600">
                                        <span>Gift Wrapping</span>
                                        <span>₹199</span>
                                    </div>
                                    <div className="flex justify-between text-gray-600">
                                        <span>GST (3%)</span>
                                        <span>₹{Math.round(totalPrice * 0.03).toLocaleString()}</span>
                                    </div>
                                    <div className="border-t border-gray-100 pt-4 mt-4 flex justify-between font-bold text-lg text-gray-900">
                                        <span>Total</span>
                                        <span>₹{(totalPrice + 199 + Math.round(totalPrice * 0.03)).toLocaleString()}</span>
                                    </div>
                                </div>

                                <button
                                    onClick={handlePlaceOrder}
                                    className="mt-8 w-full bg-gray-900 text-white px-8 py-4 rounded-xl font-sans font-bold text-lg hover:bg-amber-600 transition-colors shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-95 transition-all"
                                >
                                    Place Order
                                </button>
                                <p className="text-xs text-gray-400 font-sans text-center mt-4">Secure checkout with 256-bit encryption</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
