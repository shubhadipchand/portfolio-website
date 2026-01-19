"use client";

import { motion } from "framer-motion";
import { resume } from "@/data/resume";
import Section from "./ui/section";
import { GraduationCap } from "lucide-react";

export default function Education() {
    return (
        <Section id="education">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="space-y-12"
            >
                <h2 className="text-3xl md:text-4xl font-bold text-center">
                    <span className="border-b-4 border-cyan-500 pb-2">Education</span>
                </h2>

                <div className="grid gap-8 max-w-4xl mx-auto">
                    {resume.education.map((edu, index) => (
                        <div
                            key={index}
                            className="relative pl-8 md:pl-0"
                        >
                            <div className="hidden md:block absolute left-1/2 -translate-x-1/2 w-0.5 h-full bg-border -z-10" />

                            <div className={`md:flex items-center justify-between gap-10 ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}>
                                <div className="hidden md:block w-1/2" />

                                <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 w-8 h-8 rounded-full bg-cyan-500 flex items-center justify-center z-10">
                                    <GraduationCap className="w-4 h-4 text-white" />
                                </div>

                                <div className="bg-card border border-border p-6 rounded-xl shadow-lg md:w-1/2 hover:border-cyan-500/50 transition-colors">
                                    <h3 className="text-xl font-bold text-cyan-400">{edu.institution}</h3>
                                    <p className="text-lg font-medium mt-1">{edu.degree}</p>
                                    <div className="flex justify-between items-center mt-4 text-sm text-muted-foreground">
                                        <span>{edu.year}</span>
                                        <span className="bg-secondary px-3 py-1 rounded-full text-foreground">{edu.score}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>
        </Section>
    );
}
