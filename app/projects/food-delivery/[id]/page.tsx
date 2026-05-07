"use client";

import { useParams, useRouter } from "next/navigation";
import { restaurants, cuisines } from "../data";
import { useCart } from "../CartContext";
import { ArrowLeft, Star, Clock, Bike, ShoppingCart, Plus, Minus, Heart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function RestaurantPage() {
    const params = useParams();
    const router = useRouter();
    const restaurantId = params.id as string;
    const { items, addToCart, removeFromCart, totalItems, totalPrice } = useCart();

    const restaurant = restaurants.find(r => r.id === restaurantId);

    if (!restaurant) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-orange-50">
                <h1 className="text-4xl font-bold text-gray-800 mb-4">Restaurant Not Found</h1>
                <button onClick={() => router.push('/projects/food-delivery')} className="text-orange-600 hover:underline">
                    Go back to Food Delivery
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-orange-50/50 pb-32">
            {/* Header */}
            <header className="bg-white/80 backdrop-blur-xl shadow-sm sticky top-0 z-50 border-b border-orange-100">
                <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
                    <button onClick={() => router.push('/projects/food-delivery')} className="flex items-center text-gray-600 hover:text-orange-600 transition-colors">
                        <ArrowLeft className="mr-2 h-5 w-5" />
                        <span className="font-medium hidden sm:inline">Back</span>
                    </button>
                    <h1 className="text-xl font-bold text-gray-800 truncate px-4">{restaurant.name}</h1>
                    <Link href="/projects/food-delivery/checkout" className="relative group cursor-pointer block">
                        <ShoppingCart className="h-6 w-6 text-gray-600 hover:text-orange-600 transition-colors" />
                        {totalItems > 0 && (
                            <span className="absolute -top-2 -right-2 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold shadow-sm">
                                {totalItems}
                            </span>
                        )}
                    </Link>
                </div>
            </header>

            {/* Restaurant Info */}
            <div className="max-w-5xl mx-auto px-6 py-8">
                <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-orange-100 to-red-100 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/4"></div>

                    <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start md:items-center">
                        <div className="w-full md:w-1/3 h-48 relative rounded-2xl overflow-hidden shadow-md shrink-0 bg-orange-100">
                            {restaurant.image ? (
                                <Image src={restaurant.image} alt={restaurant.name} fill className="object-cover" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-6xl">
                                    {cuisines.find(c => restaurant.cuisine.includes(c.name))?.icon || "🍽️"}
                                </div>
                            )}
                        </div>

                        <div className="flex-1">
                            <div className="flex items-start justify-between mb-2">
                                <h2 className="text-3xl md:text-4xl font-black text-gray-800">{restaurant.name}</h2>
                                <Heart className="h-8 w-8 text-gray-300 hover:text-red-500 hover:fill-red-500 transition-colors cursor-pointer" />
                            </div>
                            <p className="text-gray-600 text-lg mb-6">{restaurant.cuisine}</p>

                            <div className="flex flex-wrap items-center gap-6 text-sm">
                                <div className="flex items-center gap-2 bg-green-50 px-4 py-2 rounded-xl border border-green-100">
                                    <Star className="h-5 w-5 fill-green-600 text-green-600" />
                                    <span className="font-bold text-green-700 text-lg">{restaurant.rating}</span>
                                </div>
                                <div className="flex items-center gap-2 text-gray-700 bg-gray-50 px-4 py-2 rounded-xl border border-gray-100">
                                    <Clock className="h-5 w-5 text-orange-600" />
                                    <span className="font-semibold">{restaurant.deliveryTime}</span>
                                </div>
                                <div className="flex items-center gap-2 text-gray-700 bg-gray-50 px-4 py-2 rounded-xl border border-gray-100">
                                    <Bike className="h-5 w-5 text-orange-600" />
                                    <span className="font-semibold">{restaurant.distance}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Menu Section */}
                <div className="mt-12">
                    <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                        <span className="text-orange-600">🍽️</span> Recommended Menu
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {restaurant.menu.map(item => {
                            const cartItem = items.find(i => i.id === item.id);
                            const quantity = cartItem?.quantity || 0;

                            return (
                                <div key={item.id} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex justify-between items-center group">
                                    <div className="flex-1 pr-4">
                                        <div className="flex items-center gap-2 mb-1">
                                            <div className={`w-4 h-4 rounded-sm border-2 flex items-center justify-center ${item.isVeg ? 'border-green-600' : 'border-red-600'}`}>
                                                <div className={`w-2 h-2 rounded-full ${item.isVeg ? 'bg-green-600' : 'bg-red-600'}`}></div>
                                            </div>
                                            <h4 className="font-bold text-lg text-gray-800 group-hover:text-orange-600 transition-colors">{item.name}</h4>
                                        </div>
                                        <p className="text-gray-500 text-sm mb-3 line-clamp-2">{item.description}</p>
                                        <p className="font-bold text-gray-800">₹{item.price}</p>
                                    </div>

                                    <div className="shrink-0">
                                        {quantity > 0 ? (
                                            <div className="flex items-center gap-3 bg-orange-50 border border-orange-200 rounded-xl p-1 shadow-sm">
                                                <button
                                                    onClick={() => removeFromCart(item.id)}
                                                    className="w-8 h-8 flex items-center justify-center bg-white rounded-lg text-orange-600 hover:bg-orange-100 transition-colors shadow-sm"
                                                >
                                                    <Minus className="h-4 w-4" />
                                                </button>
                                                <span className="font-bold text-orange-700 w-4 text-center">{quantity}</span>
                                                <button
                                                    onClick={() => addToCart(item, restaurant.id, restaurant.name)}
                                                    className="w-8 h-8 flex items-center justify-center bg-white rounded-lg text-orange-600 hover:bg-orange-100 transition-colors shadow-sm"
                                                >
                                                    <Plus className="h-4 w-4" />
                                                </button>
                                            </div>
                                        ) : (
                                            <button
                                                onClick={() => addToCart(item, restaurant.id, restaurant.name)}
                                                className="bg-white text-orange-600 border-2 border-orange-200 px-6 py-2 rounded-xl font-bold hover:bg-orange-50 hover:border-orange-300 transition-all shadow-sm"
                                            >
                                                ADD
                                            </button>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Floating Cart Bar */}
            {totalItems > 0 && (
                <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] z-50 animate-slide-up">
                    <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500 font-medium">{totalItems} ITEM{totalItems > 1 ? 'S' : ''}</p>
                            <p className="text-xl font-black text-gray-800">₹{totalPrice}</p>
                        </div>
                        <Link href="/projects/food-delivery/checkout">
                            <button className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-3 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all flex items-center gap-2">
                                View Cart <ChevronRight className="h-5 w-5" />
                            </button>
                        </Link>
                    </div>
                </div>
            )}
        </div>
    );
}

// Simple icon component since ChevronRight wasn't imported at the top
function ChevronRight(props: any) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
            <path d="m9 18 6-6-6-6" />
        </svg>
    );
}
