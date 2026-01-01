import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Truck, MapPin, Package } from 'lucide-react';

export default function Navbar() {
    const location = useLocation();

    return (
        <nav className="fixed w-full top-0 z-50 transition-all duration-300 backdrop-blur-md bg-slate-950/70 border-b border-white/5">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link to="/" className="group flex items-center space-x-3">
                        <div className="relative">
                            <Truck className="h-8 w-8 text-cyan-400 transform group-hover:-translate-x-1 transition-transform duration-300" />
                            <div className="absolute inset-0 bg-cyan-400/20 blur-lg rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </div>
                        <span className="text-2xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent group-hover:to-white transition-all duration-300">
                            TransCorp
                        </span>
                    </Link>

                    {/* Navigation Links */}
                    <div className="hidden md:flex items-center space-x-1">
                        <NavLink to="/" icon={null} text="Home" active={location.pathname === '/'} />
                        <NavLink to="/book" icon={MapPin} text="Book Trip" active={location.pathname === '/book'} />
                        <NavLink to="/track" icon={Package} text="Track Package" active={location.pathname === '/track'} />
                    </div>

                    {/* Mobile Menu Button (Placeholder) */}
                    <div className="md:hidden">
                        <button className="text-slate-300 hover:text-white">
                            <span className="sr-only">Open menu</span>
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}

function NavLink({ to, icon: Icon, text, active }) {
    return (
        <Link
            to={to}
            className={`
                relative px-5 py-2.5 rounded-full flex items-center space-x-2 text-sm font-medium transition-all duration-300 overflow-hidden group
                ${active ? 'text-white bg-white/10 shadow-[0_0_15px_rgba(6,182,212,0.15)] ring-1 ring-white/10' : 'text-slate-400 hover:text-white hover:bg-white/5'}
            `}
        >
            {Icon && <Icon className={`h-4 w-4 ${active ? 'text-cyan-400' : 'text-slate-500 group-hover:text-cyan-400'} transition-colors duration-300`} />}
            <span className="relative z-10">{text}</span>
            {active && <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 opacity-50" />}
        </Link>
    );
}
