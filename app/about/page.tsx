import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import { LightRays } from "@/components/magicui/light-rays";
import Marquee from "@/components/magicui/marquee";
import { RainbowButton } from "@/components/magicui/rainbow-button";
import { cn } from "@/lib/utils";

const designSkills = [
    "Figma",
    "Adobe XD",
    "Canva",
    "Prototyping",
    "Wireframing",
    "User Research",
    "UI Design",
];

const techSkills = [
    "HTML & CSS",
    "SQL",
    "Python",
    "Excel",
    "Power BI",
    "Data Mining",
    "Data Visualization",
    "React",
    "Next.js",
];

const SkillCard = ({ name, type }: { name: string; type: "Design" | "Technical" }) => {
    return (
        <div
            className={cn(
                "relative cursor-pointer overflow-hidden rounded-xl border p-4",
                "border-gray-950/[.1] bg-gray-950/[.01] hover:bg-gray-950/[.05]",
                "dark:border-gray-50/[.1] dark:bg-gray-50/[.10] dark:hover:bg-gray-50/[.15]",
                "flex items-center gap-2 min-w-[150px] justify-center"
            )}
        >
            <div className="flex flex-col">
                <span className="text-sm font-medium dark:text-white">
                    {name}
                </span>
            </div>
        </div>
    );
};

export default function AboutPage() {
    return (
        <div className="min-h-screen p-8 md:p-24 relative overflow-hidden">
            <LightRays
                className="absolute inset-0 z-0"
                count={10}
                color="rgba(120, 180, 255, 0.3)"
                blur={50}
                speed={12}
                length="80vh"
            />
            <div className="max-w-4xl mx-auto relative z-10">
                <Link href="/" className="inline-flex items-center text-muted-foreground hover:text-primary mb-8 transition-colors">
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
                </Link>

                <div className="grid md:grid-cols-[1fr_2fr] gap-12">
                    <div className="space-y-6">
                        <div className="p-1 rounded-2xl bg-gradient-to-br from-pink-500 via-purple-500 to-blue-500">
                            <div className="aspect-square rounded-2xl bg-neutral-100 overflow-hidden relative">
                                <img
                                    src="/profile-new.jpg"
                                    alt="Yazdani Nizami"
                                    className="object-cover w-full h-full"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-8">
                        <div>
                            <h1 className="text-4xl font-bold font-outfit mb-6">About Me</h1>
                            <div className="prose prose-neutral dark:prose-invert">
                                <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                                    Hello! I'm Yazdani Nizami, a passionate UI/UX Designer dedicated to creating intuitive and visually stunning digital experiences.
                                </p>
                                <p className="text-muted-foreground leading-relaxed mb-4">
                                    With a background in design and a keen eye for detail, I specialize in translating complex user needs into clean, functional, and aesthetic interfaces. My work spans across various industries including fashion, e-commerce, and data visualization.
                                </p>
                                <p className="text-muted-foreground leading-relaxed">
                                    I believe that great design is not just about how things look, but how they work. I strive to build products that are accessible, enjoyable, and meaningful to users.
                                </p>
                            </div>
                        </div>

                        <div>
                            <h2 className="text-2xl font-bold font-outfit mb-6">Skills & Tools</h2>

                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wider">Design</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {designSkills.map((skill) => (
                                            <span key={skill} className="inline-flex items-center rounded-md border px-2.5 py-0.5 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-primary/10 text-primary hover:bg-primary/20">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wider">Technical</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {techSkills.map((skill) => (
                                            <span key={skill} className="inline-flex items-center rounded-md border px-2.5 py-0.5 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="pt-4">
                            <a href="/resume.pdf" download="Yazdani_Nizami_Resume.pdf">
                                <RainbowButton>
                                    <Download className="mr-2 h-4 w-4" /> Download Resume
                                </RainbowButton>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
