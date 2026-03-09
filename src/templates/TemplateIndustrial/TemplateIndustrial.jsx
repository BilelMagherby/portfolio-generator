import React from 'react';
import { motion } from 'framer-motion';
import {
    Github, Mail, Globe, ExternalLink, Linkedin, Twitter,
    Instagram, Briefcase, GraduationCap, MapPin, Hash, ArrowRight, Layers
} from 'lucide-react';

const TemplateIndustrial = ({ data }) => {
    const { fullName, title, bio, email, skills, projects, github, avatar, experience, education, socials } = data;

    return (
        <div className="min-h-screen bg-white text-black font-mono selection:bg-black selection:text-white overflow-x-hidden">
            {/* Grid Pattern Background */}
            <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>

            <div className="max-w-[1400px] mx-auto px-6 py-12 md:py-24 relative z-10">
                {/* Massive Header Section */}
                <header className="border-b-[12px] border-black pb-12 mb-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
                    <div className="lg:col-span-8 space-y-6">
                        <motion.div
                            initial={{ x: -100, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            className="inline-block bg-black text-white px-4 py-1 text-sm font-black uppercase tracking-tighter"
                        >
                            AVAILABILITY: OPEN_FOR_HIRE
                        </motion.div>
                        <motion.h1
                            initial={{ x: -100, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: 0.1 }}
                            className="text-[12vw] lg:text-[10vw] font-black leading-[0.8] tracking-tighter uppercase"
                        >
                            {fullName || "FULL_NAME"}
                        </motion.h1>
                        <motion.p
                            initial={{ x: -100, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="text-2xl font-black text-black/40 uppercase tracking-tighter"
                        >
                            {title || "STARK_ENGINEER"}
                        </motion.p>
                    </div>

                    <div className="lg:col-span-4 flex justify-end">
                        <motion.div
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="w-full aspect-square border-[8px] border-black overflow-hidden bg-black"
                        >
                            {avatar ? (
                                <img src={avatar} alt={fullName} className="w-full h-full object-cover grayscale brightness-90 contrast-125" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center">
                                    <Layers size={140} className="text-white" />
                                </div>
                            )}
                        </motion.div>
                    </div>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-24">
                    {/* Sidebar Info */}
                    <aside className="lg:col-span-3 space-y-12">
                        <section className="space-y-4">
                            <h2 className="text-xs font-black bg-black text-white px-3 py-1 inline-block uppercase tracking-widest">Connect</h2>
                            <div className="space-y-2 font-bold text-sm underline decoration-2 decoration-black/20 underline-offset-4">
                                {email && <a href={`mailto:${email}`} className="block hover:decoration-black">{email}</a>}
                                {github && <a href={`https://github.com/${github}`} className="block hover:decoration-black">G_GITHUB</a>}
                                {socials?.linkedin && <a href={`https://${socials.linkedin}`} className="block hover:decoration-black">L_LINKEDIN</a>}
                                {socials?.twitter && <a href={`https://${socials.twitter}`} className="block hover:decoration-black">T_TWITTER</a>}
                            </div>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-xs font-black bg-black text-white px-3 py-1 inline-block uppercase tracking-widest">Capabilities</h2>
                            <div className="flex flex-wrap gap-2 text-xs font-black">
                                {skills && skills.map((skill, i) => (
                                    <span key={i} className="border-2 border-black px-3 py-1 hover:bg-black hover:text-white transition-colors uppercase">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </section>
                    </aside>

                    {/* Main Content */}
                    <main className="lg:col-span-9 space-y-32">
                        {/* Bio / Manifest */}
                        <section className="space-y-8">
                            <div className="flex items-center gap-4">
                                <span className="text-4xl font-black italic">01 //</span>
                                <h2 className="text-4xl font-black uppercase tracking-tighter">Manifesto</h2>
                            </div>
                            <p className="text-2xl md:text-4xl font-black leading-tight uppercase tracking-tighter">
                                {bio || "RAW_DESCRIPTION: CONSTRUCTING SYSTEMS WITH PRECISION AND BRUTAL EFFICIENCY."}
                            </p>
                        </section>

                        {/* Professional Timeline */}
                        <section className="space-y-12">
                            <div className="flex items-center gap-4">
                                <span className="text-4xl font-black italic">02 //</span>
                                <h2 className="text-4xl font-black uppercase tracking-tighter">Experience_Registry</h2>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-black border border-black shadow-[10px_10px_0px_rgba(0,0,0,1)]">
                                {experience && experience.map((exp, i) => (
                                    <div key={i} className="bg-white p-8 space-y-4 hover:invert transition-all duration-300">
                                        <div className="text-xs font-black opacity-40">{exp.period}</div>
                                        <h3 className="text-2xl font-black uppercase tracking-tighter">{exp.role}</h3>
                                        <div className="text-sm font-bold border-l-4 border-black pl-3 uppercase">{exp.company}</div>
                                        <p className="text-sm text-black/60 font-bold uppercase tracking-tighter">{exp.description}</p>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Projects - The Raw Grid */}
                        <section className="space-y-12">
                            <div className="flex items-center gap-4">
                                <span className="text-4xl font-black italic">03 //</span>
                                <h2 className="text-4xl font-black uppercase tracking-tighter">Production_Archive</h2>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {projects && projects.map((project, i) => (
                                    <motion.div
                                        key={i}
                                        whileHover={{ x: 5, y: -5 }}
                                        className="group border-[6px] border-black p-8 space-y-6 hover:shadow-[15px_15px_0px_rgba(0,0,0,1)] transition-all bg-white"
                                    >
                                        <div className="space-y-4">
                                            <div className="flex justify-between items-start">
                                                <div className="space-y-1">
                                                    <div className="text-[10px] font-black uppercase tracking-[0.2em] bg-black text-white px-2 py-0.5 inline-block">{project.language || "CORE"}</div>
                                                    <h3 className="text-3xl font-black uppercase tracking-tighter leading-none pr-4">{project.name}</h3>
                                                </div>
                                                <a href={project.url} target="_blank" rel="noopener noreferrer" className="p-2 border-2 border-black hover:bg-black hover:text-white transition-all">
                                                    <ExternalLink size={20} />
                                                </a>
                                            </div>
                                            <p className="text-sm font-bold text-black leading-relaxed uppercase pr-4 border-l-4 border-black/10 pl-4">
                                                {project.description || "PRODUCTION_PHASE: EXPERIMENTAL_DEPLOYMENT."}
                                            </p>
                                        </div>
                                        <div className="pt-4 flex items-center gap-4">
                                            <div className="h-px flex-1 bg-black/10"></div>
                                            <div className="text-[10px] font-black uppercase">REF_ID: 0{i + 1}</div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </section>
                    </main>
                </div>

                {/* Industrial Footer */}
                <footer className="mt-64 border-t-[12px] border-black pt-12 flex flex-col md:flex-row justify-between items-start gap-12">
                    <div className="space-y-2">
                        <div className="text-7xl font-black tracking-tighter">EST_19XX</div>
                        <div className="text-xs font-black uppercase tracking-widest bg-black text-white px-3 py-1">DEPLOYED_VIA_DEVGEN</div>
                    </div>
                    <div className="text-right space-y-2">
                        <div className="text-xs font-black uppercase tracking-widest">System_User: {fullName?.toUpperCase()}</div>
                        <div className="text-xs font-black uppercase tracking-widest text-black/40">© {new Date().getFullYear()} ALL_RIGHTS_RESERVED</div>
                    </div>
                </footer>
            </div>
        </div>
    );
};

export default TemplateIndustrial;
