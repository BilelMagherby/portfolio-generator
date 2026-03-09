import React from 'react';
import { motion } from 'framer-motion';
import {
    Github, Mail, Globe, ExternalLink, Linkedin, Twitter,
    Instagram, Briefcase, GraduationCap, MapPin, Sparkles, Star, ArrowRight
} from 'lucide-react';

const TemplateGlass = ({ data }) => {
    const { fullName, title, bio, email, skills, projects, github, avatar, experience, education, socials } = data;

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const item = {
        hidden: { y: 20, opacity: 0 },
        show: { y: 0, opacity: 1 }
    };

    return (
        <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans selection:bg-pink-200">
            {/* Soft Ambient Background */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-pink-200/40 rounded-full blur-[120px] animate-pulse"></div>
                <div className="absolute bottom-[10%] right-[-10%] w-[50%] h-[50%] bg-blue-200/30 rounded-full blur-[120px]"></div>
                <div className="absolute top-[40%] right-[10%] w-[30%] h-[30%] bg-purple-100/40 rounded-full blur-[100px]"></div>
            </div>

            <div className="max-w-6xl mx-auto px-6 py-20 relative z-10">
                {/* Hero Header */}
                <header className="flex flex-col items-center text-center space-y-8 mb-40">
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="relative group"
                    >
                        <div className="absolute inset-0 bg-gradient-to-tr from-pink-400 to-blue-400 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
                        <div className="w-40 h-40 rounded-full p-1 bg-white shadow-2xl relative z-10 overflow-hidden">
                            {avatar ? (
                                <img src={avatar} alt={fullName} className="w-full h-full object-cover rounded-full" />
                            ) : (
                                <div className="w-full h-full bg-slate-50 flex items-center justify-center rounded-full">
                                    <Sparkles size={48} className="text-pink-300" />
                                </div>
                            )}
                        </div>
                    </motion.div>

                    <div className="space-y-4">
                        <motion.h1
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            className="text-6xl md:text-8xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900"
                        >
                            {fullName || "Designer Name"}
                        </motion.h1>
                        <motion.p
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.1 }}
                            className="text-xl md:text-2xl font-medium text-slate-500"
                        >
                            {title || "Digital Creative"}
                        </motion.p>
                    </div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="flex gap-6 items-center pt-8"
                    >
                        {socials?.linkedin && <a href={`https://${socials.linkedin}`} className="p-3 bg-white/40 backdrop-blur-md rounded-2xl hover:bg-white transition-all shadow-sm"><Linkedin size={20} className="text-blue-600" /></a>}
                        {github && <a href={`https://github.com/${github}`} className="p-3 bg-white/40 backdrop-blur-md rounded-2xl hover:bg-white transition-all shadow-sm"><Github size={20} className="text-slate-900" /></a>}
                        {socials?.twitter && <a href={`https://${socials.twitter}`} className="p-3 bg-white/40 backdrop-blur-md rounded-2xl hover:bg-white transition-all shadow-sm"><Twitter size={20} className="text-sky-400" /></a>}
                    </motion.div>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Left Column: Bio & Experience */}
                    <div className="lg:col-span-12 space-y-12 mb-32">
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            className="p-12 bg-white/40 backdrop-blur-2xl rounded-[3rem] border border-white/60 shadow-xl"
                        >
                            <h2 className="text-3xl font-bold mb-6">About Me</h2>
                            <p className="text-xl text-slate-600 leading-relaxed max-w-4xl">
                                {bio || "Passionate creator dedicated to crafting beautiful and functional digital experiences."}
                            </p>
                        </motion.div>
                    </div>

                    {/* Right Column Grid Style */}
                    <div className="lg:col-span-12 grid grid-cols-1 md:grid-cols-2 gap-12 mb-32">
                        <motion.section
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="p-10 bg-white/30 backdrop-blur-xl rounded-[2.5rem] border border-white/40 shadow-lg space-y-8"
                        >
                            <h2 className="text-2xl font-bold flex items-center gap-3">
                                <Briefcase className="text-pink-400" />
                                Experience
                            </h2>
                            <div className="space-y-6">
                                {experience && experience.map((exp, i) => (
                                    <div key={i} className="p-6 bg-white/40 rounded-2xl border border-white/50">
                                        <div className="text-xs font-bold text-pink-500 mb-1">{exp.period}</div>
                                        <h3 className="font-bold text-lg">{exp.role}</h3>
                                        <div className="text-sm font-medium text-slate-500">{exp.company}</div>
                                    </div>
                                ))}
                            </div>
                        </motion.section>

                        <motion.section
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="p-10 bg-white/30 backdrop-blur-xl rounded-[2.5rem] border border-white/40 shadow-lg space-y-8"
                        >
                            <h2 className="text-2xl font-bold flex items-center gap-3">
                                <GraduationCap className="text-blue-400" />
                                Education
                            </h2>
                            <div className="space-y-6">
                                {education && education.map((edu, i) => (
                                    <div key={i} className="p-6 bg-white/40 rounded-2xl border border-white/50">
                                        <div className="text-xs font-bold text-blue-500 mb-1">{edu.period}</div>
                                        <h3 className="font-bold text-lg">{edu.degree}</h3>
                                        <div className="text-sm font-medium text-slate-500">{edu.school}</div>
                                    </div>
                                ))}
                            </div>
                        </motion.section>
                    </div>

                    {/* Skills - Floating Pills */}
                    <div className="lg:col-span-12 mb-32">
                        <h2 className="text-3xl font-bold text-center mb-12 italic tracking-tighter">TECH_STACK</h2>
                        <div className="flex flex-wrap justify-center gap-4">
                            {skills && skills.map((skill, i) => (
                                <motion.span
                                    key={i}
                                    whileHover={{ scale: 1.1, y: -5 }}
                                    className="px-8 py-4 bg-white/60 backdrop-blur-md rounded-full border border-white/80 shadow-sm font-bold text-slate-700 hover:text-slate-900 hover:shadow-pink-200/50 hover:shadow-xl transition-all"
                                >
                                    {skill}
                                </motion.span>
                            ))}
                        </div>
                    </div>

                    {/* Projects Section - WOW Redesign for Glass */}
                    <div className="lg:col-span-12 space-y-16">
                        <div className="text-center space-y-4">
                            <h2 className="text-5xl font-black italic tracking-tighter underline decoration-pink-300 decoration-8 underline-offset-8">Featured Projects</h2>
                            <p className="text-slate-400 uppercase tracking-widest text-xs font-bold">Selected works • 2024 Collection</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                            {projects && projects.map((project, index) => (
                                <motion.div
                                    key={index}
                                    whileHover={{ y: -10 }}
                                    className="group relative bg-white/40 backdrop-blur-2xl rounded-[3rem] border border-white/60 p-10 space-y-6 shadow-xl hover:shadow-pink-200/20 transition-all"
                                >
                                    <div className="flex justify-between items-start">
                                        <div className="space-y-1">
                                            <div className="flex items-center gap-2">
                                                <div className="w-1.5 h-1.5 rounded-full bg-pink-400"></div>
                                                <span className="text-[10px] font-black uppercase tracking-widest text-pink-500">{project.language || "CREATIVE"}</span>
                                            </div>
                                            <h3 className="text-3xl font-black tracking-tight text-slate-900 group-hover:text-pink-600 transition-colors leading-none">{project.name}</h3>
                                        </div>
                                        <a href={project.url} target="_blank" rel="noopener noreferrer" className="p-4 bg-white/60 rounded-full text-slate-900 hover:bg-slate-900 hover:text-white transition-all shadow-sm">
                                            <ExternalLink size={20} />
                                        </a>
                                    </div>
                                    <p className="text-slate-500 leading-relaxed text-lg italic pr-4">
                                        {project.description || "Experimental digital product focused on user interaction and modern aesthetics."}
                                    </p>
                                    <div className="pt-4 flex items-center gap-4">
                                        <div className="h-px flex-1 bg-slate-200"></div>
                                        <button className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-hover:text-slate-900 transition-colors flex items-center gap-2">
                                            Discover More <ArrowRight size={12} />
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <footer className="mt-64 text-center space-y-12">
                    <div className="p-20 bg-gradient-to-br from-pink-100/50 to-blue-100/50 backdrop-blur-3xl rounded-[4rem] border border-white/80 shadow-inner">
                        <h2 className="text-5xl md:text-7xl font-black italic tracking-tighter mb-8 italic">Let's connect.</h2>
                        <a href={`mailto:${email}`} className="text-2xl font-bold underline underline-offset-8 hover:text-pink-500 transition-colors">
                            {email}
                        </a>
                    </div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">© {new Date().getFullYear()} {fullName}. Built with DevGen</p>
                </footer>
            </div>
        </div>
    );
};

export default TemplateGlass;
