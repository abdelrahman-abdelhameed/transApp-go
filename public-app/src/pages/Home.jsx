import React from 'react';
import { ArrowRight, Shield, Clock, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
    return (
        <div className="space-y-20 animate-fade-in">
            {/* Hero */}
            <section className="relative overflow-hidden rounded-[2rem] bg-slate-900/40 p-12 md:p-24 border border-white/5 backdrop-blur-sm shadow-2xl">
                {/* Abstract Shapes */}
                <div className="absolute top-0 right-0 -m-40 h-[500px] w-[500px] rounded-full bg-cyan-500/20 blur-[100px] animate-float"></div>
                <div className="absolute bottom-0 left-0 -m-40 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[100px] animate-pulse"></div>

                <div className="relative z-10 max-w-3xl animate-slide-up">
                    <div className="inline-flex items-center space-x-2 bg-white/5 rounded-full px-4 py-1.5 mb-8 border border-white/10 backdrop-blur-md">
                        <span className="flex h-2 w-2 rounded-full bg-cyan-400 animate-pulse"></span>
                        <span className="text-sm font-medium text-cyan-200">The Future of Logistics is Here</span>
                    </div>

                    <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-8 leading-[1.1]">
                        Move Anything, <br />
                        <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent">Anywhere.</span>
                    </h1>

                    <p className="text-xl md:text-2xl text-slate-400 mb-10 leading-relaxed max-w-2xl">
                        Experience premium logistics with real-time tracking, secure handling, and lightning-fast delivery across the globe.
                    </p>

                    <div className="flex flex-wrap gap-5">
                        <Link to="/book" className="group relative bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold py-4 px-10 rounded-full transition-all flex items-center shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)]">
                            <span className="relative z-10">Start Booking</span>
                            <ArrowRight className="relative z-10 ml-2 h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link to="/track" className="group bg-white/5 hover:bg-white/10 text-white font-semibold py-4 px-10 rounded-full transition-all border border-white/10 backdrop-blur-md">
                            Track Shipment
                        </Link>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="grid md:grid-cols-3 gap-8">
                {[
                    { icon: Shield, title: "Secure Handling", desc: "Your goods are insured and handled with extreme care." },
                    { icon: Clock, title: "On-Time Delivery", desc: "We respect your time with our precision logistics network." },
                    { icon: Globe, title: "Global Reach", desc: "From local streets to international ports, we cover it all." }
                ].map((feature, idx) => (
                    <div
                        key={idx}
                        className="group p-8 rounded-3xl bg-slate-900/40 border border-white/5 hover:border-cyan-500/30 hover:bg-slate-900/60 transition-all duration-300 hover:-translate-y-1 shadow-lg"
                        style={{ animationDelay: `${idx * 150}ms` }}
                    >
                        <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                            <feature.icon className="h-7 w-7 text-cyan-400" />
                        </div>
                        <h3 className="text-2xl font-bold mb-4 text-slate-100">{feature.title}</h3>
                        <p className="text-slate-400 leading-relaxed">{feature.desc}</p>
                    </div>
                ))}
            </section>
        </div>
    );
}
