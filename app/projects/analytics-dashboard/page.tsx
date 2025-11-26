"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
    LayoutDashboard,
    BarChart3,
    Users,
    Settings,
    Bell,
    Search,
    ArrowUpRight,
    ArrowDownRight,
    CreditCard,
    Activity,
    MoreHorizontal,
    ArrowLeft,
    PieChart,
    Wallet,
    Calendar
} from "lucide-react";
import { motion } from "framer-motion";

export default function AnalyticsDashboard() {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <div className="min-h-screen bg-[#0f172a] text-white font-sans selection:bg-indigo-500/30">
            {/* Background Gradients */}
            <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/20 rounded-full blur-[120px] animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px] animate-pulse delay-1000" />
                <div className="absolute top-[40%] left-[40%] w-[20%] h-[20%] bg-cyan-600/10 rounded-full blur-[100px] animate-pulse delay-500" />
            </div>

            <div className="relative z-10 flex h-screen overflow-hidden">
                {/* Sidebar */}
                <aside className="w-20 lg:w-64 hidden md:flex flex-col border-r border-white/10 bg-white/5 backdrop-blur-xl">
                    <div className="p-6 flex items-center gap-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
                            <Activity className="w-5 h-5 text-white" />
                        </div>
                        <span className="font-bold text-xl tracking-tight hidden lg:block bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                            Nexus<span className="font-light">AI</span>
                        </span>
                    </div>

                    <nav className="flex-1 px-4 py-6 space-y-2">
                        {[
                            { icon: LayoutDashboard, label: "Dashboard", active: true },
                            { icon: BarChart3, label: "Analytics", active: false },
                            { icon: Wallet, label: "Revenue", active: false },
                            { icon: Users, label: "Customers", active: false },
                            { icon: PieChart, label: "Reports", active: false },
                        ].map((item, index) => (
                            <button
                                key={index}
                                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group ${item.active
                                        ? "bg-gradient-to-r from-indigo-600/20 to-purple-600/20 border border-white/10 text-white shadow-lg shadow-indigo-500/10"
                                        : "text-gray-400 hover:bg-white/5 hover:text-white"
                                    }`}
                            >
                                <item.icon className={`w-5 h-5 ${item.active ? "text-indigo-400" : "group-hover:text-white transition-colors"}`} />
                                <span className="hidden lg:block font-medium">{item.label}</span>
                                {item.active && (
                                    <div className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-400 shadow-[0_0_8px_rgba(129,140,248,0.8)] hidden lg:block" />
                                )}
                            </button>
                        ))}
                    </nav>

                    <div className="p-4 border-t border-white/10">
                        <Link href="/projects" className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white transition-colors rounded-xl hover:bg-white/5">
                            <ArrowLeft className="w-5 h-5" />
                            <span className="hidden lg:block font-medium">Back to Portfolio</span>
                        </Link>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-1 flex flex-col overflow-hidden">
                    {/* Header */}
                    <header className="h-20 border-b border-white/10 bg-white/5 backdrop-blur-md flex items-center justify-between px-8">
                        <div className="flex items-center gap-4 flex-1">
                            <div className="relative w-full max-w-md hidden md:block">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Search analytics..."
                                    className="w-full bg-white/5 border border-white/10 rounded-full pl-10 pr-4 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
                                />
                            </div>
                        </div>

                        <div className="flex items-center gap-6">
                            <button className="relative text-gray-400 hover:text-white transition-colors">
                                <Bell className="w-5 h-5" />
                                <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                            </button>
                            <div className="flex items-center gap-3 pl-6 border-l border-white/10">
                                <div className="text-right hidden md:block">
                                    <p className="text-sm font-medium text-white">Yazdani Nizami</p>
                                    <p className="text-xs text-gray-400">Admin</p>
                                </div>
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 p-[2px]">
                                    <div className="w-full h-full rounded-full bg-[#0f172a] flex items-center justify-center overflow-hidden">
                                        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Yaz" alt="Profile" className="w-full h-full" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </header>

                    {/* Dashboard Content */}
                    <div className="flex-1 overflow-y-auto p-8 scrollbar-hide">
                        <div className="max-w-7xl mx-auto space-y-8">
                            {/* Title Section */}
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                <div>
                                    <h1 className="text-3xl font-bold text-white mb-1">Overview</h1>
                                    <p className="text-gray-400">Welcome back! Here's what's happening today.</p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <button className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm font-medium text-gray-300 hover:bg-white/10 transition-colors flex items-center gap-2">
                                        <Calendar className="w-4 h-4" />
                                        Last 30 Days
                                    </button>
                                    <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium transition-colors shadow-lg shadow-indigo-500/25">
                                        Download Report
                                    </button>
                                </div>
                            </div>

                            {/* Stats Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                {[
                                    { label: "Total Revenue", value: "$48,294", change: "+12.5%", trend: "up", icon: Wallet, color: "from-emerald-500 to-teal-500" },
                                    { label: "Active Users", value: "2,405", change: "+18.2%", trend: "up", icon: Users, color: "from-blue-500 to-indigo-500" },
                                    { label: "Bounce Rate", value: "42.3%", change: "-2.4%", trend: "down", icon: Activity, color: "from-orange-500 to-red-500" },
                                    { label: "Active Sessions", value: "12,234", change: "+8.1%", trend: "up", icon: BarChart3, color: "from-purple-500 to-pink-500" },
                                ].map((stat, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:bg-white/[0.07] transition-all group"
                                    >
                                        <div className="flex justify-between items-start mb-4">
                                            <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} bg-opacity-10`}>
                                                <stat.icon className="w-6 h-6 text-white" />
                                            </div>
                                            <div className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${stat.trend === "up" ? "bg-emerald-500/20 text-emerald-400" : "bg-red-500/20 text-red-400"
                                                }`}>
                                                {stat.trend === "up" ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                                                {stat.change}
                                            </div>
                                        </div>
                                        <h3 className="text-gray-400 text-sm font-medium mb-1">{stat.label}</h3>
                                        <p className="text-3xl font-bold text-white tracking-tight">{stat.value}</p>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Main Charts Section */}
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                                {/* Large Area Chart */}
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.4 }}
                                    className="lg:col-span-2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6"
                                >
                                    <div className="flex items-center justify-between mb-8">
                                        <div>
                                            <h3 className="text-lg font-bold text-white">Revenue Analytics</h3>
                                            <p className="text-sm text-gray-400">Monthly revenue performance</p>
                                        </div>
                                        <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                                            <MoreHorizontal className="w-5 h-5 text-gray-400" />
                                        </button>
                                    </div>

                                    {/* Custom CSS Chart */}
                                    <div className="h-64 w-full flex items-end justify-between gap-2 px-2">
                                        {[40, 65, 45, 80, 55, 90, 70, 85, 60, 75, 50, 95].map((height, i) => (
                                            <div key={i} className="w-full h-full flex flex-col justify-end group">
                                                <div className="relative w-full bg-white/5 rounded-t-lg overflow-hidden">
                                                    <motion.div
                                                        initial={{ height: 0 }}
                                                        animate={{ height: `${height}%` }}
                                                        transition={{ duration: 1, delay: i * 0.05, ease: "easeOut" }}
                                                        className="w-full bg-gradient-to-t from-indigo-600/50 to-purple-500/50 group-hover:from-indigo-500 group-hover:to-purple-400 transition-all duration-300 relative"
                                                    >
                                                        <div className="absolute top-0 left-0 right-0 h-[2px] bg-white/30" />
                                                    </motion.div>
                                                </div>
                                                <span className="text-xs text-gray-500 text-center mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][i]}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>

                                {/* Side Card - Traffic Sources */}
                                <motion.div
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.5 }}
                                    className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6"
                                >
                                    <h3 className="text-lg font-bold text-white mb-6">Traffic Sources</h3>
                                    <div className="space-y-6">
                                        {[
                                            { label: "Direct", value: "45%", color: "bg-indigo-500" },
                                            { label: "Social Media", value: "32%", color: "bg-purple-500" },
                                            { label: "Referral", value: "15%", color: "bg-pink-500" },
                                            { label: "Organic Search", value: "8%", color: "bg-cyan-500" },
                                        ].map((item, index) => (
                                            <div key={index} className="space-y-2">
                                                <div className="flex justify-between text-sm">
                                                    <span className="text-gray-300">{item.label}</span>
                                                    <span className="text-white font-medium">{item.value}</span>
                                                </div>
                                                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                                                    <motion.div
                                                        initial={{ width: 0 }}
                                                        animate={{ width: item.value }}
                                                        transition={{ duration: 1, delay: 0.5 + (index * 0.1) }}
                                                        className={`h-full rounded-full ${item.color}`}
                                                    />
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="mt-8 p-4 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 rounded-xl">
                                        <div className="flex items-center gap-3 mb-2">
                                            <div className="p-2 bg-indigo-500/20 rounded-lg">
                                                <Users className="w-4 h-4 text-indigo-400" />
                                            </div>
                                            <span className="text-sm font-medium text-indigo-300">New Insight</span>
                                        </div>
                                        <p className="text-xs text-gray-400 leading-relaxed">
                                            Social media traffic has increased by <span className="text-white font-bold">12%</span> this week. Consider boosting your ad spend.
                                        </p>
                                    </div>
                                </motion.div>
                            </div>

                            {/* Recent Transactions */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.6 }}
                                className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden"
                            >
                                <div className="p-6 border-b border-white/10 flex items-center justify-between">
                                    <h3 className="text-lg font-bold text-white">Recent Transactions</h3>
                                    <button className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors">View All</button>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left">
                                        <thead className="bg-white/5 text-gray-400 text-xs uppercase tracking-wider">
                                            <tr>
                                                <th className="px-6 py-4 font-medium">Customer</th>
                                                <th className="px-6 py-4 font-medium">Status</th>
                                                <th className="px-6 py-4 font-medium">Date</th>
                                                <th className="px-6 py-4 font-medium text-right">Amount</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-white/5">
                                            {[
                                                { name: "Alex Morgan", email: "alex@example.com", status: "Completed", date: "Nov 24, 2024", amount: "$450.00", img: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" },
                                                { name: "Sarah Smith", email: "sarah@example.com", status: "Pending", date: "Nov 24, 2024", amount: "$120.50", img: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" },
                                                { name: "James Doe", email: "james@example.com", status: "Completed", date: "Nov 23, 2024", amount: "$950.00", img: "https://api.dicebear.com/7.x/avataaars/svg?seed=James" },
                                                { name: "Emily Davis", email: "emily@example.com", status: "Failed", date: "Nov 23, 2024", amount: "$35.00", img: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily" },
                                            ].map((row, index) => (
                                                <tr key={index} className="hover:bg-white/5 transition-colors group">
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center gap-3">
                                                            <img src={row.img} alt={row.name} className="w-8 h-8 rounded-full bg-white/10" />
                                                            <div>
                                                                <p className="text-sm font-medium text-white">{row.name}</p>
                                                                <p className="text-xs text-gray-500">{row.email}</p>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${row.status === "Completed" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" :
                                                                row.status === "Pending" ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" :
                                                                    "bg-red-500/10 text-red-400 border border-red-500/20"
                                                            }`}>
                                                            {row.status}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4 text-sm text-gray-400">{row.date}</td>
                                                    <td className="px-6 py-4 text-right text-sm font-bold text-white">{row.amount}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
