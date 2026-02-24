"use client";

import { useState } from "react";
import { Plus, User, Edit2, Trash2 } from "lucide-react";

export default function AdminCommitteePage() {
    const [committee, setCommittee] = useState([
        { name: "Asheesh Mishra", role: "President", branch: "Paint Tech" },
        { name: "Abdul Rahman", role: "Vice President", branch: "Mech" },
    ]);

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Committee & Faculty</h1>
                    <p className="text-black/40 mt-1">Manage official profiles and designations.</p>
                </div>
                <button className="px-6 py-3 bg-accent text-black font-bold uppercase tracking-widest text-xs rounded-xl flex items-center space-x-2 hover:bg-black hover:text-white transition-all">
                    <Plus size={16} />
                    <span>Add Profile</span>
                </button>
            </div>

            <div className="bg-white border border-black/5 rounded-[2.5rem] overflow-hidden">
                <div className="p-8 border-b border-black/5 flex items-center justify-between">
                    <h3 className="font-bold text-lg">Current Leadership</h3>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-black/20">Session 2025–26</span>
                </div>
                <div className="grid grid-cols-1 divide-y divide-black/5">
                    {committee.map((p) => (
                        <div key={p.name} className="p-6 flex items-center justify-between hover:bg-zinc-50 transition-colors">
                            <div className="flex items-center space-x-4">
                                <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center text-accent">
                                    <User size={18} />
                                </div>
                                <div>
                                    <p className="font-bold">{p.name}</p>
                                    <p className="text-xs text-black/40">{p.role} • {p.branch}</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-2">
                                <button className="p-3 bg-zinc-50 rounded-xl hover:bg-black hover:text-white transition-all">
                                    <Edit2 size={16} />
                                </button>
                                <button className="p-3 bg-zinc-50 rounded-xl text-red-500 hover:bg-red-500 hover:text-white transition-all">
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-zinc-200 border border-black/5 border-dashed rounded-[2.5rem] p-12 text-center">
                <p className="text-black/40 text-sm font-medium italic">Faculty data management coming soon.</p>
            </div>
        </div>
    );
}
