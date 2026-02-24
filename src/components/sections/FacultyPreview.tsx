"use client";

import Link from "next/link";
import { ArrowUpRight, User, Shield } from "lucide-react";
import { motion } from "framer-motion";

export default function FacultyPreview() {
    const faculty = [
        {
            name: "Dr. Jitendra Bhaskar",
            designation: "Professor, Mechanical Engineering",
            role: "Chief Mentor",
            focus: "Innovation & Incubation",
        },
        {
            name: "Dr. Durgesh Kumar Soni",
            designation: "Assistant Professor, Paint Tech",
            role: "Co-Convenor",
            focus: "Industry Alignment",
        },
        {
            name: "Dr. Riya Catherine George",
            designation: "Assistant Professor, Civil Engineering",
            role: "Co-Convenor",
            focus: "Strategic Leadership",
        },
    ];

    return (
        <section className="section-padding bg-white relative">
            <div className="container-max">
                <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-12">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="text-meta mb-4 block">Executive Mentorship</span>
                        <h2 className="uppercase font-outfit">Faculty <br /><span className="text-accent">Patronage.</span></h2>
                    </motion.div>
                    <Link href="/mentorship" className="premium-btn premium-btn-outline group">
                        View Records
                        <ArrowUpRight size={16} className="ml-3 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 gap-8">
                    {faculty.map((member, index) => (
                        <motion.div
                            key={member.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.8 }}
                            className="dynamic-card p-12 flex flex-col md:flex-row items-center gap-12 group"
                        >
                            <div className="relative flex-shrink-0">
                                <div className="w-24 h-24 bg-accent/5 rounded-3xl flex items-center justify-center text-accent border border-accent/10 group-hover:bg-accent group-hover:text-white transition-all duration-500">
                                    <User size={40} />
                                </div>
                                <div className="absolute -top-3 -right-3 w-10 h-10 bg-white border border-border rounded-full flex items-center justify-center text-accent shadow-lg">
                                    <Shield size={18} />
                                </div>
                            </div>

                            <div className="flex-1 text-center md:text-left">
                                <span className="text-meta text-[10px] bg-accent/5 px-4 py-1.5 rounded-full border border-accent/10 mb-4 inline-block">
                                    {member.role}
                                </span>
                                <h3 className="text-4xl font-black uppercase tracking-tighter mb-2 group-hover:text-accent transition-colors">{member.name}</h3>
                                <p className="text-xl font-bold text-text-secondary/60">{member.designation}</p>
                            </div>

                            <div className="hidden md:block w-px h-24 bg-border" />

                            <div className="text-center md:text-right min-w-[200px]">
                                <p className="text-meta opacity-40 mb-2">Primary Focus</p>
                                <p className="text-2xl font-black font-outfit text-foreground group-hover:text-accent transition-colors">{member.focus}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
