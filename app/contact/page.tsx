"use client";

import Link from "next/link";
import { ArrowLeft, Mail, MapPin, Phone } from "lucide-react";
import { RainbowButton } from "@/components/magicui/rainbow-button";
import { LightRays } from "@/components/magicui/light-rays";
import { useState } from "react";

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const { name, email, subject, message } = formData;

        // Construct the mailto link
        const mailtoLink = `mailto:yazdaninizami77@gmail.com?subject=${encodeURIComponent(subject || "Portfolio Inquiry")}&body=${encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
        )}`;

        // Open the email client
        window.location.href = mailtoLink;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.id]: e.target.value
        });
    };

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
            <div className="max-w-2xl mx-auto relative z-10">
                <Link href="/" className="inline-flex items-center text-muted-foreground hover:text-primary mb-8 transition-colors">
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
                </Link>

                <div className="space-y-2 mb-8">
                    <h1 className="text-4xl font-bold font-outfit">Get in Touch</h1>
                    <p className="text-muted-foreground">
                        Have a project in mind or just want to say hi? I'd love to hear from you.
                    </p>
                </div>

                <div className="grid gap-8">
                    <div className="bg-card border rounded-xl p-6 shadow-sm">
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-sm font-medium">Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                        placeholder="John Doe"
                                        required
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-sm font-medium">Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                        placeholder="john@example.com"
                                        required
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="subject" className="text-sm font-medium">Subject</label>
                                <input
                                    type="text"
                                    id="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                    placeholder="Project Inquiry"
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm font-medium">Message</label>
                                <textarea
                                    id="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                    placeholder="Tell me about your project..."
                                    required
                                ></textarea>
                            </div>
                            <RainbowButton className="w-full">
                                Send Message
                            </RainbowButton>
                        </form>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="flex flex-col items-center justify-center p-4 rounded-lg border bg-card text-center">
                            <Mail className="h-6 w-6 mb-2 text-primary" />
                            <span className="text-sm font-medium">Email</span>
                            <span className="text-xs text-muted-foreground">yazdaninizami77@gmail.com</span>
                        </div>
                        <div className="flex flex-col items-center justify-center p-4 rounded-lg border bg-card text-center">
                            <MapPin className="h-6 w-6 mb-2 text-primary" />
                            <span className="text-sm font-medium">Location</span>
                            <span className="text-xs text-muted-foreground">Available Remote</span>
                        </div>
                        <div className="flex flex-col items-center justify-center p-4 rounded-lg border bg-card text-center">
                            <Phone className="h-6 w-6 mb-2 text-primary" />
                            <span className="text-sm font-medium">Phone</span>
                            <span className="text-xs text-muted-foreground">+91-7760603216</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
