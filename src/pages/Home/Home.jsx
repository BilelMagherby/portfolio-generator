import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, Zap, Layout, Download, CheckCircle, Github } from 'lucide-react';

const Home = () => {
    const features = [
        {
            icon: <Zap className="text-amber-400" />,
            title: "Fast Generation",
            description: "Create your portfolio in under 2 minutes by just filling out a form."
        },
        {
            icon: <Layout className="text-primary-400" />,
            title: "Modern Templates",
            description: "Choose from minimalist, dark, or futuristic designs tailored for devs."
        },
        {
            icon: <Github className="text-slate-200" />,
            title: "GitHub Sync",
            description: "Automatically fetch and showcase your projects directly from GitHub."
        },
        {
            icon: <Download className="text-emerald-400" />,
            title: "Instant Export",
            description: "Download your portfolio as a high-quality PDF or shareable link."
        }
    ];

    return (
        <div className="relative pt-32 pb-20 overflow-hidden">
            {/* Background Blobs */}
            <div className="absolute top-0 -left-4 w-72 h-72 bg-primary-600/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
            <div className="absolute top-0 -right-4 w-72 h-72 bg-accent-600/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
            <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-purple-600/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

            <div className="max-w-7xl mx-auto px-6">
                {/* Hero Section */}
                <div className="text-center space-y-8 max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-white/10 text-primary-300 text-sm font-medium mb-4"
                    >
                        <Sparkles size={16} />
                        <span>AI-Powered Portfolio Generator</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-5xl md:text-7xl font-display font-extrabold tracking-tight leading-tight"
                    >
                        Build your <span className="animate-gradient-text">dream portfolio</span> <br /> in seconds.
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed"
                    >
                        The easiest way for developers to create a professional, stunning portfolio. Just enter your info, choose a template, and you're ready to shine.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
                    >
                        <Link to="/generator" className="btn-primary flex items-center gap-2 text-lg">
                            Start Building Now
                            <Zap size={20} />
                        </Link>
                        <Link to="/generator" className="btn-outline text-lg">
                            View Examples
                        </Link>
                    </motion.div>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-32">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="glass-dark p-8 rounded-3xl border border-white/5 hover:border-white/10 transition-colors group"
                        >
                            <div className="w-12 h-12 bg-slate-800/50 rounded-2xl flex items-center justify-center mb-6 border border-white/5 group-hover:scale-110 transition-transform">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                            <p className="text-slate-400 leading-relaxed text-sm">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>

                {/* Preview Image / Placeholder */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="mt-32 relative"
                >
                    <div className="absolute -inset-1 bg-gradient-to-r from-primary-600 to-accent-600 rounded-[2rem] blur opacity-25"></div>
                    <div className="relative glass-dark p-4 rounded-[2rem] border border-white/10 overflow-hidden">
                        <div className="aspect-video bg-slate-950 rounded-[1.5rem] flex items-center justify-center overflow-hidden">
                            <img
                                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop"
                                alt="Preview"
                                className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent"></div>
                            <div className="absolute bottom-12 left-12 text-left">
                                <div className="flex gap-2 mb-4">
                                    {[1, 2, 3].map(i => (
                                        <div key={i} className="w-12 h-2 rounded-full bg-primary-500/50"></div>
                                    ))}
                                </div>
                                <h2 className="text-3xl font-bold">Stunning Templates</h2>
                                <p className="text-slate-400">Optimized for every screen size.</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Home;
