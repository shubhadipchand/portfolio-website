"use client";

import { motion } from "framer-motion";
import { resume } from "@/data/resume";
import Section from "./ui/section";
import { Award } from "lucide-react";

export default function Certifications() {
    return (
        <Section id="about" className="bg-muted/30 rounded-3xl my-20"> {/* ID as about for nav link consistency, though it's certs */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="space-y-12"
            >
                <h2 className="text-3xl md:text-4xl font-bold text-center">
                    <span className="border-b-4 border-cyan-500 pb-2">Certifications & Experience</span>
                </h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {resume.certifications.map((cert, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="bg-card border border-border p-6 rounded-xl hover:border-cyan-500/50 transition-colors"
                        >
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-secondary rounded-full text-cyan-400">
                                    <Award className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg leading-tight mb-1">{cert.name}</h3>
                                    <p className="text-sm text-cyan-400 mb-2">{cert.issuer}</p>
                                    <p className="text-sm text-muted-foreground">{cert.description}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </Section>
    );
}
