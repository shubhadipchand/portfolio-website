"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { resume } from "@/data/resume";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import Section from "./ui/section";

export default function Hero() {
    return (
        <Section className="min-h-screen flex items-center justify-center pt-20">
            <div className="grid md:grid-cols-2 gap-10 items-center w-full">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-6 order-2 md:order-1"
                >
                    <h2 className="text-xl md:text-2xl font-medium text-cyan-400">Hello, I&apos;m</h2>
                    <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                        {resume.personalInfo.name}
                    </h1>
                    <p className="text-xl md:text-2xl text-muted-foreground">
                        {resume.personalInfo.role}
                    </p>
                    <p className="max-w-md text-muted-foreground/80 leading-relaxed">
                        {resume.personalInfo.summary}
                    </p>

                    <div className="flex gap-4 pt-4">
                        <a href={resume.personalInfo.github} target="_blank" rel="noopener noreferrer" className="p-3 bg-secondary rounded-full hover:bg-cyan-500/20 hover:text-cyan-400 transition-colors">
                            <Github className="w-6 h-6" />
                        </a>
                        <a href={resume.personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="p-3 bg-secondary rounded-full hover:bg-cyan-500/20 hover:text-cyan-400 transition-colors">
                            <Linkedin className="w-6 h-6" />
                        </a>
                        <a href={`mailto:${resume.personalInfo.email}`} className="p-3 bg-secondary rounded-full hover:bg-cyan-500/20 hover:text-cyan-400 transition-colors">
                            <Mail className="w-6 h-6" />
                        </a>
                    </div>

                    <div className="pt-6">
                        <a
                            href="#projects"
                            className="inline-flex items-center gap-2 bg-cyan-600 hover:bg-cyan-500 text-white px-6 py-3 rounded-full font-medium transition-colors"
                        >
                            View My Work <ArrowRight className="w-4 h-4" />
                        </a>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    className="order-1 md:order-2 flex justify-center md:justify-end"
                >
                    <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-cyan-500/20 shadow-2xl shadow-cyan-500/10">
                        <Image
                            src="/images/profile.jpg"
                            alt={resume.personalInfo.name}
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>
                </motion.div>
            </div>
        </Section>
    );
}
