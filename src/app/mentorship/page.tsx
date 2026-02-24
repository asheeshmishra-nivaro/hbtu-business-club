"use client";

import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import { User, Lightbulb, TrendingUp, GraduationCap, Zap, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

export default function MentorshipPage() {
    const faculty = [
        {
            name: "Dr. Jitendra Bhaskar",
            designation: "Professor, Mechanical Engineering",
            role: "Chief Mentor",
            details: "Dean, Technology Business Incubator (TBI), HBTU Kanpur",
            focus: "Innovation, Incubation & Startup Culture",
            bio: "A senior academician leading the innovation landscape at HBTU. Specialized in mechanical engineering and nurturing early-stage startups through the Technology Business Incubator.",
            icon: <Lightbulb size={24} />
        },
        {
            name: "Dr. Durgesh Kumar Soni",
            designation: "Assistant Professor, Paint Technology Department",
            role: "Co-Convenor",
            focus: "Practical Learning & Industry Alignment",
            bio: "Focusing on translating technical depth into industrial application. Expert in Paint Technology with a keen interest in student development and industry partnerships.",
            icon: <TrendingUp size={24} />
        },
        {
            name: "Dr. Riya Catherine George",
            designation: "Assistant Professor, Civil Engineering Department",
            role: "Co-Convenor",
            focus: "Strategy, Innovation & Student Leadership",
            bio: "Directing the strategic vision for student leadership and organizational growth. Specialized in Civil Engineering with a focus on sustainable innovation and leadership dynamics.",
            icon: <GraduationCap size={24} />
        }
    ];

    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* Impressive Fixed Header */}
            <section className="pt-40 md:pt-64 pb-20 md:pb-32 bg-[#0A0F1C] border-b border-white/10 relative overflow-hidden text-center lg:text-left">
                {/* Dynamic Background Elements */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute top-0 right-0 w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-accent/10 rounded-full blur-[80px] md:blur-[120px] -mr-48 -mt-48" />
                </div>

                <div className="container-max relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="flex items-center justify-center lg:justify-start gap-3 mb-6 md:mb-8">
                            <div className="w-8 md:w-10 h-[2px] bg-accent" />
                            <span className="text-[10px] md:text-meta text-accent tracking-[0.3em] font-black">INSTITUTIONAL PATRONS</span>
                        </div>

                        {/* High Visibility Heading */}
                        <h1 className="mb-6 md:mb-8 text-white uppercase tracking-tighter">
                            <span className="block text-white/60">THE FACULTY</span>
                            <span className="text-white">MENTORS.</span>
                        </h1>

                        <p className="max-w-2xl mx-auto lg:mx-0 leading-relaxed px-4 md:px-0 text-white/60">
                            Guiding the strategic evolution of the HBTU Business Club through academic excellence and industrial foresight.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Enhanced Faculty Profiles */}
            <section className="section-padding bg-white relative">
                <div className="container-max">
                    <div className="space-y-20 md:space-y-40">
                        {faculty.map((member, index) => (
                            <motion.div
                                key={member.name}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.7 }}
                                className={`flex flex-col ${index % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12 md:gap-24`}
                            >
                                {/* Photo Area - Premium Refinement */}
                                <div className="w-full sm:w-2/3 lg:w-2/5 relative group">
                                    <div className="aspect-[4/5] bg-section-bg rounded-[32px] md:rounded-[48px] overflow-hidden relative border border-border group-hover:border-accent/30 transition-all duration-700 shadow-xl shadow-black/5">
                                        <div className="absolute inset-0 bg-gradient-to-tr from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <User size={100} className="text-foreground/5 group-hover:text-accent/10 transition-colors duration-700" />
                                        </div>

                                        {/* Floating Badge */}
                                        <div className="absolute top-6 md:top-8 left-6 md:left-8 bg-white/90 backdrop-blur-md px-4 md:px-6 py-2 md:py-3 rounded-xl md:rounded-2xl border border-white shadow-lg">
                                            <span className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-accent">{member.role}</span>
                                        </div>
                                    </div>
                                    {/* Abstract Element inside photo area */}
                                    <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent/5 rounded-full -z-10 blur-2xl group-hover:bg-accent/10 transition-colors" />
                                </div>

                                {/* Content Area - Balanced Typography */}
                                <div className="w-full lg:w-3/5 text-center lg:text-left">
                                    <div className="mb-8 md:mb-10">
                                        <div className="flex items-center justify-center lg:justify-start gap-3 text-accent mb-4">
                                            {member.icon}
                                            <div className="h-[2px] w-6 md:w-8 bg-accent/30" />
                                        </div>
                                        <h2 className="text-3xl md:text-5xl font-black mb-3 md:mb-4 uppercase tracking-tighter text-foreground leading-tight">{member.name}</h2>
                                        <p className="text-lg md:text-xl font-bold text-text-secondary mb-2 md:mb-3">{member.designation}</p>
                                        {member.details && <p className="text-sm md:text-base font-black text-accent uppercase tracking-widest leading-loose">{member.details}</p>}
                                    </div>

                                    <div className="space-y-6 md:space-y-8">
                                        <div className="p-6 md:p-8 bg-section-bg rounded-[24px] md:rounded-[32px] border border-border/60 hover:border-accent/20 transition-all group/card">
                                            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] opacity-40 mb-2 md:mb-3">Core Strategic Focus</h4>
                                            <p className="text-2xl font-black font-outfit text-foreground uppercase tracking-tight group-hover/card:text-accent transition-colors">{member.focus}</p>
                                        </div>

                                        <p className="text-base md:text-lg font-medium text-text-secondary leading-relaxed px-2 md:px-0">
                                            {member.bio}
                                        </p>

                                        <button className="flex items-center justify-center lg:justify-start gap-2 text-accent font-black uppercase tracking-widest text-[10px] md:text-[11px] group/btn w-full lg:w-auto">
                                            VIEW ACADEMIC PROFILE <ChevronRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
