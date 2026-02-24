"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "About", href: "/about" },
        { name: "Mentorship", href: "/mentorship" },
        { name: "Committee", href: "/committee" },
        { name: "Events", href: "/events" },
        { name: "Join Us", href: "/join-us" },
    ];

    return (
        <nav
            className={`fixed w-full z-50 transition-all duration-500 ${scrolled
                ? "bg-white/90 backdrop-blur-xl border-b border-border py-4 shadow-xl"
                : "bg-transparent py-8"
                }`}
        >
            <div className="container-max">
                <div className="flex justify-between items-center">
                    <Link href="/" className="flex flex-col group">
                        <span className="text-foreground font-black text-2xl leading-none tracking-tighter uppercase font-outfit">HBTU</span>
                        <span className="text-accent font-black text-xs uppercase tracking-[0.5em] leading-none mt-1 group-hover:tracking-[0.7em] transition-all duration-500">Business Club</span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-12">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-meta text-foreground/70 hover:text-accent transition-all duration-300 relative group py-2"
                            >
                                {link.name}
                                <span className="absolute bottom-0 left-0 w-0 h-[3px] bg-accent transition-all duration-500 rounded-full group-hover:w-full"></span>
                            </Link>
                        ))}
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-foreground hover:text-accent transition-colors"
                        >
                            {isOpen ? <X size={32} /> : <Menu size={32} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden absolute top-0 left-0 w-full h-screen bg-white z-[60] flex flex-col p-12">
                    <div className="flex justify-between items-center mb-20">
                        <div className="flex flex-col">
                            <span className="text-foreground font-black text-3xl uppercase font-outfit">HBTU</span>
                            <span className="text-accent font-black text-xs uppercase tracking-[0.3em]">Business Club</span>
                        </div>
                        <button onClick={() => setIsOpen(false)}><X size={40} /></button>
                    </div>
                    <div className="flex flex-col space-y-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className="text-4xl font-black uppercase tracking-tighter text-foreground hover:text-accent transition-colors"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
}
