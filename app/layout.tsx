import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
    title: "Yazdani Nizami | UI/UX Designer",
    description: "Portfolio of Yazdani Nizami, a UI/UX Designer specializing in web and mobile interfaces.",
};

import { SiteHeader } from "@/components/site-header";

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={cn(inter.variable, outfit.variable, "font-sans antialiased min-h-screen flex flex-col relative")}>
                <div className="fixed inset-0 -z-10 h-full w-full bg-white bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-40"></div>
                <div className="fixed inset-0 -z-20 h-full w-full bg-gradient-to-br from-rose-100/50 via-purple-100/50 to-cyan-100/50 animate-gradient-xy"></div>

                {/* Moving Blobs */}
                <div className="fixed top-0 -left-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
                <div className="fixed top-0 -right-4 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
                <div className="fixed -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
                <SiteHeader />
                <div className="flex-1 relative z-10">{children}</div>
            </body>
        </html>
    );
}
