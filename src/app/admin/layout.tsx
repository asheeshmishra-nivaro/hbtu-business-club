"use client";

import Navbar from "@/components/ui/Navbar";
import { Sidebar, LayoutDashboard, Calendar, Users, FileText, Settings, LogOut } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();

    // Don't show sidebar on login page
    if (pathname === "/admin") return <div className="min-h-screen bg-zinc-50">{children}</div>;

    const menuItems = [
        { name: "Overview", href: "/admin/dashboard", icon: <LayoutDashboard size={20} /> },
        { name: "Events", href: "/admin/events", icon: <Calendar size={20} /> },
        { name: "Committee", href: "/admin/committee", icon: <Users size={20} /> },
        { name: "Applications", href: "/admin/applications", icon: <FileText size={20} /> },
    ];

    return (
        <div className="min-h-screen bg-zinc-50 flex">
            {/* Sidebar */}
            <aside className="w-64 bg-black text-white h-screen sticky top-0 hidden lg:flex flex-col">
                <div className="p-8">
                    <Link href="/" className="text-xl font-bold tracking-tighter">
                        BC<span className="text-accent">.</span>ADMIN
                    </Link>
                </div>

                <nav className="flex-1 px-4 space-y-2">
                    {menuItems.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={`flex items-center space-x-3 p-4 rounded-xl transition-all ${pathname === item.href ? 'bg-accent text-black font-bold' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
                        >
                            {item.icon}
                            <span>{item.name}</span>
                        </Link>
                    ))}
                </nav>

                <div className="p-8 border-t border-white/10">
                    <button className="flex items-center space-x-3 text-white/40 hover:text-white transition-colors">
                        <LogOut size={20} />
                        <span>Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 min-h-screen p-8 lg:p-12 overflow-y-auto">
                <div className="max-w-7xl mx-auto">
                    {children}
                </div>
            </main>
        </div>
    );
}
