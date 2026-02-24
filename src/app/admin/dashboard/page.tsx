"use client";

import { Users, Calendar, FileText, TrendingUp, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function AdminDashboardPage() {
    const stats = [
        { name: "Total Events", value: "12", icon: <Calendar size={20} />, color: "bg-blue-500/10 text-blue-500" },
        { name: "Total Members", value: "48", icon: <Users size={20} />, color: "bg-green-500/10 text-green-500" },
        { name: "New Applications", value: "156", icon: <FileText size={20} />, color: "bg-accent/10 text-accent" },
        { name: "Total Reach", value: "2.4k", icon: <TrendingUp size={20} />, color: "bg-purple-500/10 text-purple-500" },
    ];

    const recentApplications = [
        { id: "1", name: "Aryan Prajapati", branch: "CSE", interest: "Strategy", date: "2 hours ago" },
        { id: "2", name: "Lavishka Gupta", branch: "IT", interest: "Finance", date: "5 hours ago" },
        { id: "3", name: "Aslesha Tiwari", branch: "CHE", interest: "Marketing", date: "1 day ago" },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Dashboard Overview</h1>
                <p className="text-black/40 mt-1">Status of HBTU Business Club operations.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat) => (
                    <div key={stat.name} className="p-6 bg-white border border-black/5 rounded-3xl">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${stat.color}`}>
                            {stat.icon}
                        </div>
                        <p className="text-xs font-bold uppercase tracking-widest text-black/40">{stat.name}</p>
                        <p className="text-3xl font-bold mt-1 tracking-tight">{stat.value}</p>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 p-8 bg-black text-white rounded-[2.5rem]">
                    <div className="flex justify-between items-center mb-8">
                        <h3 className="text-xl font-bold">Recent Applications</h3>
                        <Link href="/admin/applications" className="text-accent text-xs font-bold uppercase tracking-widest flex items-center group">
                            View All <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>
                    <div className="space-y-4">
                        {recentApplications.map(app => (
                            <div key={app.id} className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-2xl">
                                <div>
                                    <p className="font-bold">{app.name}</p>
                                    <p className="text-xs text-white/40">{app.branch} • {app.interest}</p>
                                </div>
                                <p className="text-xs text-white/20 font-medium italic">{app.date}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="p-8 bg-white border border-black/5 rounded-[2.5rem]">
                    <h3 className="text-xl font-bold mb-8">Admin Quick Actions</h3>
                    <div className="space-y-2">
                        <Link href="/admin/events" className="block p-4 bg-zinc-50 border border-black/5 rounded-2xl text-sm font-bold hover:bg-black hover:text-white transition-colors">
                            + Create New Event
                        </Link>
                        <Link href="/admin/committee" className="block p-4 bg-zinc-50 border border-black/5 rounded-2xl text-sm font-bold hover:bg-black hover:text-white transition-colors">
                            Edit Committee Data
                        </Link>
                        <Link href="/about" className="block p-4 bg-zinc-50 border border-black/5 rounded-2xl text-sm font-bold hover:bg-black hover:text-white transition-colors">
                            Live Website Preview
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
