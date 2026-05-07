import { LightRays } from "@/components/magicui/light-rays";
import { CoolMode } from "@/components/magicui/cool-mode";
import { AuroraText } from "@/components/magicui/aurora-text";
import { RainbowButton } from "@/components/magicui/rainbow-button";
import { Particles } from "@/components/magicui/particles";
import { AnimatedShinyText } from "@/components/magicui/animated-shiny-text";
import { ArrowRight, ChevronDown } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function Home() {
    return (
        <main className="relative flex min-h-screen flex-col items-center justify-center p-6 md:p-24 overflow-hidden bg-background">
            {/* Background Effects */}
            <div className="absolute inset-0 z-0 overflow-hidden">
                {/* Subtle Grid */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />

                {/* Vibrant Colored Circles (Color Splash) */}
                <div className="absolute top-[-15%] left-[-10%] w-[50%] h-[50%] rounded-full bg-purple-400/50 blur-[120px] mix-blend-multiply dark:mix-blend-screen" />
                <div className="absolute top-[5%] right-[-10%] w-[45%] h-[45%] rounded-full bg-yellow-300/50 blur-[120px] mix-blend-multiply dark:mix-blend-screen" />
                <div className="absolute bottom-[-15%] left-[10%] w-[55%] h-[55%] rounded-full bg-pink-400/50 blur-[120px] mix-blend-multiply dark:mix-blend-screen" />
            </div>

            {/* Content */}
            <div className="z-10 max-w-5xl w-full flex flex-col items-center justify-center gap-10 text-center">

                {/* Status Badge */}
                <Link href="/contact" className="group">
                    <div className={cn(
                        "inline-flex items-center justify-center px-4 py-1.5",
                        "rounded-full border border-black/5 bg-neutral-100/50 backdrop-blur-sm",
                        "transition-all duration-300 ease-in-out hover:bg-neutral-200/50",
                        "dark:border-white/5 dark:bg-neutral-900/50 dark:hover:bg-neutral-800/50"
                    )}>
                        <AnimatedShinyText className="inline-flex items-center justify-center px-4 py-1 transition ease-out hover:text-neutral-600 hover:duration-300 hover:dark:text-neutral-400">
                            <span>✨ Available for work</span>
                            <ArrowRight className="ml-1 size-3 transition-transform duration-300 ease-in-out group-hover:translate-x-0.5" />
                        </AnimatedShinyText>
                    </div>
                </Link>

                {/* Hero Title */}
                <div className="space-y-4">
                    <h1 className="text-4xl sm:text-6xl md:text-8xl font-bold tracking-tight font-outfit flex flex-col gap-2">
                        <span className="text-xl sm:text-3xl md:text-4xl text-neutral-800 dark:text-neutral-200 font-medium">Hello, I'm</span>
                        <span className="whitespace-nowrap leading-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">
                            Yazdani Nizami
                        </span>
                    </h1>
                    <p className="text-lg sm:text-xl md:text-2xl text-neutral-700 dark:text-neutral-300 max-w-[800px] mx-auto font-inter px-6 leading-relaxed">
                        A passionate <span className="text-neutral-900 dark:text-neutral-100 font-semibold">UI/UX Designer & Software Engineer</span> crafting immersive digital experiences that bridge the gap between design and technology.
                    </p>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-6 mt-4">
                    <Link href="/projects">
                        <RainbowButton className="px-8 py-6 text-lg">
                            View Projects
                        </RainbowButton>
                    </Link>
                    <Link href="/contact">
                        <button className={cn(
                            "h-11 px-8 py-6 text-lg font-medium rounded-xl transition-all duration-300",
                            "bg-white text-black border border-black/10 hover:bg-neutral-50 hover:shadow-lg",
                            "dark:bg-neutral-900 dark:text-white dark:border-white/10 dark:hover:bg-neutral-800",
                            "flex items-center justify-center"
                        )}>
                            Contact Me
                        </button>
                    </Link>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
                <ChevronDown className="size-8 text-muted-foreground" />
            </div>
        </main>
    );
}
