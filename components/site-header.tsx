"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function SiteHeader() {
    const pathname = usePathname();

    if (pathname === "/wedding-invite") return null;

    const routes = [
        { href: "/", label: "Home" },
        { href: "/projects", label: "Projects" },
        { href: "/about", label: "About" },
        { href: "/contact", label: "Contact" },
    ];

    // Don't show header on home page if we want a clean landing, 
    // but for a portfolio, a consistent header is usually better.
    // Let's keep it on all pages but maybe transparent on home?
    // For simplicity and consistency, let's make it standard.

    return (
        <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-14 max-w-screen-2xl items-center">
                <div className="mr-4 hidden md:flex">
                    <Link href="/" className="mr-6 flex items-center space-x-2">
                        <span className="hidden font-bold font-outfit sm:inline-block">Yazdani.</span>
                    </Link>
                    <nav className="flex items-center gap-6 text-sm">
                        {routes.map((route) => (
                            <Link
                                key={route.href}
                                href={route.href}
                                className={cn(
                                    "transition-colors hover:text-foreground/80",
                                    pathname === route.href ? "text-foreground" : "text-foreground/60"
                                )}
                            >
                                {route.label}
                            </Link>
                        ))}
                        <a
                            href="/resume.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="transition-colors hover:text-foreground/80 text-foreground/60"
                        >
                            Resume
                        </a>
                    </nav>
                </div>
                {/* Mobile Menu Placeholder - for now simple links */}
                <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
                    <nav className="flex items-center md:hidden gap-4 text-sm">
                        {routes.map((route) => (
                            <Link
                                key={route.href}
                                href={route.href}
                                className={cn(
                                    "transition-colors hover:text-foreground/80",
                                    pathname === route.href ? "text-foreground" : "text-foreground/60"
                                )}
                            >
                                {route.label}
                            </Link>
                        ))}
                        <a
                            href="/resume.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="transition-colors hover:text-foreground/80 text-foreground/60"
                        >
                            Resume
                        </a>
                    </nav>
                </div>
            </div>
        </header>
    );
}
