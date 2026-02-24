"use client";

import Link from "next/link";
import { ArrowRight, User, ShieldCheck, Zap } from "lucide-react";
import { motion } from "framer-motion";

export default function CommitteePreview() {
    const leadership = [
        {
            name: "Asheesh Mishra",
            role: "President",
            branch: "Paint Tech",
            year: "3rd Year",
            vision: "Leading strategic transformation and institutional growth.",
            isTop: true
        },
        {
            name: "Abdul Rahman",
            role: "Vice President",
            branch: "Mechanical",
            year: "3rd Year",
            vision: "Driving operational excellence and student engagement.",
            isTop: true
        },
        {
            name: "Sukriti Singh Katiyar",
            role: "Secretary",
            branch: "Biotechnology",
            year: "2nd Year",
            vision: "Managing administrative integrity and communications.",
            isTop: false
        },
    ];

    return (
        <section className="section-padding bg-section-bg overflow-hidden">
            <div className="container-max">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="text-meta text-accent mb-4 block">Student Governance</span>
                        <h2 className="uppercase">Executive Leadership.</h2>
                        <div className="w-20 h-1 bg-accent mt-4"></div>
                    </motion.div>
                    <Link href="/committee" className="text-meta text-accent hover:text-accent-hover transition-colors flex items-center group">
                        View Full Committee <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {leadership.map((member, index) => (
                        <motion.div
                            key={member.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className={`${member.isTop ? 'executive-card scale-105 z-10' : 'institutional-card'} p-10 flex flex-col h-full`}
                        >
                            {member.isTop && (
                                <div className="absolute -top-3 -right-3 w-12 h-12 bg-accent rounded-full flex items-center justify-center text-white shadow-lg rotate-12">
                                    <ShieldCheck size={20} />
                                </div>
                            )}

                            <div className="mb-8 relative">
                                <span className={`text-[11px] font-black uppercase tracking-[0.3em] ${member.isTop ? 'text-accent' : 'text-text-secondary opacity-60'}`}>
                                    {member.role}
                                </span>
                                <h3 className={`text-3xl font-extrabold tracking-tight mt-2 ${member.isTop ? 'text-foreground' : 'text-foreground/80'}`}>
                                    {member.name}
                                </h3>
                                {member.isTop && <div className="w-12 h-0.5 bg-accent/30 mt-3"></div>}
                            </div>

                            <p className="text-[15px] font-medium text-text-secondary/80 mb-8 italic leading-relaxed">
                                "{member.vision}"
                            </p>

                            <div className="mt-auto pt-6 border-t border-border flex justify-between items-center">
                                <div>
                                    <p className="text-[12px] font-black text-foreground uppercase tracking-widest">
                                        {member.branch}
                                    </p>
                                    <p className="text-[12px] font-bold text-text-secondary opacity-60">
                                        {member.year}
                                    </p>
                                </div>
                                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${member.isTop ? 'bg-accent/10 text-accent' : 'bg-section-bg text-text-secondary'}`}>
                                    <User size={18} />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
