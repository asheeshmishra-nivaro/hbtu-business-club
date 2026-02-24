"use client";

import Link from "next/link";
import { Instagram, Mail, ArrowUpRight } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-white border-t border-border pt-32 pb-16">
            <div className="container-max">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-24 mb-32">
                    {/* Branding */}
                    <div className="col-span-1 md:col-span-2">
                        <Link href="/" className="flex flex-col mb-10 group">
                            <span className="text-foreground font-black text-3xl leading-none tracking-tighter uppercase font-outfit">HBTU</span>
                            <span className="text-accent font-black text-sm uppercase tracking-[0.5em] leading-none mt-2">Business Club</span>
                        </Link>
                        <p className="text-xl font-medium text-text-secondary leading-relaxed max-w-md">
                            The official institutional body promoting strategic intelligence, executive governance, and professional excellence at Harcourt Butler Technical University, Kanpur.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-meta font-black text-foreground mb-10">Institutional</h3>
                        <ul className="space-y-6">
                            <li><Link href="/about" className="text-lg font-bold text-text-secondary hover:text-accent transition-all flex items-center group">About Us <ArrowUpRight size={14} className="ml-2 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" /></Link></li>
                            <li><Link href="/mentorship" className="text-lg font-bold text-text-secondary hover:text-accent transition-all flex items-center group">Mentorship <ArrowUpRight size={14} className="ml-2 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" /></Link></li>
                            <li><Link href="/committee" className="text-lg font-bold text-text-secondary hover:text-accent transition-all flex items-center group">Committee <ArrowUpRight size={14} className="ml-2 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" /></Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-meta font-black text-foreground mb-10">Connect</h3>
                        <div className="flex flex-col space-y-6">
                            <a href="https://instagram.com/businessclubhbtu" target="_blank" className="flex items-center gap-4 text-lg font-bold text-text-secondary hover:text-accent transition-colors group">
                                <div className="w-10 h-10 bg-section-bg rounded-xl flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-all"><Instagram size={20} /></div>
                                <span>@businessclubhbtu</span>
                            </a>
                            <div className="flex items-center gap-4 text-lg font-bold text-text-secondary group">
                                <div className="w-10 h-10 bg-section-bg rounded-xl flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-all"><Mail size={20} /></div>
                                <span>businessclub@hbtu.ac.in</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sub-footer */}
                <div className="pt-10 border-t border-border flex flex-col md:flex-row justify-between items-center gap-8">
                    <p className="text-meta font-black opacity-30">
                        &copy; 2025–26 HBTU BUSINESS CLUB. EXECUTIVE UNIT.
                    </p>
                    <p className="text-meta font-black opacity-30">
                        HARCOURT BUTLER TECHNICAL UNIVERSITY, KANPUR
                    </p>
                </div>
            </div>
        </footer>
    );
}
