"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Search, MapPin, ShoppingCart, Star, Clock, Bike, ChevronRight, TrendingUp, Percent, Smartphone, Package, Zap, Users, Award, Heart } from "lucide-react";
import { useState } from "react";

const cuisines = [
    { name: "North Indian", icon: "🍛", image: "/food-north-indian.png", color: "from-orange-400 to-red-500", description: "Rich, aromatic curries" },
    { name: "South Indian", icon: "🥘", image: "/food-south-indian.png", color: "from-green-400 to-teal-500", description: "Crispy dosas & idlis" },
    { name: "Italian", icon: "🍕", image: "/food-italian.png", color: "from-red-400 to-pink-500", description: "Pizza & pasta perfection" },
    { name: "Chinese", icon: "🥡", color: "from-yellow-400 to-orange-500", description: "Wok-tossed delights" },
    { name: "Fast Food", icon: "🍔", color: "from-yellow-500 to-red-500", description: "Quick bites, big taste" },
    { name: "Desserts", icon: "🍰", color: "from-pink-400 to-purple-500", description: "Sweet indulgence" },
];

const restaurants = [
    {
        name: "Spice Junction",
        cuisine: "North Indian, Mughlai",
        rating: 4.5,
        deliveryTime: "30-35 mins",
        price: "₹300 for two",
        offer: "50% OFF up to ₹100",
        image: "/food-north-indian.png",
        distance: "2.5 km",
        popular: true
    },
    {
        name: "Dosa Palace",
        cuisine: "South Indian, Breakfast",
        rating: 4.7,
        deliveryTime: "25-30 mins",
        price: "₹200 for two",
        offer: "40% OFF up to ₹80",
        image: "/food-south-indian.png",
        distance: "1.8 km",
        popular: true
    },
    {
        name: "La Bella Italia",
        cuisine: "Italian, Pizza, Pasta",
        rating: 4.6,
        deliveryTime: "35-40 mins",
        price: "₹500 for two",
        offer: "60% OFF up to ₹120",
        image: "/food-italian.png",
        distance: "3.2 km",
        popular: true
    },
    {
        name: "Dragon Wok",
        cuisine: "Chinese, Asian",
        rating: 4.4,
        deliveryTime: "30-35 mins",
        price: "₹350 for two",
        offer: "FREE DELIVERY",
        distance: "2.1 km",
        popular: false
    },
    {
        name: "Burger Barn",
        cuisine: "Fast Food, Burgers",
        rating: 4.3,
        deliveryTime: "20-25 mins",
        price: "₹250 for two",
        offer: "50% OFF up to ₹100",
        distance: "1.5 km",
        popular: false
    },
    {
        name: "Sweet Treats",
        cuisine: "Desserts, Bakery",
        rating: 4.8,
        deliveryTime: "25-30 mins",
        price: "₹300 for two",
        offer: "30% OFF up to ₹75",
        distance: "2.8 km",
        popular: false
    },
];

const features = [
    { icon: Zap, title: "Lightning Fast", description: "Get your food delivered in 30 minutes or less", color: "from-yellow-400 to-orange-500" },
    { icon: Package, title: "Safe Packaging", description: "Hygienic and tamper-proof packaging", color: "from-green-400 to-teal-500" },
    { icon: Award, title: "Best Quality", description: "Only the finest restaurants on our platform", color: "from-purple-400 to-pink-500" },
    { icon: Users, title: "24/7 Support", description: "We're here to help anytime you need", color: "from-blue-400 to-cyan-500" },
];

const testimonials = [
    { name: "Priya Sharma", location: "Bangalore", rating: 5, text: "Best food delivery app! Always on time and the food quality is amazing.", avatar: "👩" },
    { name: "Rahul Verma", location: "Mumbai", rating: 5, text: "Love the variety of cuisines. My go-to app for ordering food!", avatar: "👨" },
    { name: "Sneha Patel", location: "Delhi", rating: 5, text: "Super fast delivery and great offers. Highly recommended!", avatar: "👩‍🦱" },
];

export default function TasteIndiaPage() {
    const [selectedCuisine, setSelectedCuisine] = useState<string>("All");

    const filteredRestaurants = selectedCuisine === "All"
        ? restaurants
        : restaurants.filter(r => r.cuisine.toLowerCase().includes(selectedCuisine.toLowerCase()));

    return (
        <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-red-50 relative overflow-hidden">
            {/* Animated Background Blobs */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-br from-orange-300/30 to-red-300/30 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-pink-300/30 to-orange-300/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
                <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-gradient-to-br from-amber-300/20 to-yellow-300/20 rounded-full blur-3xl animate-pulse delay-500"></div>
            </div>

            {/* Header */}
            <header className="bg-white/80 backdrop-blur-xl shadow-lg sticky top-0 z-50 border-b border-orange-200/50">
                <div className="max-w-7xl mx-auto px-6 py-5">
                    <div className="flex items-center justify-between">
                        <Link href="/projects" className="flex items-center text-gray-600 hover:text-orange-600 transition-all duration-300 group">
                            <ArrowLeft className="mr-2 h-5 w-5 group-hover:-translate-x-1 transition-transform" />
                            <span className="font-medium">Back to Projects</span>
                        </Link>
                        <div className="flex items-center gap-3">
                            <div className="text-5xl animate-bounce">🍽️</div>
                            <h1 className="text-4xl font-black bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 bg-clip-text text-transparent drop-shadow-sm">
                                TasteIndia
                            </h1>
                        </div>
                        <div className="flex items-center gap-6">
                            <MapPin className="h-6 w-6 text-orange-600 hover:scale-110 transition-transform cursor-pointer" />
                            <Heart className="h-6 w-6 text-gray-600 hover:text-red-500 hover:fill-red-500 hover:scale-110 cursor-pointer transition-all" />
                            <div className="relative group">
                                <ShoppingCart className="h-6 w-6 text-gray-600 cursor-pointer hover:text-orange-600 hover:scale-110 transition-all" />
                                <span className="absolute -top-2 -right-2 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold shadow-lg group-hover:scale-110 transition-transform">0</span>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="max-w-7xl mx-auto px-6 py-20 relative">
                {/* Floating Food Emojis */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-10 left-20 text-6xl animate-bounce delay-100">🍕</div>
                    <div className="absolute top-40 right-32 text-5xl animate-bounce delay-300">🍔</div>
                    <div className="absolute bottom-32 left-40 text-5xl animate-bounce delay-500">🍜</div>
                    <div className="absolute bottom-20 right-20 text-6xl animate-bounce delay-700">🍰</div>
                </div>

                <div className="text-center relative z-10">
                    <div className="inline-block mb-4 px-6 py-2 bg-gradient-to-r from-orange-500 to-red-500 rounded-full text-white font-semibold shadow-xl animate-pulse">
                        🔥 India's #1 Food Delivery Platform
                    </div>
                    <h2 className="text-7xl md:text-8xl font-black mb-6 leading-tight overflow-hidden">
                        <span className="block bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 bg-clip-text text-transparent drop-shadow-2xl animate-slide-in-left animate-float">
                            Delicious Food,
                        </span>
                        <span className="block bg-gradient-to-r from-pink-600 via-purple-600 to-orange-600 bg-clip-text text-transparent drop-shadow-2xl animate-slide-in-right animate-float-delayed">
                            Delivered Fast
                        </span>
                    </h2>
                    <p className="text-gray-700 text-2xl mb-10 leading-relaxed max-w-3xl mx-auto font-medium">
                        Order from <span className="text-orange-600 font-bold">1000+ restaurants</span> across India.
                        <br />Fast delivery, amazing offers, and unforgettable taste.
                    </p>

                    {/* Search Bar */}
                    <div className="flex items-center justify-center gap-4 mb-12 max-w-4xl mx-auto">
                        <div className="flex-1 relative group">
                            <MapPin className="absolute left-5 top-1/2 transform -translate-y-1/2 h-6 w-6 text-orange-600 group-hover:scale-110 transition-transform" />
                            <input
                                type="text"
                                placeholder="Enter your delivery location..."
                                className="w-full pl-14 pr-6 py-5 border-3 border-orange-300 rounded-2xl focus:outline-none focus:ring-4 focus:ring-orange-400 focus:border-orange-500 text-lg shadow-xl bg-white/90 backdrop-blur-sm transition-all"
                            />
                        </div>
                        <button className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 text-white px-10 py-5 rounded-2xl text-xl font-bold hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center gap-3 group">
                            <Search className="h-6 w-6 group-hover:rotate-12 transition-transform" />
                            Find Food
                        </button>
                    </div>

                    {/* Stats */}
                    <div className="flex items-center justify-center gap-12 flex-wrap">
                        <div className="bg-white/80 backdrop-blur-sm px-8 py-4 rounded-2xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all">
                            <div className="flex items-center gap-3">
                                <Star className="h-7 w-7 fill-yellow-400 text-yellow-400 animate-pulse" />
                                <div className="text-left">
                                    <p className="text-3xl font-black bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">4.8</p>
                                    <p className="text-sm text-gray-600 font-medium">Average Rating</p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white/80 backdrop-blur-sm px-8 py-4 rounded-2xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all">
                            <div className="flex items-center gap-3">
                                <Users className="h-7 w-7 text-orange-600 animate-pulse" />
                                <div className="text-left">
                                    <p className="text-3xl font-black bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">10M+</p>
                                    <p className="text-sm text-gray-600 font-medium">Happy Customers</p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white/80 backdrop-blur-sm px-8 py-4 rounded-2xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all">
                            <div className="flex items-center gap-3">
                                <Package className="h-7 w-7 text-orange-600 animate-pulse" />
                                <div className="text-left">
                                    <p className="text-3xl font-black bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">50M+</p>
                                    <p className="text-sm text-gray-600 font-medium">Orders Delivered</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Cuisines */}
            <section className="max-w-7xl mx-auto px-6 py-16 relative">
                <div className="text-center mb-12">
                    <div className="inline-block px-6 py-2 bg-gradient-to-r from-orange-100 to-red-100 rounded-full mb-4">
                        <span className="text-orange-600 font-semibold">🍽️ Explore Our Menu</span>
                    </div>
                    <h3 className="text-5xl md:text-6xl font-black mb-4 bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 bg-clip-text text-transparent">
                        Cuisines You'll Love
                    </h3>
                    <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                        From traditional Indian flavors to international delights
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {cuisines.map((cuisine, index) => (
                        <div
                            key={index}
                            onClick={() => setSelectedCuisine(cuisine.name)}
                            className={`relative bg-white rounded-3xl overflow-hidden cursor-pointer transition-all duration-500 group ${selectedCuisine === cuisine.name
                                ? "ring-4 ring-orange-500 shadow-2xl shadow-orange-500/50 scale-105"
                                : "hover:shadow-2xl hover:scale-105 shadow-lg"
                                }`}
                        >
                            <div className="relative h-72 overflow-hidden">
                                {cuisine.image ? (
                                    <Image
                                        src={cuisine.image}
                                        alt={cuisine.name}
                                        fill
                                        className="object-cover group-hover:scale-125 group-hover:rotate-2 transition-all duration-700"
                                    />
                                ) : (
                                    <div className={`w-full h-full bg-gradient-to-br ${cuisine.color} flex items-center justify-center relative`}>
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                                        <span className="text-9xl group-hover:scale-125 group-hover:rotate-12 transition-all duration-500">{cuisine.icon}</span>
                                    </div>
                                )}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent group-hover:from-black/90 transition-all duration-300"></div>

                                {/* Glow effect */}
                                <div className="absolute inset-0 bg-gradient-to-t from-orange-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform group-hover:translate-y-0 transition-transform">
                                    <h4 className="text-3xl font-black mb-2 drop-shadow-lg">{cuisine.name}</h4>
                                    <p className="text-sm opacity-90 font-medium">{cuisine.description}</p>
                                    <div className="mt-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <span className="text-xs bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">Explore Now →</span>
                                    </div>
                                </div>
                            </div>

                            {/* Selected indicator */}
                            {selectedCuisine === cuisine.name && (
                                <div className="absolute top-4 right-4 bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-xl flex items-center gap-2 animate-pulse">
                                    ✓ Selected
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </section>

            {/* How It Works */}
            <section className="max-w-7xl mx-auto px-6 py-16">
                <h3 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                    How It Works
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {features.map((feature, index) => {
                        const Icon = feature.icon;
                        return (
                            <div key={index} className="text-center">
                                <div className={`w-20 h-20 mx-auto bg-gradient-to-br ${feature.color} rounded-full flex items-center justify-center mb-4 hover:scale-110 transition-transform`}>
                                    <Icon className="h-10 w-10 text-white" />
                                </div>
                                <h4 className="font-bold text-xl text-gray-800 mb-2">{feature.title}</h4>
                                <p className="text-gray-600 text-sm">{feature.description}</p>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Popular Restaurants */}
            <section className="max-w-7xl mx-auto px-6 py-16 relative">
                <div className="flex items-center justify-between mb-12">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <TrendingUp className="h-10 w-10 text-orange-600" />
                            <h3 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 bg-clip-text text-transparent">
                                {selectedCuisine === "All" ? "Popular Restaurants" : `${selectedCuisine} Restaurants`}
                            </h3>
                        </div>
                        <p className="text-gray-600 ml-13">Handpicked favorites near you</p>
                    </div>
                    {selectedCuisine !== "All" && (
                        <button
                            onClick={() => setSelectedCuisine("All")}
                            className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-full font-semibold hover:shadow-xl hover:scale-105 transition-all flex items-center gap-2"
                        >
                            View All <ChevronRight className="h-5 w-5" />
                        </button>
                    )}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredRestaurants.map((restaurant, index) => (
                        <div key={index} className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-orange-500/20 transition-all duration-500 cursor-pointer group hover:scale-105">
                            <div className="relative h-64 bg-gradient-to-br from-orange-100 to-red-100 overflow-hidden">
                                {restaurant.image ? (
                                    <Image
                                        src={restaurant.image}
                                        alt={restaurant.name}
                                        fill
                                        className="object-cover group-hover:scale-125 group-hover:rotate-3 transition-all duration-700"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-8xl">
                                        {cuisines.find(c => restaurant.cuisine.includes(c.name))?.icon || "🍽️"}
                                    </div>
                                )}

                                {/* Gradient overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                                {/* Glow effect on hover */}
                                <div className="absolute inset-0 bg-gradient-to-t from-orange-500/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                                {restaurant.offer && (
                                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white px-4 py-3 flex items-center justify-center gap-2 font-bold shadow-lg">
                                        <Percent className="h-5 w-5 animate-pulse" />
                                        <span className="text-sm">{restaurant.offer}</span>
                                    </div>
                                )}

                                <Heart className="absolute top-4 right-4 h-7 w-7 text-white/80 hover:text-red-500 hover:fill-red-500 hover:scale-125 transition-all cursor-pointer drop-shadow-2xl" />
                            </div>
                            <div className="p-6">
                                <h4 className="font-black text-2xl text-gray-800 mb-2 group-hover:text-orange-600 transition-colors">{restaurant.name}</h4>
                                <p className="text-sm text-gray-600 mb-4 font-medium">{restaurant.cuisine}</p>
                                <div className="flex items-center justify-between text-sm mb-4">
                                    <div className="flex items-center gap-2 bg-gradient-to-r from-green-50 to-emerald-50 px-3 py-2 rounded-xl border border-green-200">
                                        <Star className="h-5 w-5 fill-green-600 text-green-600" />
                                        <span className="font-black text-green-700 text-base">{restaurant.rating}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-gray-700">
                                        <Clock className="h-5 w-5 text-orange-600" />
                                        <span className="font-semibold">{restaurant.deliveryTime}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-gray-700">
                                        <Bike className="h-5 w-5 text-orange-600" />
                                        <span className="font-semibold">{restaurant.distance}</span>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                                    <p className="text-sm text-gray-500 font-medium">{restaurant.price}</p>
                                    <button className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-5 py-2 rounded-full text-sm font-bold hover:shadow-lg hover:scale-105 transition-all">
                                        Order Now
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Testimonials */}
            <section className="max-w-7xl mx-auto px-6 py-16">
                <h3 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                    What Our Customers Say
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <div key={index} className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all">
                            <div className="flex items-center gap-1 mb-4">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                                ))}
                            </div>
                            <p className="text-gray-700 mb-6 italic">"{testimonial.text}"</p>
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center text-2xl">
                                    {testimonial.avatar}
                                </div>
                                <div>
                                    <p className="font-bold text-gray-800">{testimonial.name}</p>
                                    <p className="text-sm text-gray-500">{testimonial.location}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* App Download */}
            <section className="max-w-7xl mx-auto px-6 py-16">
                <div className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 rounded-3xl p-12 text-white text-center">
                    <Smartphone className="h-16 w-16 mx-auto mb-6" />
                    <h3 className="text-4xl font-bold mb-4">Download Our App</h3>
                    <p className="text-lg mb-8 opacity-90">Get exclusive app-only offers and faster checkout</p>
                    <div className="flex items-center justify-center gap-4">
                        <button className="bg-white text-gray-800 px-8 py-4 rounded-full font-semibold hover:scale-105 transition-transform flex items-center gap-2">
                            <span className="text-2xl">📱</span> App Store
                        </button>
                        <button className="bg-white text-gray-800 px-8 py-4 rounded-full font-semibold hover:scale-105 transition-transform flex items-center gap-2">
                            <span className="text-2xl">🤖</span> Play Store
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-white/80 backdrop-blur-md border-t border-orange-100 mt-16">
                <div className="max-w-7xl mx-auto px-6 py-12">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                        <div>
                            <h4 className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent mb-4">TasteIndia</h4>
                            <p className="text-gray-600 text-sm">India's favorite food delivery platform. Delicious food, delivered fast.</p>
                        </div>
                        <div>
                            <h5 className="font-bold text-gray-800 mb-4">Company</h5>
                            <ul className="space-y-2 text-sm text-gray-600">
                                <li className="hover:text-orange-600 cursor-pointer">About Us</li>
                                <li className="hover:text-orange-600 cursor-pointer">Careers</li>
                                <li className="hover:text-orange-600 cursor-pointer">Team</li>
                            </ul>
                        </div>
                        <div>
                            <h5 className="font-bold text-gray-800 mb-4">For Restaurants</h5>
                            <ul className="space-y-2 text-sm text-gray-600">
                                <li className="hover:text-orange-600 cursor-pointer">Partner With Us</li>
                                <li className="hover:text-orange-600 cursor-pointer">Apps For You</li>
                            </ul>
                        </div>
                        <div>
                            <h5 className="font-bold text-gray-800 mb-4">Contact</h5>
                            <ul className="space-y-2 text-sm text-gray-600">
                                <li className="hover:text-orange-600 cursor-pointer">Help & Support</li>
                                <li className="hover:text-orange-600 cursor-pointer">Partner Support</li>
                            </ul>
                        </div>
                    </div>
                    <div className="border-t border-gray-200 pt-8 text-center">
                        <p className="text-gray-600 text-sm">© 2024 TasteIndia. All rights reserved. UI/UX Design by Yazdani Nizami</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
