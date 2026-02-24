import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import { ArrowLeft, Calendar, MapPin, Share2 } from "lucide-react";
import Link from "next/link";

export default function EventDetailPage({ params }: { params: { id: string } }) {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            <section className="pt-32 pb-20 px-4">
                <div className="max-w-4xl mx-auto">
                    <Link href="/events" className="inline-flex items-center text-sm font-bold text-black/40 hover:text-accent transition-colors mb-12 uppercase tracking-widest">
                        <ArrowLeft size={16} className="mr-2" /> Back to Events
                    </Link>

                    <div className="aspect-[21/9] bg-zinc-100 rounded-[2.5rem] mb-12 flex items-center justify-center text-zinc-300 font-bold text-4xl uppercase tracking-tighter">
                        Event Banner
                    </div>

                    <div className="flex flex-col md:flex-row gap-12">
                        <div className="w-full md:w-2/3">
                            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8 italic">Strategic Mindset Workshop</h1>
                            <div className="prose prose-lg text-black/70 leading-relaxed italic space-y-6">
                                <p>
                                    The strategic mindset is not about having all the answers, but about asking the right questions. In this workshop, we explore the mental models used by top-tier consultants and strategic leaders to deconstruct complex business problems.
                                </p>
                                <p>
                                    Participants will engage in real-time case studies, learning how to build MECE (Mutually Exclusive, Collectively Exhaustive) frameworks and hypothesis-driven problem-solving techniques.
                                </p>
                            </div>

                            <div className="mt-12 p-8 bg-zinc-50 border border-black/5 rounded-3xl">
                                <h3 className="text-xs font-bold uppercase tracking-widest text-black/40 mb-4">Outcome Summary</h3>
                                <p className="font-medium">Students will walk away with a toolkit for case interviews and a structural approach to innovation management.</p>
                            </div>
                        </div>

                        <div className="w-full md:w-1/3 space-y-8">
                            <div className="p-8 bg-black text-white rounded-[2rem]">
                                <h4 className="text-xs font-bold uppercase tracking-widest text-accent mb-6">Key Details</h4>
                                <div className="space-y-4">
                                    <div className="flex items-center space-x-3 text-sm">
                                        <Calendar size={18} className="text-white/40" />
                                        <span>March 15, 2026</span>
                                    </div>
                                    <div className="flex items-center space-x-3 text-sm">
                                        <MapPin size={18} className="text-white/40" />
                                        <span>TBI Seminar Hall</span>
                                    </div>
                                    <button className="w-full mt-6 py-4 bg-accent text-black font-bold uppercase tracking-widest text-xs rounded-xl hover:bg-white transition-all">
                                        Register Now
                                    </button>
                                </div>
                            </div>

                            <div className="p-8 border border-black/5 rounded-[2rem]">
                                <h4 className="text-xs font-bold uppercase tracking-widest text-black/40 mb-6">Speakers</h4>
                                <div className="space-y-4">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-10 h-10 bg-black rounded-full" />
                                        <div>
                                            <p className="text-sm font-bold">Dr. Jitendra Bhaskar</p>
                                            <p className="text-[10px] text-black/40 uppercase font-bold">Chief Mentor</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <button className="w-full flex items-center justify-center space-x-2 text-xs font-bold uppercase tracking-widest text-black/40 hover:text-black transition-colors">
                                <Share2 size={16} />
                                <span>Share Event</span>
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
