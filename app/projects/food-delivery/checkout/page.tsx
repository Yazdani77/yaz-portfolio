"use client";

import { useCart } from "../CartContext";
import { ArrowLeft, ShoppingBag, MapPin, CreditCard, CheckCircle2, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function CheckoutPage() {
    const { items, removeFromCart, totalItems, totalPrice, clearCart } = useCart();
    const router = useRouter();
    const [isPlaced, setIsPlaced] = useState(false);

    const handlePlaceOrder = () => {
        setIsPlaced(true);
        setTimeout(() => {
            clearCart();
            router.push('/projects/food-delivery');
        }, 3000);
    };

    if (isPlaced) {
        return (
            <div className="min-h-screen bg-orange-50 flex flex-col items-center justify-center p-6 text-center">
                <div className="bg-white p-10 rounded-3xl shadow-2xl max-w-md w-full animate-slide-up">
                    <CheckCircle2 className="w-24 h-24 text-green-500 mx-auto mb-6 animate-bounce" />
                    <h1 className="text-3xl font-black text-gray-800 mb-4">Order Placed!</h1>
                    <p className="text-gray-600 mb-8">Your delicious food is on the way. Redirecting to home...</p>
                    <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                        <div className="bg-green-500 h-full animate-progress"></div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-orange-50/50 pb-32">
            {/* Header */}
            <header className="bg-white/80 backdrop-blur-xl shadow-sm sticky top-0 z-50 border-b border-orange-100">
                <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
                    <button onClick={() => router.back()} className="flex items-center text-gray-600 hover:text-orange-600 transition-colors">
                        <ArrowLeft className="mr-2 h-5 w-5" />
                        <span className="font-medium">Back</span>
                    </button>
                    <h1 className="text-xl font-bold text-gray-800">Checkout</h1>
                    <div className="w-8"></div> {/* Spacer for centering */}
                </div>
            </header>

            <div className="max-w-3xl mx-auto px-6 py-8">
                {totalItems === 0 ? (
                    <div className="bg-white rounded-3xl p-12 text-center shadow-xl">
                        <ShoppingBag className="w-24 h-24 text-gray-300 mx-auto mb-6" />
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">Your cart is empty</h2>
                        <p className="text-gray-500 mb-8">Looks like you haven't added anything to your cart yet.</p>
                        <button
                            onClick={() => router.push('/projects/food-delivery')}
                            className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-3 rounded-xl font-bold hover:shadow-lg transition-all"
                        >
                            Browse Restaurants
                        </button>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {/* Delivery Address */}
                        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                                <MapPin className="text-orange-600" /> Delivery Address
                            </h3>
                            <div className="bg-orange-50 p-4 rounded-xl border border-orange-100">
                                <p className="font-bold text-gray-800 mb-1">Home</p>
                                <p className="text-gray-600 text-sm">123, Tech Park Road, Silicon Valley, Bangalore - 560001</p>
                            </div>
                        </div>

                        {/* Order Summary */}
                        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                                <ShoppingBag className="text-orange-600" /> Order Summary
                            </h3>
                            <div className="space-y-4">
                                {items.map(item => (
                                    <div key={item.id} className="flex justify-between items-center border-b border-gray-50 pb-4">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 mb-1">
                                                <div className={`w-3 h-3 rounded-sm border flex items-center justify-center ${item.isVeg ? 'border-green-600' : 'border-red-600'}`}>
                                                    <div className={`w-1.5 h-1.5 rounded-full ${item.isVeg ? 'bg-green-600' : 'bg-red-600'}`}></div>
                                                </div>
                                                <p className="font-bold text-gray-800">{item.name}</p>
                                            </div>
                                            <p className="text-xs text-gray-500">{item.restaurantName}</p>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <div className="text-sm font-medium text-gray-600">Qty: {item.quantity}</div>
                                            <div className="font-bold text-gray-800 w-16 text-right">₹{item.price * item.quantity}</div>
                                            <button onClick={() => removeFromCart(item.id)} className="text-red-400 hover:text-red-600">
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Bill Details */}
                            <div className="mt-6 space-y-2 text-sm">
                                <div className="flex justify-between text-gray-600">
                                    <span>Item Total</span>
                                    <span>₹{totalPrice}</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>Delivery Fee</span>
                                    <span>₹40</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>Taxes & Charges</span>
                                    <span>₹25</span>
                                </div>
                                <div className="flex justify-between font-black text-lg text-gray-800 pt-4 border-t border-gray-100 mt-4">
                                    <span>To Pay</span>
                                    <span>₹{totalPrice + 65}</span>
                                </div>
                            </div>
                        </div>

                        {/* Payment Method */}
                        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                                <CreditCard className="text-orange-600" /> Payment Method
                            </h3>
                            <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 flex items-center justify-between cursor-pointer hover:border-orange-300 transition-colors">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm">
                                        💳
                                    </div>
                                    <div>
                                        <p className="font-bold text-gray-800">Credit/Debit Card</p>
                                        <p className="text-xs text-gray-500">**** **** **** 1234</p>
                                    </div>
                                </div>
                                <div className="w-5 h-5 rounded-full border-4 border-orange-500 bg-white"></div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Bottom Action Bar */}
            {totalItems > 0 && !isPlaced && (
                <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] z-50">
                    <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500 font-medium">Total to pay</p>
                            <p className="text-2xl font-black text-gray-800">₹{totalPrice + 65}</p>
                        </div>
                        <button
                            onClick={handlePlaceOrder}
                            className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-10 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all"
                        >
                            Place Order
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
