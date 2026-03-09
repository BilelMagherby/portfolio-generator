import React from 'react';
import { Github, Mail, Globe, ExternalLink, Linkedin, Twitter, Rocket, Cpu, Terminal, Sparkles, GraduationCap, Instagram } from 'lucide-react';
import { motion } from 'framer-motion';

const TemplateThree = ({ data }) => {
    const { fullName, title, bio, email, skills, projects, github, avatar, experience, education, socials } = data;

    return (
        <div className="bg-[#020617] text-cyan-50 min-h-screen font-mono selection:bg-cyan-500/30 overflow-x-hidden">
            {/* Matrix-like background effect */}
            <div className="fixed inset-0 opacity-20 pointer-events-none">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(18,24,38,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]"></div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(6,182,212,0.1),transparent_70%)]"></div>
            </div>

            <div className="max-w-6xl mx-auto px-6 py-20 relative z-10">
                <header className="flex flex-col md:flex-row gap-12 items-center mb-40">
                    <motion.div
                        initial={{ rotate: -10, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        className="w-48 h-48 relative"
                    >
                        <div className="absolute inset-0 border-4 border-cyan-500 rounded-full animate-spin-slow"></div>
                        <div className="absolute inset-2 border-2 border-dashed border-cyan-400/50 rounded-full animate-reverse-spin"></div>
                        <div className="absolute inset-4 bg-cyan-950/50 rounded-full flex items-center justify-center backdrop-blur-xl overflow-hidden border border-cyan-500/30">
                            {avatar ? (
                                <img src={avatar} alt={fullName} className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity" />
                            ) : (
                                <Cpu size={64} className="text-cyan-400" />
                            )}
                        </div>
                    </motion.div>

                    <div className="flex-1 text-center md:text-left space-y-6">
                        <motion.div
                            initial={{ x: -20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold uppercase tracking-[0.2em]"
                        >
                            <Terminal size={12} />
                            System Online
                        </motion.div>
                        <motion.h1
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.1 }}
                            className="text-5xl md:text-7xl font-black italic tracking-tighter"
                        >
                            {fullName?.toUpperCase() || "DEVELOPER"}
                        </motion.h1>
                        <motion.p
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="text-lg text-cyan-400/80 font-bold tracking-tight max-w-2xl"
                        >
                            {title || "QUANTUM SYSTEMS ENGINEER"}
                        </motion.p>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.3 }}
                            className="text-slate-400 leading-relaxed max-w-xl"
                        >
                            {bio || "Accessing user biography... [ENCRYPTED DATA] Personal description protocol initiated."}
                        </motion.p>
                    </div>
                </header>

                {/* Tech Stack - Cyber Style */}
                <section className="mb-40">
                    <div className="flex items-center gap-4 mb-12">
                        <div className="h-px flex-1 bg-gradient-to-r from-cyan-500/50 to-transparent"></div>
                        <h2 className="text-sm font-black uppercase tracking-[0.5em] text-cyan-500">Core_Capabilities</h2>
                        <div className="h-px flex-1 bg-gradient-to-l from-cyan-500/50 to-transparent"></div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {skills && skills.map((skill, index) => (
                            <motion.div
                                key={index}
                                whileHover={{ scale: 1.05, borderColor: 'rgba(6,182,212,0.8)' }}
                                className="group relative p-6 bg-cyan-950/20 border border-cyan-500/20 rounded-none overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 p-1">
                                    <Sparkles size={10} className="text-cyan-500/30 group-hover:text-cyan-500" />
                                </div>
                                <div className="relative z-10 font-bold text-center text-cyan-100 group-hover:text-cyan-400 transition-colors">
                                    {skill.toUpperCase()}
                                </div>
                                <div className="absolute bottom-0 left-0 h-1 bg-cyan-500 w-0 group-hover:w-full transition-all duration-500"></div>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* Timeline - Cyber Style */}
                <section className="mb-40">
                    <h2 className="text-4xl font-black italic mb-12 flex items-center gap-4 text-cyan-500">
                        <Terminal className="text-cyan-500" />
                        OPERATION_TIMELINE
                    </h2>

                    <div className="space-y-12">
                        {experience && experience.map((exp, i) => (
                            <div key={i} className="relative pl-12 border-l-2 border-cyan-500/20 py-2 group">
                                <div className="absolute left-0 top-4 -translate-x-1/2 w-4 h-4 bg-cyan-950 border-2 border-cyan-500 group-hover:scale-125 transition-transform"></div>
                                <div className="text-[10px] font-black text-cyan-500/60 mb-1">{exp.period?.toUpperCase()}</div>
                                <h3 className="text-2xl font-black tracking-tighter text-cyan-100">{exp.role}</h3>
                                <div className="text-sm font-bold text-cyan-400 mb-4">{exp.company?.toUpperCase()}</div>
                                <p className="text-slate-400 max-w-2xl leading-relaxed text-sm">{exp.description}</p>
                            </div>
                        ))}
                    </div>

                    <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8">
                        {education && education.map((edu, i) => (
                            <div key={i} className="p-6 bg-cyan-950/20 border border-cyan-500/10 hover:border-cyan-500/40 transition-colors">
                                <div className="flex items-center gap-3 mb-4">
                                    <GraduationCap className="text-cyan-500" size={20} />
                                    <span className="text-[10px] font-black tracking-widest text-cyan-500/50">ACADEMIC_PROTOCOL</span>
                                </div>
                                <h4 className="text-xl font-black italic text-cyan-50">{edu.degree}</h4>
                                <p className="text-cyan-400 text-xs font-bold mt-1">{edu.school}</p>
                                <div className="mt-4 text-[10px] font-black text-slate-500">{edu.period}</div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Projects Grid - Neo UI */}
                <section className="mb-40">
                    <h2 className="text-4xl font-black italic mb-12 flex items-center gap-4">
                        <Rocket className="text-cyan-500" />
                        DEPLOYED_MODULES
                    </h2>

                    <div className="grid grid-cols-1 gap-12">
                        {projects && projects.map((project, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="group bg-cyan-950/10 border border-cyan-500/10 p-10 hover:bg-cyan-900/10 hover:border-cyan-500/30 transition-all flex flex-col gap-6"
                            >
                                <div className="flex justify-between items-start">
                                    <div className="space-y-2">
                                        <div className="flex items-center gap-3">
                                            <span className="text-[10px] font-black text-cyan-500/50 tracking-tighter">0{index + 1} //</span>
                                            <span className="text-[10px] font-black tracking-widest bg-cyan-500/20 text-cyan-400 px-3 py-0.5 ring-1 ring-cyan-500/30 uppercase">
                                                {project.language || "Module"}
                                            </span>
                                        </div>
                                        <h3 className="text-4xl md:text-5xl font-black italic text-cyan-100 group-hover:text-cyan-400 transition-colors uppercase leading-none">{project.name}</h3>
                                    </div>
                                    <a href={project.url} target="_blank" rel="noopener noreferrer" className="p-4 border border-cyan-500/20 text-cyan-500 hover:bg-cyan-500 hover:text-cyan-950 transition-all shadow-[0_0_15px_rgba(6,182,212,0.1)]">
                                        <ExternalLink size={24} />
                                    </a>
                                </div>
                                <div className="relative">
                                    <p className="text-slate-400 text-lg md:text-xl border-l-4 border-cyan-500/40 pl-8 py-4 leading-relaxed bg-cyan-500/[0.02]">
                                        {project.description || "Deploying experimental data architectures and user-centric interfaces through quantum-scale engineering."}
                                    </p>
                                    <div className="absolute left-0 top-0 w-1 bottom-0 bg-cyan-500 animate-pulse"></div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* Footer Contact - Terminal Style */}
                <footer className="border-2 border-cyan-500/20 p-12 bg-black/40 backdrop-blur-xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6">
                            <h2 className="text-4xl font-black italic">ESTABLISH_LINK</h2>
                            <p className="text-cyan-400/60 font-medium">Ready to initiate collaborative protocol across sectors.</p>
                            <div className="space-y-4">
                                <div className="flex items-center gap-3 text-cyan-400">
                                    <Mail size={18} />
                                    <span className="font-bold underline underline-offset-4">{email}</span>
                                </div>
                                <div className="flex gap-6 mt-8">
                                    {github && <a href={`https://github.com/${github}`} target="_blank" rel="noopener noreferrer"><Github className="text-cyan-500 hover:scale-125 transition-transform cursor-pointer" /></a>}
                                    {socials?.linkedin && <a href={`https://${socials.linkedin}`} target="_blank" rel="noopener noreferrer"><Linkedin className="text-cyan-500 hover:scale-125 transition-transform cursor-pointer" /></a>}
                                    {socials?.twitter && <a href={`https://${socials.twitter}`} target="_blank" rel="noopener noreferrer"><Twitter className="text-cyan-500 hover:scale-125 transition-transform cursor-pointer" /></a>}
                                    {socials?.instagram && <a href={`https://${socials.instagram}`} target="_blank" rel="noopener noreferrer"><Instagram className="text-cyan-500 hover:scale-125 transition-transform cursor-pointer" /></a>}
                                </div>
                            </div>
                        </div>
                        <div className="p-8 bg-cyan-500/5 border border-cyan-500/20 space-y-4 opacity-50 overflow-hidden">
                            <div className="text-[10px] text-cyan-500/40">LOG_SNAPSHOT_{new Date().getTime()}</div>
                            <div className="text-[10px] text-cyan-500/70">{">"} INITIALIZING HANDSHAKE...</div>
                            <div className="text-[10px] text-cyan-500/70">{">"} ENCRYPTING PACKETS...</div>
                            <div className="text-[10px] text-cyan-500/70">{">"} CONNECTION SECURE.</div>
                            <div className="h-1 w-full bg-cyan-950 overflow-hidden">
                                <div className="h-full bg-cyan-500 animate-[loading_2s_ease-in-out_infinite]"></div>
                            </div>
                        </div>
                    </div>
                    <div className="mt-20 pt-8 border-t border-cyan-500/10 flex justify-between items-center text-[10px] font-black tracking-[0.3em] text-cyan-900">
                        <div>© {new Date().getFullYear()} {fullName?.toUpperCase()} // ROOT</div>
                        <div>PORTFOLIO_GENERATOR_V1.0</div>
                    </div>
                </footer>
            </div>

            <style>{`
        @keyframes loading {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-spin-slow {
          animation: spin 8s linear infinite;
        }
        .animate-reverse-spin {
          animation: spin 12s linear infinite reverse;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
        </div>
    );
};

export default TemplateThree;
