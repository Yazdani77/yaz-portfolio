import { LightRays } from "@/components/magicui/light-rays";
import { CoolMode } from "@/components/magicui/cool-mode";
import { AuroraText } from "@/components/magicui/aurora-text";
import { RainbowButton } from "@/components/magicui/rainbow-button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Home() {
    return (
        <main className="relative flex min-h-screen flex-col items-center justify-center p-24 overflow-hidden">
            <LightRays
                className="absolute inset-0 z-0"
                count={10}
                color="rgba(120, 180, 255, 0.3)"
                blur={50}
                speed={12}
                length="80vh"
            />
            <div className="z-10 max-w-5xl w-full items-center justify-center font-mono text-sm flex flex-col gap-8">

                <Link href="/contact" className="group rounded-full border border-black/5 bg-neutral-100 text-base text-white transition-all ease-in hover:cursor-pointer hover:bg-neutral-200 dark:border-white/5 dark:bg-neutral-900 dark:hover:bg-neutral-800">
                    <div className="inline-flex items-center justify-center px-4 py-1 transition ease-out hover:text-neutral-600 hover:duration-300 hover:dark:text-neutral-400">
                        <span className="text-neutral-500">✨ Available for work</span>
                        <ArrowRight className="ml-1 size-3 transition-transform duration-300 ease-in-out group-hover:translate-x-0.5 text-neutral-500" />
                    </div>
                </Link>

                <h1 className="text-3xl sm:text-5xl md:text-7xl font-bold tracking-tight text-center font-outfit flex flex-col gap-2">
                    <span className="text-xl sm:text-3xl md:text-4xl text-muted-foreground">Hello, I'm</span>
                    <span className="whitespace-nowrap"><AuroraText>Yazdani Nizami</AuroraText></span>
                </h1>
                <p className="text-base sm:text-lg md:text-xl font-bold text-muted-foreground max-w-[700px] mx-auto font-inter px-6 leading-relaxed">
                    UI/UX Designer & Software Engineer designing exceptional digital experiences that blend aesthetics with functionality.
                </p>

                <div className="flex gap-4 mt-8">
                    <Link href="/projects">
                        <RainbowButton>View Projects</RainbowButton>
                    </Link>
                    <Link href="/contact">
                        <CoolMode>
                            <RainbowButton className="bg-white text-black border border-black/10 hover:bg-neutral-100 dark:bg-neutral-900 dark:text-white dark:border-white/10 dark:hover:bg-neutral-800 [background-image:none] animate-none">
                                Contact Me
                            </RainbowButton>
                        </CoolMode>
                    </Link>
                </div>

            </div>
        </main>
    );
}
