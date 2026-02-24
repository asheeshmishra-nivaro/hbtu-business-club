"use client";

import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import { User, Mail, Globe, Linkedin, ShieldCheck, Zap } from "lucide-react";
import { motion } from "framer-motion";

export default function CommitteePage() {
    const leadership = [
        { name: "Asheesh Mishra", role: "President", branch: "Paint Tech", year: "Third", roll: "230113014", isTop: true, isExecutive: true, vision: "Institutional Strategic Leadership" },
        { name: "Abdul Rahman", role: "Vice President", branch: "Mechanical", year: "Third", roll: "230110002", isTop: true, isExecutive: true, vision: "Operational Integrity & Growth" },
        { name: "Sukriti Singh Katiyar", role: "Secretary", branch: "Biotechnology", year: "Second", roll: "240139054", isTop: false, isExecutive: true },
        { name: "Aanjney Mishra", role: "Treasurer", branch: "Mechanical", year: "Second", roll: "240110001", isTop: false, isExecutive: false },
        { name: "Harsh Nirmal", role: "Graphic Designer", branch: "Paint Tech", year: "Third", roll: "230113024", isTop: false, isExecutive: false },
        { name: "Pravi Sharma", role: "Media & Publicity", branch: "MBA", year: "First", roll: "250230133", isTop: false, isExecutive: false },
        { name: "Vatsa Kasliwal", role: "Event Coordinator", branch: "BBA", year: "Second", roll: "240136071", isTop: false, isExecutive: false },
        { name: "Parth Khare", role: "Logistics Coordinator", branch: "MBA", year: "First", roll: "250230128", isTop: false, isExecutive: false },
        { name: "Chhavi Singh", role: "Technical Coordinator", branch: "BBA", year: "Third", roll: "230136017", isTop: false, isExecutive: false },
    ];

    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* Premium Header */}
            <section className="pt-40 md:pt-64 pb-16 md:pb-24 bg-section-bg border-b border-border relative overflow-hidden text-center lg:text-left">
                <div className="absolute top-0 right-0 w-1/2 h-full opacity-[0.03] pointer-events-none hidden lg:block">
                    <div className="w-[800px] h-[800px] border-[1px] border-accent rounded-full -mr-96 -mt-96" />
                </div>

                <div className="container-max relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="flex items-center justify-center lg:justify-start gap-4 mb-6 md:mb-8">
                            <Zap size={20} className="text-accent fill-accent" />
                            <span className="text-meta">Official Registry 2025–26</span>
                        </div>
                        <h1 className="mb-6 uppercase tracking-tighter">The Executive <br /><span className="text-accent">Council.</span></h1>
                        <p className="max-w-2xl mx-auto lg:mx-0 leading-relaxed px-4 md:px-0">
                            The core institutional body responsible for governance, strategic alignment, and the execution of the Business Club mission.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Dynamic Grid */}
            <section className="section-padding bg-white relative">
                <div className="container-max">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
                        {leadership.map((member, index) => (
                            <motion.div
                                key={member.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05, duration: 0.6 }}
                                className={`dynamic-card flex flex-col group p-8 md:p-10 ${member.isExecutive ? 'border-t-4 border-t-accent shadow-xl shadow-accent/5 hover:scale-[1.02] transition-transform z-10' : ''}`}
                            >
                                <div className="flex justify-between items-start mb-8 md:mb-10">
                                    <div className={`w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl flex items-center justify-center border transition-all duration-500 ${member.isExecutive ? 'bg-accent text-white border-accent shadow-xl shadow-accent/30' : 'bg-section-bg text-text-secondary border-border group-hover:bg-accent group-hover:text-white group-hover:border-accent'}`}>
                                        <User size={member.isExecutive ? 28 : 22} />
                                    </div>
                                    <div className="flex gap-4 pt-2">
                                        <Linkedin size={18} className="text-text-secondary/30 hover:text-accent transition-colors cursor-pointer" />
                                        <Mail size={18} className="text-text-secondary/30 hover:text-accent transition-colors cursor-pointer" />
                                    </div>
                                </div>

                                <div className="mb-10">
                                    <span className={`text-meta text-[11px] mb-3 block font-black ${member.isExecutive ? 'text-accent' : 'text-text-secondary opacity-50'}`}>
                                        {member.role}
                                    </span>
                                    <h3 className={`${member.isExecutive ? 'text-3xl' : 'text-2xl'} font-black text-foreground mb-3 uppercase tracking-tighter transition-colors group-hover:text-accent`}>{member.name}</h3>
                                    {member.vision && <p className="text-lg font-bold text-accent font-outfit italic mt-2">"{member.vision}"</p>}
                                </div>

                                <div className="space-y-3 pt-8 border-t border-border mt-auto">
                                    <div className="flex justify-between text-xs font-black uppercase tracking-widest text-[10px]">
                                        <span className="opacity-40">Branch / Dept</span>
                                        <span className="text-foreground">{member.branch}</span>
                                    </div>
                                    <div className="flex justify-between text-xs font-black uppercase tracking-widest text-[10px]">
                                        <span className="opacity-40">Current Session</span>
                                        <span className="text-foreground">{member.year} Year</span>
                                    </div>
                                    <div className="flex justify-between text-xs font-black uppercase tracking-widest text-[10px]">
                                        <span className="opacity-40">Academic UID</span>
                                        <span className="text-foreground tracking-tighter">{member.roll}</span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* General Membership Section */}
            <section className="section-padding bg-section-bg border-t border-border">
                <div className="container-max">
                    <div className="mb-16">
                        <span className="text-meta text-accent mb-4 block">Auxiliary Body</span>
                        <h2 className="uppercase font-outfit mb-6 text-4xl">General Membership.</h2>
                        <div className="w-24 h-1 bg-accent" />
                    </div>

                    <div className="flex flex-wrap gap-4">
                        {["Lavishka Gupta", "Pranjal Shukla", "Aryan Prajapati", "Aslesha Tiwari", "Ayushi Nigam"].map((name, i) => (
                            <motion.div
                                key={name}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.05 }}
                                className="px-8 py-4 bg-white border border-border rounded-xl text-md font-black uppercase tracking-widest text-text-secondary hover:border-accent hover:text-accent transition-all duration-300 shadow-sm"
                            >
                                {name}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
