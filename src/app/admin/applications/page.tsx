"use client";

import { useState } from "react";
import { Check, X, Search, FileText } from "lucide-react";

export default function AdminApplicationsPage() {
    const [searchTerm, setSearchTerm] = useState("");

    const applications = [
        { id: "1", name: "Aryan Prajapati", roll: "250230101", branch: "CSE", year: "First", interest: "Strategy", email: "aryan@example.com", status: "pending" },
        { id: "2", name: "Lavishka Gupta", roll: "250230102", branch: "IT", year: "First", interest: "Finance", email: "lavishka@example.com", status: "reviewed" },
        { id: "3", name: "Aslesha Tiwari", roll: "250230103", branch: "CHE", year: "First", interest: "Marketing", email: "aslesha@example.com", status: "pending" },
    ];

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Membership Applications</h1>
                    <p className="text-black/40 mt-1">Review and manage student applications.</p>
                </div>
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-black/20" size={18} />
                    <input
                        type="text"
                        placeholder="Search applications..."
                        className="bg-white border border-black/5 rounded-xl py-3 pl-10 pr-4 text-sm w-64 focus:outline-none focus:border-accent"
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="bg-white border border-black/5 rounded-[2.5rem] overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-zinc-50 border-b border-black/5">
                        <tr>
                            <th className="px-8 py-6 text-xs font-bold uppercase tracking-widest text-black/40">Student</th>
                            <th className="px-8 py-6 text-xs font-bold uppercase tracking-widest text-black/40">Academics</th>
                            <th className="px-8 py-6 text-xs font-bold uppercase tracking-widest text-black/40">Interest</th>
                            <th className="px-8 py-6 text-xs font-bold uppercase tracking-widest text-black/40">Status</th>
                            <th className="px-8 py-6 text-xs font-bold uppercase tracking-widest text-black/40 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-black/5">
                        {applications.map((app) => (
                            <tr key={app.id} className="hover:bg-zinc-50 transition-colors">
                                <td className="px-8 py-6">
                                    <p className="font-bold">{app.name}</p>
                                    <p className="text-xs text-black/40">{app.email}</p>
                                </td>
                                <td className="px-8 py-6">
                                    <p className="text-sm">{app.branch}</p>
                                    <p className="text-[10px] font-bold uppercase tracking-widest text-black/20">{app.year} Year • {app.roll}</p>
                                </td>
                                <td className="px-8 py-6">
                                    <span className="text-xs font-semibold bg-black/5 px-3 py-1 rounded-full">{app.interest}</span>
                                </td>
                                <td className="px-8 py-6">
                                    <span className={`text-[10px] font-bold uppercase tracking-widest ${app.status === 'pending' ? 'text-orange-500' : 'text-green-500'}`}>
                                        {app.status}
                                    </span>
                                </td>
                                <td className="px-8 py-6 text-right">
                                    <div className="flex justify-end space-x-2">
                                        <button className="p-2 bg-green-500/10 text-green-600 rounded-lg hover:bg-green-500 hover:text-white transition-all">
                                            <Check size={18} />
                                        </button>
                                        <button className="p-2 bg-red-500/10 text-red-600 rounded-lg hover:bg-red-500 hover:text-white transition-all">
                                            <X size={18} />
                                        </button>
                                        <button className="p-2 bg-black/5 text-black rounded-lg hover:bg-black hover:text-white transition-all">
                                            <FileText size={18} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
