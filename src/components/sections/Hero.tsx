"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Zap } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center pt-32 md:pt-40 bg-white overflow-hidden pb-20">
            {/* Dynamic Background Elements */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-accent/5 blur-[120px] rounded-full animate-pulse" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent/3 blur-[100px] rounded-full" />

                {/* Geometric Grid Pattern */}
                <svg className="absolute inset-0 w-full h-full opacity-[0.05]" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="hero-grid" width="60" height="60" patternUnits="userSpaceOnUse">
                            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="1" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#hero-grid)" />
                </svg>
            </div>

            <div className="container-max grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-24 items-center relative z-10 text-center lg:text-left">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="inline-flex items-center gap-3 px-6 py-2 bg-accent/5 border border-accent/10 rounded-full mb-8 md:mb-10"
                    >
                        <Zap size={14} className="text-accent fill-accent" />
                        <span className="text-meta">Session 2025–2026</span>
                    </motion.div>

                    <h1 className="mb-6 md:mb-10">
                        STRATEGIC <br />
                        <span className="text-accent">EXECUTION.</span>
                    </h1>

                    <p className="max-w-2xl mx-auto lg:mx-0 text-lg md:text-xl font-semibold text-foreground/70 mb-10 md:mb-14 leading-relaxed px-4 md:px-0">
                        The official institutional body promoting high-level business intelligence, strategic leadership, and venture building at <span className="text-foreground">HBTU Kanpur.</span>
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 md:gap-8 max-w-sm mx-auto sm:max-w-none">
                        <Link
                            href="/events"
                            className="premium-btn premium-btn-primary group"
                        >
                            Explore Events
                            <ArrowUpRight size={18} className="ml-3 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </Link>
                        <Link
                            href="/join-us"
                            className="premium-btn premium-btn-outline"
                        >
                            Join the Club
                        </Link>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="relative flex justify-center items-center mt-12 lg:mt-0"
                >
                    {/* Impressive Central Graphic */}
                    <div className="relative w-full aspect-square max-w-[300px] md:max-w-[500px]">
                        <div className="absolute inset-0 border-[2px] border-accent/20 rounded-full animate-[spin_30s_linear_infinite]" />
                        <div className="absolute inset-10 border-[1px] border-accent/10 rounded-[40px] animate-[spin_40s_linear_infinite_reverse]" />

                        <div className="absolute inset-0 flex items-center justify-center">
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                                className="w-40 h-40 md:w-64 md:h-64 border-[1px] border-accent/30 flex items-center justify-center overflow-hidden"
                            >
                                <div className="w-1 h-full bg-accent/10 absolute left-1/2 -translate-x-1/2" />
                                <div className="h-1 w-full bg-accent/10 absolute top-1/2 -translate-y-1/2" />
                            </motion.div>

                            <div className="absolute w-24 h-24 md:w-40 md:h-40 bg-white border-2 border-accent shadow-2xl flex items-center justify-center rotate-45">
                                <span className="font-outfit font-black text-[10px] md:text-xs text-accent -rotate-45 text-center px-2">BUSINESS <br /> CLUB</span>
                            </div>
                        </div>

                        {/* Floating Metadata */}
                        <div className="absolute top-[10%] left-0 bg-white/80 backdrop-blur-md p-6 border border-border rounded-2xl shadow-xl">
                            <p className="text-meta text-[10px] mb-1">Impact Radius</p>
                            <p className="text-xl font-black font-outfit">HBTU ACADEMY</p>
                        </div>

                        <div className="absolute bottom-[10%] right-0 bg-white/80 backdrop-blur-md p-6 border border-border rounded-2xl shadow-xl">
                            <p className="text-meta text-[10px] mb-1">Official Body</p>
                            <p className="text-xl font-black font-outfit text-accent">GOVERNANCE</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
