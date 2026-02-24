"use client";

import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import { ArrowRight, CheckCircle2, Hexagon, Shield, BookOpen, Target, Zap, BarChart3, Users2, Rocket } from "lucide-react";
import { motion, useInView, useMotionValue, useSpring, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";

function DynamicCounter({ value, duration = 2 }: { value: string; duration?: number }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, amount: 0.5 });
    const numericValue = parseInt(value);
    const hasPlus = value.includes("+");

    const count = useMotionValue(0);
    const rounded = useTransform(count, (latest) => Math.round(latest));

    useEffect(() => {
        if (inView) {
            animate(count, numericValue, {
                duration: duration,
                ease: "easeOut",
            });
        }
    }, [inView, numericValue, count, duration]);

    return (
        <span ref={ref}>
            <motion.span>{rounded}</motion.span>
            {hasPlus ? "+" : ""}
        </span>
    );
}

export default function AboutPage() {
    const pillars = [
        {
            title: "Institutional Mentorship",
            desc: "Direct access to HBTU senior faculty and seasoned industry stalwarts for structured career navigation.",
            icon: <Shield size={32} />,
            color: "text-blue-600"
        },
        {
            title: "Strategic Learning",
            desc: "A meticulous curriculum focused on financial modeling, market psychology, and executive decision-making.",
            icon: <BookOpen size={32} />,
            color: "text-indigo-600"
        },
        {
            title: "Ecosystem Integration",
            desc: "Operating within the TBI HBTU infrastructure to provide real-time business exposure and project opportunities.",
            icon: <Hexagon size={32} />,
            color: "text-cyan-600"
        },
    ];

    const stats = [
        { label: "Active Members", value: "14" },
        { label: "Strategic Projects", value: "12+" },
        { label: "Partner Institutions", value: "08+" },
        { label: "Faculty Mentors", value: "05+" },
    ];

    return (
        <main className="min-h-screen bg-white text-foreground">
            <Navbar />

            {/* High-Impact Header */}
            <section className="pt-40 md:pt-64 pb-16 md:pb-24 bg-section-bg border-b border-border relative overflow-hidden text-center lg:text-left">
                <div className="absolute top-0 right-0 w-1/2 h-full opacity-[0.03] pointer-events-none hidden lg:block">
                    <svg viewBox="0 0 100 100" className="w-full h-full">
                        <circle cx="100" cy="0" r="80" fill="none" stroke="currentColor" strokeWidth="0.1" />
                        <circle cx="100" cy="0" r="60" fill="none" stroke="currentColor" strokeWidth="0.1" />
                    </svg>
                </div>
                <div className="container-max relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="flex items-center justify-center lg:justify-start gap-4 mb-6 md:mb-8">
                            <Zap size={20} className="text-accent fill-accent" />
                            <span className="text-meta">Strategic Blueprint</span>
                        </div>
                        <h1 className="mb-6 md:mb-8 uppercase font-black tracking-tighter">THE MISSION <br /><span className="text-accent">DYNAMICS.</span></h1>
                        <p className="max-w-2xl mx-auto lg:mx-0 leading-relaxed mt-6 md:mt-8 px-4 md:px-0">
                            Developing technical depth and strategic acumen through structured institutional governance at HBTU.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Dynamic Stats Row - Controlled Counting */}
            <section className="py-16 md:py-24 bg-white border-b border-border">
                <div className="container-max">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-16">
                        {stats.map(s => (
                            <motion.div
                                key={s.label}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                className="group text-center sm:text-left"
                            >
                                <p className="text-4xl md:text-7xl font-black text-foreground mb-2 md:mb-4 font-outfit group-hover:text-accent transition-colors duration-500 tracking-tighter">
                                    <DynamicCounter value={s.value} />
                                </p>
                                <p className="text-[10px] md:text-meta font-black opacity-40 uppercase tracking-[0.2em]">{s.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* BC vs E-Cell - Premium Differentiation */}
            <section className="section-padding bg-white relative">
                <div className="container-max">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="dynamic-card border-none bg-accent/5 p-12 md:p-16 rounded-[40px] relative"
                        >
                            <div className="absolute top-8 right-8 opacity-10">
                                <Shield size={120} />
                            </div>
                            <div className="flex items-center gap-6 mb-12">
                                <div className="w-20 h-20 bg-accent rounded-3xl flex items-center justify-center text-white shadow-2xl shadow-accent/40">
                                    <Target size={40} />
                                </div>
                                <h3 className="uppercase text-4xl font-black tracking-tight">Business Club</h3>
                            </div>
                            <h4 className="text-2xl font-black mb-8 text-foreground/80">Strategy & Intelligence Center</h4>
                            <ul className="space-y-8">
                                <li className="flex gap-6">
                                    <CheckCircle2 size={24} className="text-accent mt-1 shrink-0" />
                                    <p className="text-lg font-semibold text-text-secondary leading-snug"><span className="text-foreground font-black uppercase text-sm block mb-1 tracking-widest text-accent">Market Logic</span> Analyzing global shifts and industry dynamics to build strategic foresight.</p>
                                </li>
                                <li className="flex gap-6">
                                    <CheckCircle2 size={24} className="text-accent mt-1 shrink-0" />
                                    <p className="text-lg font-semibold text-text-secondary leading-snug"><span className="text-foreground font-black uppercase text-sm block mb-1 tracking-widest text-accent">Executive Depth</span> Cultivating the leadership presence required for high-level boardrooms.</p>
                                </li>
                            </ul>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="dynamic-card border-none bg-section-bg p-12 md:p-16 rounded-[40px] opacity-70 group hover:opacity-100 transition-opacity"
                        >
                            <div className="flex items-center gap-6 mb-12">
                                <div className="w-20 h-20 bg-foreground/10 rounded-3xl flex items-center justify-center text-foreground/40 group-hover:bg-foreground group-hover:text-white transition-all duration-500">
                                    <Rocket size={40} />
                                </div>
                                <h3 className="uppercase text-4xl font-black tracking-tight text-foreground/40 group-hover:text-foreground">Entrepreneurship</h3>
                            </div>
                            <h4 className="text-2xl font-black mb-8 text-foreground/40 group-hover:text-foreground/80">Venture Incubation Hub</h4>
                            <ul className="space-y-8">
                                <li className="flex gap-6">
                                    <CheckCircle2 size={24} className="text-foreground/20 mt-1 shrink-0 group-hover:text-foreground" />
                                    <p className="text-lg font-semibold text-text-secondary/60 leading-snug group-hover:text-text-secondary"><span className="text-foreground/40 font-black uppercase text-sm block mb-1 group-hover:text-foreground">Startup Ops</span> Operational logistics and scaling support for fledgling ventures.</p>
                                </li>
                                <li className="flex gap-6">
                                    <CheckCircle2 size={24} className="text-foreground/20 mt-1 shrink-0 group-hover:text-foreground" />
                                    <p className="text-lg font-semibold text-text-secondary/60 leading-snug group-hover:text-text-secondary"><span className="text-foreground/40 font-black uppercase text-sm block mb-1 group-hover:text-foreground">Funding Logic</span> Navigation through the venture capital and angel investment pipeline.</p>
                                </li>
                            </ul>
                        </motion.div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
