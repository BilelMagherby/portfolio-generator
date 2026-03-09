import React from 'react';
import { motion } from 'framer-motion';
import {
    Github, Mail, Globe, ExternalLink, Linkedin, Twitter,
    Instagram, Briefcase, GraduationCap, MapPin, CheckCircle2, Navigation, Award
} from 'lucide-react';

const TemplateCorporate = ({ data }) => {
    const { fullName, title, bio, email, skills, projects, github, avatar, experience, education, socials } = data;

    return (
        <div className="min-h-screen bg-white text-slate-800 font-sans selection:bg-blue-100">
            {/* Top Navigation Bar */}
            <nav className="sticky top-0 z-[100] bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 py-4">
                <div className="max-w-7xl mx-auto flex justify-between items-center">
                    <div className="text-xl font-bold tracking-tight text-blue-600">
                        {fullName?.split(' ')[0]}.<span className="text-slate-900">dev</span>
                    </div>
                    <div className="hidden md:flex gap-8 text-sm font-semibold text-slate-500">
                        <a href="#about" className="hover:text-blue-600 transition-colors">About</a>
                        <a href="#experience" className="hover:text-blue-600 transition-colors">Experience</a>
                        <a href="#projects" className="hover:text-blue-600 transition-colors">Projects</a>
                        <a href="#contact" className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 transition-all">Get in touch</a>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <header className="max-w-7xl mx-auto px-6 py-24 md:py-40 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div className="space-y-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-sm font-bold"
                    >
                        <Navigation size={14} />
                        Available for new opportunities
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.1]"
                    >
                        Building the future of <span className="text-blue-600 dark:text-blue-500">enterprise software.</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-slate-500 leading-relaxed max-w-xl"
                    >
                        {bio || "Global technology strategist and software architect specializing in scalable cloud infrastructures and high-impact digital transformation."}
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="flex flex-wrap gap-4"
                    >
                        <a href="#projects" className="px-8 py-4 bg-blue-600 text-white rounded-xl font-bold shadow-xl shadow-blue-500/20 hover:bg-blue-700 transition-all">View Case Studies</a>
                        <a href="#contact" className="px-8 py-4 bg-slate-100 text-slate-900 rounded-xl font-bold hover:bg-slate-200 transition-all">Resume</a>
                    </motion.div>
                </div>
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="relative"
                >
                    <div className="absolute -inset-4 bg-blue-600/5 rounded-[3rem] -rotate-3"></div>
                    <div className="relative aspect-square md:aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white">
                        {avatar ? (
                            <img src={avatar} alt={fullName} className="w-full h-full object-cover" />
                        ) : (
                            <div className="w-full h-full bg-slate-50 flex items-center justify-center">
                                <Briefcase size={100} className="text-slate-200" />
                            </div>
                        )}
                    </div>
                </motion.div>
            </header>

            {/* Logo Cloud / Skills */}
            <section className="bg-slate-50 py-20 border-y border-slate-100">
                <div className="max-w-7xl mx-auto px-6">
                    <p className="text-center text-slate-400 font-bold text-xs uppercase tracking-widest mb-12">Expertise & Technology Stack</p>
                    <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-60 grayscale">
                        {skills && skills.map((skill, i) => (
                            <div key={i} className="flex items-center gap-2 font-black text-2xl text-slate-400">
                                <CheckCircle2 className="text-blue-500" size={24} />
                                {skill.toUpperCase()}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Experience Section */}
            <section id="experience" className="max-w-7xl mx-auto px-6 py-32 space-y-24">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
                    <div className="space-y-12">
                        <div className="space-y-4">
                            <h2 className="text-sm font-black text-blue-600 uppercase tracking-widest">Professional History</h2>
                            <h3 className="text-4xl font-bold text-slate-900 leading-tight">Career progression and accomplishments.</h3>
                        </div>
                        <div className="space-y-12">
                            {experience && experience.map((exp, i) => (
                                <div key={i} className="group relative pl-12">
                                    <div className="absolute left-0 top-1.5 w-4 h-4 rounded-full border-4 border-blue-600 bg-white z-10"></div>
                                    <div className="absolute left-2 top-1.5 bottom-0 w-0.5 bg-slate-100 -translate-x-1/2"></div>
                                    <div className="space-y-2 group-hover:bg-slate-50 p-6 rounded-2xl transition-all -ml-6 border border-transparent hover:border-slate-100">
                                        <div className="text-sm font-bold text-blue-500">{exp.period}</div>
                                        <h4 className="text-xl font-bold text-slate-900">{exp.role}</h4>
                                        <div className="text-slate-500 font-medium">{exp.company}</div>
                                        <p className="text-slate-400 text-sm">{exp.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-12 bg-slate-900 rounded-[3rem] p-12 text-white">
                        <div className="space-y-4">
                            < Award className="text-blue-400" size={40} />
                            <h3 className="text-3xl font-bold">Academic Background</h3>
                        </div>
                        <div className="space-y-12">
                            {education && education.map((edu, i) => (
                                <div key={i} className="space-y-2">
                                    <div className="text-sm font-bold text-blue-400">{edu.period}</div>
                                    <h4 className="text-xl font-bold">{edu.degree}</h4>
                                    <div className="text-slate-400">{edu.school}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Projects Section */}
            <section id="projects" className="bg-slate-50 py-32">
                <div className="max-w-7xl mx-auto px-6 space-y-20">
                    <div className="flex flex-col md:flex-row justify-between items-end gap-8">
                        <div className="space-y-4">
                            <h2 className="text-sm font-black text-blue-600 uppercase tracking-widest">Featured Projects</h2>
                            <h3 className="text-4xl font-bold text-slate-900">Case studies in digital engineering.</h3>
                        </div>
                        <div className="hidden md:block h-px flex-1 bg-slate-200 mx-12"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {projects && projects.map((project, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -10 }}
                                className="bg-white rounded-3xl p-10 shadow-sm hover:shadow-2xl transition-all border border-slate-100 group space-y-6"
                            >
                                <div className="flex justify-between items-start">
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-1 bg-blue-600"></div>
                                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{project.language || "Solutions"}</span>
                                        </div>
                                        <h4 className="text-3xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors leading-tight">{project.name}</h4>
                                    </div>
                                    <a href={project.url} target="_blank" rel="noopener noreferrer" className="p-4 bg-slate-50 rounded-full text-slate-400 hover:bg-blue-600 hover:text-white transition-all shadow-sm">
                                        <ExternalLink size={24} />
                                    </a>
                                </div>
                                <div className="relative">
                                    <p className="text-slate-500 text-lg leading-relaxed pr-6 border-l-2 border-slate-100 pl-6 group-hover:border-blue-200 transition-colors">
                                        {project.description || "Complex enterprise integration focused on high-availability systems and data processing excellence."}
                                    </p>
                                </div>
                                <div className="pt-6 flex items-center gap-4">
                                    <div className="h-px flex-1 bg-slate-50"></div>
                                    <button className="text-[10px] font-bold text-slate-400 uppercase tracking-widest group-hover:text-blue-600 transition-colors">Review Documentation</button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer id="contact" className="max-w-7xl mx-auto px-6 py-20 border-t border-slate-100">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    <div className="lg:col-span-2 space-y-6">
                        <div className="text-2xl font-bold text-blue-600">
                            {fullName?.split(' ')[0]}.
                        </div>
                        <p className="text-slate-500 max-w-sm">Designing and building high-performance digital products for the modern web.</p>
                        <div className="flex gap-4">
                            {github && <a href={`https://github.com/${github}`} className="p-3 bg-slate-50 rounded-full hover:bg-blue-600 hover:text-white transition-all"><Github size={18} /></a>}
                            {socials?.linkedin && <a href={`https://${socials.linkedin}`} className="p-3 bg-slate-50 rounded-full hover:bg-blue-600 hover:text-white transition-all"><Linkedin size={18} /></a>}
                            {socials?.twitter && <a href={`https://${socials.twitter}`} className="p-3 bg-slate-50 rounded-full hover:bg-blue-600 hover:text-white transition-all"><Twitter size={18} /></a>}
                        </div>
                    </div>
                    <div className="space-y-6">
                        <h4 className="font-bold text-slate-900">Navigation</h4>
                        <ul className="space-y-4 text-sm font-semibold text-slate-500">
                            <li><a href="#" className="hover:text-blue-600 transition-colors">Hero</a></li>
                            <li><a href="#experience" className="hover:text-blue-600 transition-colors">Experience</a></li>
                            <li><a href="#projects" className="hover:text-blue-600 transition-colors">Projects</a></li>
                        </ul>
                    </div>
                    <div className="space-y-6">
                        <h4 className="font-bold text-slate-900">Contact</h4>
                        <a href={`mailto:${email}`} className="text-sm font-bold text-blue-600 hover:underline">{email}</a>
                    </div>
                </div>
                <div className="pt-20 mt-20 border-t border-slate-50 text-center text-xs font-bold text-slate-400 uppercase tracking-widest">
                    © {new Date().getFullYear()} {fullName}. All rights reserved.
                </div>
            </footer>
        </div>
    );
};

export default TemplateCorporate;
