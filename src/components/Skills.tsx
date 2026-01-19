"use client";

import { motion } from "framer-motion";
import { resume } from "@/data/resume";
import Section from "./ui/section";

export default function Skills() {
    const categories = Object.entries(resume.skills);

    return (
        <Section id="skills" className="bg-muted/30 rounded-3xl my-20">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="space-y-12"
            >
                <h2 className="text-3xl md:text-4xl font-bold text-center">
                    <span className="border-b-4 border-cyan-500 pb-2">Technical Skills</span>
                </h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {categories.map(([category, skills], index) => (
                        <motion.div
                            key={category}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="bg-card border border-border p-6 rounded-xl hover:shadow-cyan-500/10 hover:shadow-lg transition-all"
                        >
                            <h3 className="text-xl font-semibold capitalize mb-4 text-cyan-400">
                                {category.replace(/([A-Z])/g, " $1").trim()}
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {skills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="px-3 py-1 bg-secondary text-sm rounded-md hover:bg-cyan-500/20 hover:text-cyan-400 transition-colors cursor-default"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </Section>
    );
}
