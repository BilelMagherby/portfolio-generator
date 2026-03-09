import { Github, Mail, Globe, ExternalLink, Linkedin, Twitter, ArrowRight, Code, MessageCircle, Instagram, Star, FileText, Download } from 'lucide-react';
import { motion } from 'framer-motion';

const TemplateTwo = ({ data }) => {
    const { fullName, title, bio, email, skills, skillsByCategory, projects, github, avatar, experience, education, socials, resumeUrl, resumeData } = data;

    return (
        <div className="bg-slate-950 text-slate-100 min-h-screen font-sans selection:bg-purple-500/30">
            {/* Background radial gradient */}
            <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(139,92,246,0.05),_rgba(0,0,0,0))] pointer-events-none"></div>

            <nav className="max-w-6xl mx-auto px-6 py-8 flex justify-between items-center relative z-10">
                <span className="font-bold text-xl tracking-tighter">
                    {fullName?.split(' ')[0] || "Port"}
                    <span className="text-purple-500">.io</span>
                </span>
                <div className="flex gap-8 text-sm font-medium text-slate-400">
                    <a href="#about" className="hover:text-white transition-colors">About</a>
                    <a href="#projects" className="hover:text-white transition-colors">Projects</a>
                    <a href="#contact" className="hover:text-white transition-colors">Contact</a>
                </div>
            </nav>

            <main className="max-w-6xl mx-auto px-6 pt-20 pb-40 relative z-10">
                {/* Hero Section */}
                <section id="about" className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <div className="space-y-10">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="inline-block px-4 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-purple-400 text-sm font-semibold"
                        >
                            Available for work
                        </motion.div>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-6xl md:text-8xl font-extrabold leading-[1.1]"
                        >
                            Creative <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
                                {title?.split(' ')[0] || "Developer"}
                            </span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-lg md:text-xl text-slate-400 max-w-lg leading-relaxed"
                        >
                            {bio || "Your professional biography goes here."}
                        </motion.p>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="flex gap-6"
                        >
                            <a href="#contact" className="bg-white text-slate-950 px-8 py-4 rounded-full font-bold hover:bg-purple-500 hover:text-white transition-all transform active:scale-95 flex items-center gap-2">
                                Work with me
                                <ArrowRight size={18} />
                            </a>
                            <div className="flex items-center gap-6 text-slate-400">
                                {github && <a href={`https://github.com/${github}`} target="_blank" rel="noopener noreferrer"><Github size={24} className="hover:text-white transition-colors" /></a>}
                                {socials?.linkedin && <a href={`https://${socials.linkedin}`} target="_blank" rel="noopener noreferrer"><Linkedin size={24} className="hover:text-white transition-colors" /></a>}
                                {socials?.twitter && <a href={`https://${socials.twitter}`} target="_blank" rel="noopener noreferrer"><Twitter size={24} className="hover:text-white transition-colors" /></a>}
                            </div>
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="relative aspect-square"
                    >
                        <div className="absolute inset-0 bg-gradient-to-tr from-purple-500 to-pink-500 rounded-3xl rotate-6 blur-2xl opacity-20 animate-pulse"></div>
                        <div className="relative h-full w-full bg-slate-900 rounded-3xl border border-slate-800 overflow-hidden flex items-center justify-center">
                            <img
                                src={avatar || "https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=2620&auto=format&fit=crop"}
                                alt={fullName}
                                className="w-full h-full object-cover opacity-80"
                            />
                            {!avatar && <Code className="absolute text-purple-500/50" size={120} />}
                        </div>
                    </motion.div>
                </section>

                {/* Skills Section */}
                <section className="mt-40">
                    <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-8">Skills & Expertise</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {skillsByCategory ? Object.entries(skillsByCategory).map(([category, items]) => (
                            items.length > 0 && (
                                <div key={category} className="space-y-2">
                                    <h3 className="text-xs font-black text-blue-600 uppercase tracking-widest border-b border-slate-700 pb-1">{category}</h3>
                                    <ul className="list-disc list-inside text-slate-200">
                                        {items.map((skill, i) => (
                                            <li key={i} className="text-lg font-medium">{skill}</li>
                                        ))}
                                    </ul>
                                </div>
                            )
                        )) : (
                            <p className="text-slate-400 italic">Add your skills to see them here.</p>
                        )}
                    </div>
                </section>

                {/* Projects Section - WOW Redesign */}
                <section id="projects" className="mt-64 space-y-32">
                    <div className="flex flex-col md:flex-row justify-between items-end gap-8 border-b border-slate-900 pb-12">
                        <div className="space-y-4">
                            <motion.span
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                className="text-purple-500 font-bold tracking-[0.3em] uppercase text-xs"
                            >
                                Selected works
                            </motion.span>
                            <h2 className="text-6xl md:text-8xl font-black italic tracking-tighter leading-none">
                                Featured <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-purple-600">Releases.</span>
                            </h2>
                        </div>
                        <p className="text-slate-500 text-sm max-w-[280px] leading-relaxed">
                            A curated exhibition of digital engineering where aesthetics meets functional complexity.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
                        {projects && projects.map((project, index) => {
                            const isEven = index % 2 === 0;
                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 50 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-100px" }}
                                    transition={{ duration: 0.8, delay: index * 0.1 }}
                                    className={`relative lg:col-span-10 ${isEven ? 'lg:col-start-1' : 'lg:col-start-3'} group`}
                                >
                                    {/* Project Number Background */}
                                    <span className="absolute -top-12 -left-6 text-[12rem] font-black text-white/[0.02] select-none pointer-events-none group-hover:text-purple-500/[0.05] transition-colors duration-1000">
                                        0{index + 1}
                                    </span>

                                    <div className={`flex flex-col gap-8 w-full`}>
                                        {/* Content Area - Full Width */}
                                        <div className="w-full space-y-8 relative z-10">
                                            <div className="space-y-4">
                                                <div className="flex items-center gap-4">
                                                    <span className="h-px w-12 bg-purple-500"></span>
                                                    <span className="text-xs font-bold text-purple-400 uppercase tracking-widest">{project.language || "Engineered"}</span>
                                                </div>
                                                <div className="flex justify-between items-start">
                                                    <h3 className="text-5xl md:text-7xl font-bold tracking-tighter group-hover:text-purple-400 transition-colors duration-500">
                                                        {project.name}
                                                    </h3>
                                                    <a href={project.url} target="_blank" rel="noopener noreferrer" className="p-4 bg-white/5 hover:bg-white rounded-full text-white hover:text-black transition-all">
                                                        <ExternalLink size={24} />
                                                    </a>
                                                </div>
                                                <div className="relative">
                                                    <p className="text-slate-400 text-xl md:text-2xl leading-relaxed relative z-10 glass-dark p-8 md:p-12 rounded-[2.5rem] border border-white/[0.03] backdrop-blur-xl">
                                                        {project.description || "A deep dive into high-performance architecture and user-centric design principles."}
                                                    </p>
                                                    <div className="absolute -left-4 top-0 bottom-0 w-1.5 bg-gradient-to-b from-purple-500 to-transparent"></div>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-6 pt-4">
                                                <div className="flex items-center gap-2 text-slate-500 text-lg">
                                                    <Star size={20} className="text-amber-500" />
                                                    <span className="font-bold font-mono">{project.stars || '0'}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            )
                        })}
                    </div>
                </section>

                {/* Experience & Education Section */}
                <section className="mt-40 grid grid-cols-1 lg:grid-cols-2 gap-20">
                    <div className="space-y-12">
                        <h2 className="text-3xl font-bold tracking-tighter text-purple-400">Experience</h2>
                        <div className="space-y-8">
                            {experience && experience.map((exp, i) => (
                                <div key={i} className="group relative pl-8 border-l border-slate-800 hover:border-purple-500 transition-colors">
                                    <div className="absolute left-0 top-0 -translate-x-1/2 w-3 h-3 rounded-full bg-slate-800 group-hover:bg-purple-500 transition-colors"></div>
                                    <p className="text-xs font-bold text-slate-500 mb-1">{exp.period}</p>
                                    <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                                    <p className="text-purple-400 text-sm mb-2">{exp.company}</p>
                                    <p className="text-slate-400 text-sm leading-relaxed">{exp.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="space-y-12">
                        <h2 className="text-3xl font-bold tracking-tighter text-pink-400">Education</h2>
                        <div className="space-y-8">
                            {education && education.map((edu, i) => (
                                <div key={i} className="group relative pl-8 border-l border-slate-800 hover:border-pink-500 transition-colors">
                                    <div className="absolute left-0 top-0 -translate-x-1/2 w-3 h-3 rounded-full bg-slate-800 group-hover:bg-pink-500 transition-colors"></div>
                                    <p className="text-xs font-bold text-slate-500 mb-1">{edu.period}</p>
                                    <h3 className="text-xl font-bold text-white">{edu.degree}</h3>
                                    <p className="text-pink-400 text-sm">{edu.school}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Contact CTA */}
                <section id="contact" className="mt-40 relative">
                    <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-[3rem] p-12 md:p-24 text-center space-y-8 overflow-hidden relative">
                        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                                <defs><pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5" /></pattern></defs>
                                <rect width="100" height="100" fill="url(#grid)" />
                            </svg>
                        </div>
                        <h2 className="text-4xl md:text-7xl font-black tracking-tighter text-white">Let's build <br /> something amazing.</h2>
                        <p className="text-purple-100 text-lg max-w-xl mx-auto">Have a project in mind or just want to say hi? I'm always open to new connections.</p>
                        <a href={`mailto:${email}`} className="inline-flex items-center gap-3 bg-white text-slate-950 px-10 py-5 rounded-full font-black text-xl hover:scale-105 transition-transform shadow-2xl">
                            <MessageCircle size={24} />
                            Say Hello
                        </a>
                    </div>
                </section>
            </main>

            <footer className="max-w-6xl mx-auto px-6 py-20 flex flex-col md:flex-row justify-between items-center gap-8 border-t border-slate-900 relative z-10">
                <p className="text-slate-500 text-sm">© {new Date().getFullYear()} {fullName}. All rights reserved.</p>
                <div className="flex gap-8">
                    {socials?.twitter && <a href={`https://${socials.twitter}`} target="_blank" rel="noopener noreferrer"><Twitter size={18} className="text-slate-500 hover:text-white transition-colors" /></a>}
                    {github && <a href={`https://github.com/${github}`} target="_blank" rel="noopener noreferrer"><Github size={18} className="text-slate-500 hover:text-white transition-colors" /></a>}
                    {socials?.linkedin && <a href={`https://${socials.linkedin}`} target="_blank" rel="noopener noreferrer"><Linkedin size={18} className="text-slate-500 hover:text-white transition-colors" /></a>}
                    {socials?.instagram && <a href={`https://${socials.instagram}`} target="_blank" rel="noopener noreferrer"><Instagram size={18} className="text-slate-500 hover:text-white transition-colors" /></a>}
                </div>
            </footer>
        </div>
    );
};

export default TemplateTwo;
