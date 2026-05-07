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
            <body className={cn(inter.variable, outfit.variable, "font-sans antialiased min-h-screen flex flex-col relative bg-background")}>
                <SiteHeader />
                <div className="flex-1 relative z-10">{children}</div>
            </body>
        </html>
    );
}
