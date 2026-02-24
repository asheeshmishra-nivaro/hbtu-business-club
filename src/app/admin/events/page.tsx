"use client";

import { useState } from "react";
import { Plus, Edit2, Trash2, ExternalLink } from "lucide-react";

export default function AdminEventsPage() {
    const [events, setEvents] = useState([
        { id: "1", title: "Strategic Mindset Workshop", date: "2026-03-15", status: "Upcoming" },
        { id: "2", title: "Case Study Challenge '25", date: "2025-11-20", status: "Past" },
    ]);

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Event Management</h1>
                    <p className="text-black/40 mt-1">Publish, edit, and archive club events.</p>
                </div>
                <button className="px-6 py-3 bg-accent text-black font-bold uppercase tracking-widest text-xs rounded-xl flex items-center space-x-2 hover:bg-black hover:text-white transition-all">
                    <Plus size={16} />
                    <span>Create Event</span>
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {events.map((event) => (
                    <div key={event.id} className="p-8 bg-white border border-black/5 rounded-[2rem] flex flex-col justify-between group h-64">
                        <div>
                            <div className="flex justify-between items-start mb-4">
                                <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${event.status === 'Upcoming' ? 'bg-accent/10 text-accent border border-accent/20' : 'bg-zinc-100 text-zinc-400'}`}>
                                    {event.status}
                                </span>
                                <p className="text-xs font-bold text-black/20">{event.date}</p>
                            </div>
                            <h3 className="text-2xl font-bold group-hover:text-accent transition-colors">{event.title}</h3>
                        </div>

                        <div className="flex items-center space-x-2">
                            <button className="flex-1 py-3 bg-zinc-50 rounded-xl text-xs font-bold uppercase tracking-widest flex items-center justify-center space-x-2 hover:bg-black hover:text-white transition-all">
                                <Edit2 size={14} />
                                <span>Edit</span>
                            </button>
                            <button className="p-3 bg-zinc-50 rounded-xl text-red-500 hover:bg-red-500 hover:text-white transition-all">
                                <Trash2 size={14} />
                            </button>
                            <button className="p-3 bg-zinc-50 rounded-xl hover:bg-black hover:text-white transition-all">
                                <ExternalLink size={14} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
