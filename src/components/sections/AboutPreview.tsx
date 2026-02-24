"use client";

import Link from "next/link";
import { ArrowUpRight, Zap, Target, Rocket } from "lucide-react";
import { motion } from "framer-motion";

export default function AboutPreview() {
    return (
        <section className="section-padding bg-section-bg relative overflow-hidden">
            <div className="container-max">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="flex items-center gap-4 mb-10">
                            <Zap size={20} className="text-accent fill-accent" />
                            <span className="text-meta">Institutional Core</span>
                        </div>
                        <h2 className="mb-12 uppercase leading-[0.9] text-7xl font-black tracking-tighter">Strategic <br /><span className="text-accent">Leadership.</span></h2>

                        <div className="space-y-10 mb-16">
                            <p className="text-2xl font-bold text-foreground">
                                We are the university's primary engine for elite business intelligence and professional excellence.
                            </p>
                            <p className="text-xl font-medium text-text-secondary leading-relaxed max-w-xl">
                                Operating directly under TBI HBTU, the Business Club bridges the gap between technical rigor and strategic high-level decision making.
                            </p>
                        </div>

                        <Link
                            href="/about"
                            className="premium-btn premium-btn-primary group"
                        >
                            Learn More
                            <ArrowUpRight size={18} className="ml-3 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </Link>
                    </motion.div>

                    <div className="relative">
                        <div className="grid grid-cols-1 gap-12">
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="dynamic-card bg-white p-12 hover:border-accent"
                            >
                                <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center text-accent mb-8">
                                    <Target size={32} />
                                </div>
                                <h3 className="text-2xl font-black mb-4 uppercase tracking-tighter">BUSINESS CLUB</h3>
                                <p className="text-lg font-semibold text-text-secondary">Focus on market intelligence, strategic frameworks, and executive governance.</p>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                                className="dynamic-card bg-white/50 backdrop-blur-sm p-12 border-dashed border-2 opacity-60 hover:opacity-100 transition-opacity"
                            >
                                <div className="w-16 h-16 bg-foreground/5 rounded-2xl flex items-center justify-center text-foreground/30 mb-8">
                                    <Rocket size={32} />
                                </div>
                                <h3 className="text-2xl font-black mb-4 uppercase tracking-tighter text-foreground/40">E-CELL</h3>
                                <p className="text-lg font-semibold text-text-secondary/60">Focus on startup operations, incubation logistics, and venture scaling.</p>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
