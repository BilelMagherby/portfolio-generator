import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Cpu, Terminal } from 'lucide-react';

const Navbar = () => {
    const location = useLocation();

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
            <div className="max-w-7xl mx-auto flex items-center justify-between glass-dark px-6 py-3 rounded-2xl border border-white/5 shadow-2xl">
                <Link to="/" className="flex items-center gap-2 group">
                    <div className="bg-primary-600 p-2 rounded-lg group-hover:rotate-12 transition-transform duration-300">
                        <Terminal size={20} className="text-white" />
                    </div>
                    <span className="font-display font-bold text-xl tracking-tight">
                        Dev<span className="text-primary-400">Gen</span>
                    </span>
                </Link>

                <div className="hidden md:flex items-center gap-8">
                    <Link
                        to="/"
                        className={`text-sm font-medium transition-colors ${location.pathname === '/' ? 'text-primary-400' : 'text-slate-400 hover:text-white'}`}
                    >
                        Home
                    </Link>
                    <Link
                        to="/generator"
                        className={`text-sm font-medium transition-colors ${location.pathname === '/generator' ? 'text-primary-400' : 'text-slate-400 hover:text-white'}`}
                    >
                        Create
                    </Link>
                </div>

                <div className="flex items-center gap-4">
                    <Link
                        to="/generator"
                        className="bg-primary-600 hover:bg-primary-500 text-white px-5 py-2 rounded-xl text-sm font-semibold transition-all shadow-lg shadow-primary-500/20 active:scale-95"
                    >
                        Get Started
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
