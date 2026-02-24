"use client";

import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import { useState } from "react";
import { Calendar, MapPin, ChevronRight, Zap, Target } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function EventsPage() {
    const [filter, setFilter] = useState<"all" | "upcoming" | "past">("all");

    const events = [
        {
            id: "1",
            title: "Strategic Mindset Workshop",
            date: "March 15, 2026",
            status: "upcoming",
            description: "A high-level workshop on developing a strategic framework for real-world business problem solving.",
            location: "TBI Seminar Hall",
            speakers: ["Dr. Jitendra Bhaskar"],
        },
        {
            id: "2",
            title: "Case Study Challenge '25",
            date: "November 20, 2025",
            status: "past",
            description: "Our flagship case study competition featuring top talent from all engineering departments.",
            location: "Mechanical Dept Auditorium",
            speakers: ["Asheesh Mishra", "Abdul Rahman"],
        }
    ];

    const filteredEvents = events.filter(e => filter === "all" || e.status === filter);

    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* Premium Header */}
            <section className="pt-64 pb-24 bg-section-bg border-b border-border relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/2 h-full opacity-[0.02] pointer-events-none">
                    <Target size={500} className="-mr-48 -mt-48" />
                </div>
                <div className="container-max relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <div className="flex items-center gap-4 mb-8">
                            <Zap size={20} className="text-accent fill-accent" />
                            <span className="text-meta">Institutional Calendar</span>
                        </div>
                        <h1 className="mb-12 uppercase font-black tracking-tighter">Events & <br /><span className="text-accent">Initiatives.</span></h1>

                        <div className="flex flex-wrap gap-4">
                            {["all", "upcoming", "past"].map((f) => (
                                <button
                                    key={f}
                                    onClick={() => setFilter(f as any)}
                                    className={`px-10 py-3 rounded-full text-xs font-black uppercase tracking-[0.2em] transition-all border-2 ${filter === f
                                        ? 'bg-accent text-white border-accent shadow-xl shadow-accent/20'
                                        : 'bg-white text-text-secondary border-border hover:border-accent hover:text-accent'
                                        }`}
                                >
                                    {f}
                                </button>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Dynamic Grid */}
            <section className="section-padding bg-white relative">
                <div className="container-max">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                        <AnimatePresence mode="popLayout">
                            {filteredEvents.map((event, index) => (
                                <motion.div
                                    key={event.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    className="dynamic-card overflow-hidden group border-none shadow-xl shadow-black/5 p-0"
                                >
                                    <div className="aspect-[16/10] bg-section-bg overflow-hidden relative border-b border-border">
                                        <div className="absolute top-6 right-6 z-10">
                                            <span className={`px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] shadow-lg ${event.status === 'upcoming'
                                                ? 'bg-accent text-white'
                                                : 'bg-white text-text-secondary border border-border'
                                                }`}>
                                                {event.status}
                                            </span>
                                        </div>
                                        <div className="absolute inset-0 flex items-center justify-center text-accent/5 text-6xl font-black uppercase tracking-tighter">
                                            {event.title.split(' ')[0]}
                                        </div>
                                    </div>

                                    <div className="p-10">
                                        <div className="flex items-center gap-2 text-accent mb-6 font-outfit font-black uppercase tracking-widest text-[11px]">
                                            <Calendar size={14} />
                                            <span>{event.date}</span>
                                        </div>
                                        <h3 className="text-3xl font-black text-foreground mb-6 leading-tight group-hover:text-accent transition-colors">
                                            {event.title}
                                        </h3>
                                        <p className="text-text-secondary font-medium text-lg mb-10 line-clamp-3 leading-relaxed">
                                            {event.description}
                                        </p>

                                        <button className="flex items-center text-accent font-black uppercase tracking-[0.2em] text-[11px] group-hover:gap-4 transition-all">
                                            VIEW SESSION DETAILS <ChevronRight size={18} />
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
