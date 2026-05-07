"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
    LayoutDashboard, BarChart3, Users, Bell, Search,
    ArrowUpRight, ArrowDownRight, Activity, MoreHorizontal,
    ArrowLeft, PieChart, Wallet, Calendar, TrendingUp,
    ShoppingCart, Globe, RefreshCw, Filter
} from "lucide-react";
import { motion } from "framer-motion";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const REVENUE_DATA: Record<string, number[]> = {
    "30d": [40, 65, 45, 80, 55, 90, 70, 85, 60, 75, 50, 95],
    "7d": [70, 85, 60, 90, 80, 95, 88, 85, 60, 75, 50, 95],
    "1y": [30, 50, 40, 70, 55, 80, 65, 78, 58, 72, 48, 92],
};

const STATS: Record<string, { label: string; value: string; change: string; trend: string; icon: React.ElementType; color: string }[]> = {
    "30d": [
        { label: "Total Revenue", value: "$48,294", change: "+12.5%", trend: "up", icon: Wallet, color: "from-emerald-500 to-teal-500" },
        { label: "Active Users", value: "2,405", change: "+18.2%", trend: "up", icon: Users, color: "from-blue-500 to-indigo-500" },
        { label: "Bounce Rate", value: "42.3%", change: "-2.4%", trend: "down", icon: Activity, color: "from-orange-500 to-red-500" },
        { label: "Active Sessions", value: "12,234", change: "+8.1%", trend: "up", icon: BarChart3, color: "from-purple-500 to-pink-500" },
    ],
    "7d": [
        { label: "Total Revenue", value: "$12,841", change: "+7.2%", trend: "up", icon: Wallet, color: "from-emerald-500 to-teal-500" },
        { label: "Active Users", value: "891", change: "+10.4%", trend: "up", icon: Users, color: "from-blue-500 to-indigo-500" },
        { label: "Bounce Rate", value: "38.7%", change: "-4.1%", trend: "down", icon: Activity, color: "from-orange-500 to-red-500" },
        { label: "Active Sessions", value: "3,210", change: "+14.2%", trend: "up", icon: BarChart3, color: "from-purple-500 to-pink-500" },
    ],
    "1y": [
        { label: "Total Revenue", value: "$594,120", change: "+31.0%", trend: "up", icon: Wallet, color: "from-emerald-500 to-teal-500" },
        { label: "Active Users", value: "28,904", change: "+44.5%", trend: "up", icon: Users, color: "from-blue-500 to-indigo-500" },
        { label: "Bounce Rate", value: "45.8%", change: "+1.2%", trend: "up", icon: Activity, color: "from-orange-500 to-red-500" },
        { label: "Active Sessions", value: "142,009", change: "+22.4%", trend: "up", icon: BarChart3, color: "from-purple-500 to-pink-500" },
    ],
};

const TOP_PAGES = [
    { page: "/dashboard", views: "12,420", change: "+8%", status: "up" },
    { page: "/products", views: "9,812", change: "+3%", status: "up" },
    { page: "/checkout", views: "7,340", change: "-1%", status: "down" },
    { page: "/analytics", views: "5,215", change: "+22%", status: "up" },
    { page: "/settings", views: "2,104", change: "-5%", status: "down" },
];

const TRANSACTIONS = [
    { name: "Alex Morgan", email: "alex@example.com", status: "Completed", date: "May 06, 2025", amount: "$450.00", img: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" },
    { name: "Sarah Smith", email: "sarah@example.com", status: "Pending", date: "May 06, 2025", amount: "$120.50", img: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" },
    { name: "James Doe", email: "james@example.com", status: "Completed", date: "May 05, 2025", amount: "$950.00", img: "https://api.dicebear.com/7.x/avataaars/svg?seed=James" },
    { name: "Emily Davis", email: "emily@example.com", status: "Failed", date: "May 05, 2025", amount: "$35.00", img: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily" },
    { name: "Aryan Patel", email: "aryan@example.com", status: "Completed", date: "May 04, 2025", amount: "$780.00", img: "https://api.dicebear.com/7.x/avataaars/svg?seed=Aryan" },
];

const NAV_ITEMS = [
    { icon: LayoutDashboard, label: "Dashboard", active: true },
    { icon: BarChart3, label: "Analytics", active: false },
    { icon: Wallet, label: "Revenue", active: false },
    { icon: Users, label: "Customers", active: false },
    { icon: PieChart, label: "Reports", active: false },
    { icon: Globe, label: "Traffic", active: false },
];

export default function AnalyticsDashboard() {
    const [mounted, setMounted] = useState(false);
    const [range, setRange] = useState<"7d" | "30d" | "1y">("30d");
    const [activeNav, setActiveNav] = useState(0);
    const [refreshing, setRefreshing] = useState(false);
    const [search, setSearch] = useState("");

    useEffect(() => { setMounted(true); }, []);

    const handleRefresh = () => {
        setRefreshing(true);
        setTimeout(() => setRefreshing(false), 1200);
    };

    if (!mounted) return null;

    const stats = STATS[range];
    const chartData = REVENUE_DATA[range];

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

                    <nav className="flex-1 px-4 py-6 space-y-1">
                        {NAV_ITEMS.map((item, index) => (
                            <button
                                key={index}
                                onClick={() => setActiveNav(index)}
                                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group ${activeNav === index
                                    ? "bg-gradient-to-r from-indigo-600/20 to-purple-600/20 border border-white/10 text-white shadow-lg shadow-indigo-500/10"
                                    : "text-gray-400 hover:bg-white/5 hover:text-white"
                                    }`}
                            >
                                <item.icon className={`w-5 h-5 ${activeNav === index ? "text-indigo-400" : "group-hover:text-white transition-colors"}`} />
                                <span className="hidden lg:block font-medium">{item.label}</span>
                                {activeNav === index && (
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
                    <header className="h-20 border-b border-white/10 bg-white/5 backdrop-blur-md flex items-center justify-between px-8 shrink-0">
                        <div className="flex items-center gap-4 flex-1">
                            <div className="relative w-full max-w-md hidden md:block">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <input
                                    type="text"
                                    value={search}
                                    onChange={e => setSearch(e.target.value)}
                                    placeholder="Search reports, users, metrics..."
                                    className="w-full bg-white/5 border border-white/10 rounded-full pl-10 pr-4 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
                                />
                            </div>
                        </div>

                        <div className="flex items-center gap-6">
                            <button onClick={handleRefresh} className={`text-gray-400 hover:text-white transition-colors ${refreshing ? "animate-spin" : ""}`}>
                                <RefreshCw className="w-5 h-5" />
                            </button>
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
                            {/* Title + Date Range */}
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                <div>
                                    <h1 className="text-3xl font-bold text-white mb-1">Overview</h1>
                                    <p className="text-gray-400">Welcome back, Yazdani! Here's what's happening.</p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="flex bg-white/5 border border-white/10 rounded-xl p-1 gap-1">
                                        {(["7d", "30d", "1y"] as const).map(r => (
                                            <button key={r} onClick={() => setRange(r)}
                                                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${range === r ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/25" : "text-gray-400 hover:text-white"}`}>
                                                {r === "7d" ? "7 Days" : r === "30d" ? "30 Days" : "1 Year"}
                                            </button>
                                        ))}
                                    </div>
                                    <button className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm font-medium text-gray-300 hover:bg-white/10 transition-colors flex items-center gap-2">
                                        <Filter className="w-4 h-4" /> Filter
                                    </button>
                                </div>
                            </div>

                            {/* Stats Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                {stats.map((stat, index) => (
                                    <motion.div
                                        key={`${range}-${index}`}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.08 }}
                                        className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:bg-white/[0.08] transition-all group cursor-pointer"
                                    >
                                        <div className="flex justify-between items-start mb-4">
                                            <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color}`}>
                                                <stat.icon className="w-5 h-5 text-white" />
                                            </div>
                                            <div className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${stat.trend === "up" ? "bg-emerald-500/20 text-emerald-400" : "bg-red-500/20 text-red-400"}`}>
                                                {stat.trend === "up" ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                                                {stat.change}
                                            </div>
                                        </div>
                                        <h3 className="text-gray-400 text-sm font-medium mb-1">{stat.label}</h3>
                                        <p className="text-3xl font-bold text-white tracking-tight">{stat.value}</p>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Charts Row */}
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                                {/* Revenue Bar Chart */}
                                <motion.div
                                    key={range}
                                    initial={{ opacity: 0, scale: 0.97 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.3 }}
                                    className="lg:col-span-2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6"
                                >
                                    <div className="flex items-center justify-between mb-6">
                                        <div>
                                            <h3 className="text-lg font-bold text-white">Revenue Analytics</h3>
                                            <p className="text-sm text-gray-400">
                                                {range === "7d" ? "Last 7 days" : range === "30d" ? "Last 30 days" : "Last 12 months"}
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-2 text-xs text-gray-400">
                                            <span className="w-3 h-3 rounded-full bg-indigo-500 inline-block" /> Revenue
                                        </div>
                                    </div>

                                    <div className="h-56 w-full flex items-end justify-between gap-1.5 px-2">
                                        {chartData.map((height, i) => (
                                            <div key={i} className="w-full h-full flex flex-col justify-end group relative">
                                                {/* Tooltip */}
                                                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-[10px] px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                                                    {height}%
                                                </div>
                                                <div className="relative w-full bg-white/5 rounded-t-md overflow-hidden">
                                                    <motion.div
                                                        key={`${range}-${i}`}
                                                        initial={{ height: 0 }}
                                                        animate={{ height: `${height * 1.8}px` }}
                                                        transition={{ duration: 0.8, delay: i * 0.04, ease: "easeOut" }}
                                                        className="w-full bg-gradient-to-t from-indigo-600/60 to-purple-500/60 group-hover:from-indigo-500 group-hover:to-purple-400 transition-all duration-300"
                                                    >
                                                        <div className="absolute top-0 left-0 right-0 h-[2px] bg-white/30" />
                                                    </motion.div>
                                                </div>
                                                <span className="text-[9px] text-gray-600 text-center mt-1.5 group-hover:text-gray-400 transition-colors">
                                                    {MONTHS[i]}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>

                                {/* Traffic Sources */}
                                <motion.div
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.4 }}
                                    className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6"
                                >
                                    <h3 className="text-lg font-bold text-white mb-6">Traffic Sources</h3>
                                    <div className="space-y-5">
                                        {[
                                            { label: "Direct", value: 45, color: "bg-indigo-500" },
                                            { label: "Social Media", value: 32, color: "bg-purple-500" },
                                            { label: "Referral", value: 15, color: "bg-pink-500" },
                                            { label: "Organic Search", value: 8, color: "bg-cyan-500" },
                                        ].map((item, index) => (
                                            <div key={index} className="space-y-2">
                                                <div className="flex justify-between text-sm">
                                                    <span className="text-gray-300">{item.label}</span>
                                                    <span className="text-white font-medium">{item.value}%</span>
                                                </div>
                                                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                                                    <motion.div
                                                        initial={{ width: 0 }}
                                                        animate={{ width: `${item.value}%` }}
                                                        transition={{ duration: 1, delay: 0.6 + (index * 0.1) }}
                                                        className={`h-full rounded-full ${item.color}`}
                                                    />
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Quick Insight */}
                                    <div className="mt-8 p-4 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 rounded-xl">
                                        <div className="flex items-center gap-2 mb-2">
                                            <TrendingUp className="w-4 h-4 text-indigo-400" />
                                            <span className="text-xs font-medium text-indigo-300">AI Insight</span>
                                        </div>
                                        <p className="text-xs text-gray-400 leading-relaxed">
                                            Social media traffic is up <span className="text-white font-bold">12%</span> this week. Consider boosting ad spend.
                                        </p>
                                    </div>
                                </motion.div>
                            </div>

                            {/* Top Pages + Transactions */}
                            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                                {/* Top Pages */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.5 }}
                                    className="lg:col-span-2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6"
                                >
                                    <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                                        <Globe className="w-5 h-5 text-indigo-400" /> Top Pages
                                    </h3>
                                    <div className="space-y-3">
                                        {TOP_PAGES.map((p, i) => (
                                            <div key={i} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0 group hover:bg-white/5 rounded-lg px-2 -mx-2 cursor-pointer transition-colors">
                                                <div>
                                                    <p className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">{p.page}</p>
                                                    <p className="text-xs text-gray-500">{p.views} views</p>
                                                </div>
                                                <span className={`text-xs font-bold ${p.status === "up" ? "text-emerald-400" : "text-red-400"}`}>{p.change}</span>
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>

                                {/* Transactions Table */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.6 }}
                                    className="lg:col-span-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden"
                                >
                                    <div className="p-6 border-b border-white/10 flex items-center justify-between">
                                        <h3 className="text-lg font-bold text-white">Recent Transactions</h3>
                                        <button className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors">View All</button>
                                    </div>
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left">
                                            <thead className="bg-white/5 text-gray-400 text-xs uppercase tracking-wider">
                                                <tr>
                                                    <th className="px-5 py-3 font-medium">Customer</th>
                                                    <th className="px-5 py-3 font-medium">Status</th>
                                                    <th className="px-5 py-3 font-medium text-right">Amount</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-white/5">
                                                {TRANSACTIONS.map((row, index) => (
                                                    <tr key={index} className="hover:bg-white/5 transition-colors group cursor-pointer">
                                                        <td className="px-5 py-3">
                                                            <div className="flex items-center gap-3">
                                                                <img src={row.img} alt={row.name} className="w-8 h-8 rounded-full bg-white/10" />
                                                                <div>
                                                                    <p className="text-sm font-medium text-white">{row.name}</p>
                                                                    <p className="text-xs text-gray-500">{row.date}</p>
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td className="px-5 py-3">
                                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${row.status === "Completed" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" :
                                                                    row.status === "Pending" ? "bg-amber-500/10  text-amber-400  border-amber-500/20" :
                                                                        "bg-red-500/10    text-red-400    border-red-500/20"}`}>
                                                                {row.status}
                                                            </span>
                                                        </td>
                                                        <td className="px-5 py-3 text-right text-sm font-bold text-white">{row.amount}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
