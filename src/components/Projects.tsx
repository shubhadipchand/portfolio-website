"use client";

import { motion } from "framer-motion";
import { resume } from "@/data/resume";
import Section from "./ui/section";
import { ExternalLink, Github } from "lucide-react";

export default function Projects() {
    return (
        <Section id="projects">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="space-y-12"
            >
                <h2 className="text-3xl md:text-4xl font-bold text-center">
                    <span className="border-b-4 border-cyan-500 pb-2">Featured Projects</span>
                </h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {resume.projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="group bg-card border border-border rounded-xl overflow-hidden hover:border-cyan-500/50 transition-all flex flex-col"
                        >
                            {/* Fallback pattern since we don't have project images */}
                            <div className="h-48 bg-secondary/50 flex items-center justify-center relative overflow-hidden group-hover:bg-secondary/70 transition-colors">
                                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent" />
                                <h3 className="text-2xl font-bold text-muted-foreground/20 group-hover:text-cyan-500/40 transition-colors px-6 text-center">
                                    {project.name}
                                </h3>
                            </div>

                            <div className="p-6 flex flex-col flex-grow">
                                <h3 className="text-xl font-bold mb-2 group-hover:text-cyan-400 transition-colors">
                                    {project.name}
                                </h3>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.technologies.map((tech) => (
                                        <span key={tech} className="text-xs px-2 py-1 bg-secondary rounded text-muted-foreground">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                                <p className="text-muted-foreground text-sm flex-grow">
                                    {project.description}
                                </p>
                                <div className="mt-6 pt-4 border-t border-border flex gap-4">
                                    <a href={project.link} className="flex items-center gap-2 text-sm font-medium hover:text-cyan-400 transition-colors">
                                        <ExternalLink className="w-4 h-4" /> Live Demo
                                    </a>
                                    {/* Assuming GitHub links might be same or available */}
                                    <a href={resume.personalInfo.github} className="flex items-center gap-2 text-sm font-medium hover:text-cyan-400 transition-colors">
                                        <Github className="w-4 h-4" /> Code
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </Section>
    );
}
