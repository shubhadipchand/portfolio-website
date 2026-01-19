"use client";

import { motion } from "framer-motion";
import { resume } from "@/data/resume";
import Section from "./ui/section";
import { Mail, MapPin, Phone, Github, Linkedin, ArrowUp } from "lucide-react";

export default function Contact() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer className="bg-muted/50 border-t border-border mt-20">
            <Section id="contact" className="py-16">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl font-bold mb-6">Let&apos;s Connect</h2>
                        <p className="text-muted-foreground mb-8 text-lg">
                            I&apos;m always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
                        </p>

                        <div className="space-y-4">
                            <a href={`mailto:${resume.personalInfo.email}`} className="flex items-center gap-4 text-foreground/80 hover:text-cyan-400 transition-colors">
                                <div className="p-3 bg-background rounded-full border border-border">
                                    <Mail className="w-5 h-5" />
                                </div>
                                {resume.personalInfo.email}
                            </a>
                            <div className="flex items-center gap-4 text-foreground/80">
                                <div className="p-3 bg-background rounded-full border border-border">
                                    <Phone className="w-5 h-5" />
                                </div>
                                {resume.personalInfo.phone}
                            </div>
                            <div className="flex items-center gap-4 text-foreground/80">
                                <div className="p-3 bg-background rounded-full border border-border">
                                    <MapPin className="w-5 h-5" />
                                </div>
                                {resume.personalInfo.location}
                            </div>
                        </div>

                        <div className="flex gap-4 mt-8">
                            <a href={resume.personalInfo.github} className="px-6 py-3 bg-background border border-border rounded-lg hover:border-cyan-500 hover:text-cyan-400 transition-colors flex items-center gap-2">
                                <Github className="w-5 h-5" /> GitHub
                            </a>
                            <a href={resume.personalInfo.linkedin} className="px-6 py-3 bg-background border border-border rounded-lg hover:border-cyan-500 hover:text-cyan-400 transition-colors flex items-center gap-2">
                                <Linkedin className="w-5 h-5" /> LinkedIn
                            </a>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="bg-card p-8 rounded-2xl border border-border shadow-lg"
                    >
                        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                            <div>
                                <label className="block text-sm font-medium mb-2">Name</label>
                                <input type="text" className="w-full px-4 py-3 bg-background rounded-lg border border-border focus:border-cyan-500 focus:outline-none transition-colors" placeholder="Your Name" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2">Email</label>
                                <input type="email" className="w-full px-4 py-3 bg-background rounded-lg border border-border focus:border-cyan-500 focus:outline-none transition-colors" placeholder="your@email.com" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2">Message</label>
                                <textarea rows={4} className="w-full px-4 py-3 bg-background rounded-lg border border-border focus:border-cyan-500 focus:outline-none transition-colors" placeholder="How can I help you?"></textarea>
                            </div>
                            <button className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-medium py-3 rounded-lg transition-colors">
                                Send Message
                            </button>
                        </form>
                    </motion.div>
                </div>

                <div className="mt-20 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
                    <p>© {new Date().getFullYear()} {resume.personalInfo.name}. All rights reserved.</p>
                    <button onClick={scrollToTop} className="flex items-center gap-2 hover:text-cyan-400 transition-colors">
                        Back to Top <ArrowUp className="w-4 h-4" />
                    </button>
                </div>
            </Section>
        </footer>
    );
}
