"use client";

import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import { Send, CheckCircle2, Zap, Target } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function JoinUsPage() {
    const [formState, setFormState] = useState<"idle" | "submitting" | "success">("idle");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setFormState("submitting");
        setTimeout(() => {
            setFormState("success");
        }, 1500);
    };

    return (
        <main className="min-h-screen bg-section-bg text-foreground">
            <Navbar />

            {/* High-Impact Header */}
            <section className="pt-64 pb-24 bg-white border-b border-border relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/3 h-full opacity-[0.02] pointer-events-none">
                    <Target size={400} />
                </div>
                <div className="container-max relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <div className="flex items-center gap-4 mb-8">
                            <Zap size={20} className="text-accent fill-accent" />
                            <span className="text-meta">Membership Access</span>
                        </div>
                        <h1 className="mb-8 uppercase font-black tracking-tighter">Submit Your <br /><span className="text-accent">Credentials.</span></h1>
                        <p className="text-2xl font-semibold text-text-secondary max-w-2xl leading-relaxed">
                            Join the official institutional body promoting strategic excellence and leadership at HBTU.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Form Section */}
            <section className="section-padding relative overflow-hidden">
                <div className="container-max">
                    <div className="max-w-3xl mx-auto">
                        <AnimatePresence mode="wait">
                            {formState === "success" ? (
                                <motion.div
                                    key="success"
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="bg-white p-24 rounded-[40px] shadow-2xl text-center border-2 border-accent/20"
                                >
                                    <div className="w-24 h-24 bg-accent/10 rounded-3xl flex items-center justify-center mx-auto mb-10 text-accent">
                                        <CheckCircle2 size={48} />
                                    </div>
                                    <h2 className="mb-6 font-outfit uppercase">Application Logged.</h2>
                                    <p className="text-xl font-medium text-text-secondary leading-relaxed">
                                        The executive council will review your institutional records. Expect formal communication via the university network.
                                    </p>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="form"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    className="bg-white p-12 md:p-20 rounded-[40px] shadow-2xl shadow-foreground/5 border border-border"
                                >
                                    <form onSubmit={handleSubmit} className="space-y-12">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                            <div className="space-y-4">
                                                <label className="text-meta">Full Legal Name</label>
                                                <input required type="text" placeholder="Full Name" className="w-full bg-section-bg border-none rounded-2xl py-5 px-6 focus:ring-2 focus:ring-accent font-bold font-jakarta text-lg outline-none" />
                                            </div>
                                            <div className="space-y-4">
                                                <label className="text-meta">Roll Number</label>
                                                <input required type="text" placeholder="2301130XX" className="w-full bg-section-bg border-none rounded-2xl py-5 px-6 focus:ring-2 focus:ring-accent font-bold font-jakarta text-lg outline-none" />
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                            <div className="space-y-4">
                                                <label className="text-meta">Engineering Branch</label>
                                                <input required type="text" placeholder="Mechanical / CS / IT" className="w-full bg-section-bg border-none rounded-2xl py-5 px-6 focus:ring-2 focus:ring-accent font-bold font-jakarta text-lg outline-none" />
                                            </div>
                                            <div className="space-y-4">
                                                <label className="text-meta">Academic Year</label>
                                                <select className="w-full bg-section-bg border-none rounded-2xl py-5 px-6 focus:ring-2 focus:ring-accent font-black font-jakarta text-lg outline-none appearance-none cursor-pointer">
                                                    <option>First Year</option>
                                                    <option>Second Year</option>
                                                    <option>Third Year</option>
                                                    <option>Fourth Year</option>
                                                </select>
                                            </div>
                                        </div>

                                        <div className="space-y-6">
                                            <label className="text-meta">Core Specialization</label>
                                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                                {["Finance", "Marketing", "Strategy", "Operations"].map(area => (
                                                    <label key={area} className="cursor-pointer">
                                                        <input type="radio" name="interest" className="hidden peer" />
                                                        <div className="px-6 py-4 border-2 border-border rounded-2xl text-center text-xs font-black uppercase tracking-widest text-text-secondary peer-checked:bg-accent peer-checked:text-white peer-checked:border-accent hover:border-accent/40 transition-all duration-300">
                                                            {area}
                                                        </div>
                                                    </label>
                                                ))}
                                            </div>
                                        </div>

                                        <button
                                            disabled={formState === "submitting"}
                                            className="w-full premium-btn premium-btn-primary py-6 text-sm"
                                        >
                                            {formState === "submitting" ? (
                                                <span className="animate-pulse">SYNCHRONIZING RECORDS...</span>
                                            ) : (
                                                <>
                                                    <span>FINAL SUBMISSION</span>
                                                    <Send size={20} className="ml-4" />
                                                </>
                                            )}
                                        </button>
                                    </form>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
