import React from 'react';
import { Github, Mail, Globe, ExternalLink, Linkedin, Twitter, MapPin, GraduationCap, Briefcase, Image as ImageIcon, FileText, Download } from 'lucide-react';
import { motion } from 'framer-motion';

const TemplateOne = ({ data }) => {
    const { fullName, title, bio, email, skills, skillsByCategory, projects, github, avatar, experience, education, socials, resumeUrl, resumeData } = data;

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <div className="bg-white text-slate-900 min-h-screen font-sans selection:bg-blue-100 selection:text-blue-900">
            <div className="max-w-4xl mx-auto px-8 py-24 space-y-32">
                {/* Hero Section */}
                <motion.header
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-8"
                >
                    <div className="flex flex-col md:flex-row gap-8 items-start">
                        {avatar && (
                            <img src={avatar} alt={fullName} className="w-32 h-32 rounded-full object-cover border-4 border-slate-100 shadow-xl" />
                        )}
                        <div className="space-y-4">
                            <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-slate-950">
                                {fullName || "Your Name"}
                            </h1>
                            <p className="text-xl md:text-2xl text-slate-500 font-medium">
                                {title || "Professional Title"}
                            </p>
                        </div>
                    </div>
                    <p className="text-lg md:text-xl text-slate-600 max-w-2xl leading-relaxed">
                        {bio || "Your short bio description will appear here. Tell the world what you do and what makes you unique."}
                    </p>
                    <div className="flex flex-wrap gap-6 pt-6">
                        {email && (
                            <a href={`mailto:${email}`} className="flex items-center gap-2 text-slate-900 hover:text-blue-600 font-semibold transition-colors bg-slate-100 px-4 py-2 rounded-full">
                                <Mail size={18} />
                                Email
                            </a>
                        )}
                        {socials?.linkedin && (
                            <a href={`https://${socials.linkedin}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-slate-900 hover:text-blue-600 font-semibold transition-colors bg-slate-100 px-4 py-2 rounded-full">
                                <Linkedin size={18} />
                                LinkedIn
                            </a>
                        )}
                        {github && (
                            <a href={`https://github.com/${github}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-slate-900 hover:text-blue-600 font-semibold transition-colors bg-slate-100 px-4 py-2 rounded-full">
                                <Github size={18} />
                                GitHub
                            </a>
                        )}
                        {(resumeUrl || resumeData) && (
                            <a
                                href={resumeUrl || resumeData}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 text-white hover:bg-blue-700 font-semibold transition-colors bg-blue-600 px-6 py-2 rounded-full shadow-lg shadow-blue-500/20"
                                download={resumeData ? "Resume.pdf" : undefined}
                            >
                                <Download size={18} />
                                Download CV
                            </a>
                        )}
                    </div>
                </motion.header>

                {/* CTA Buttons */}
                <div className="flex gap-4 mt-6">
                    <a href="#projects" className="px-6 py-2 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition-colors shadow-md shadow-blue-500/20">
                        View Projects
                    </a>
                    <a href="#contact" className="px-6 py-2 bg-slate-800 text-white rounded-full font-semibold hover:bg-slate-700 transition-colors shadow-md shadow-slate-500/20">
                        Contact
                    </a>
                </div>

                {/* About Me Section */}
                <section id="about" className="space-y-6">
                    <h2 className="text-3xl font-display font-bold">About Me</h2>
                    <p className="text-lg text-slate-600 max-w-3xl leading-relaxed">
                        {bio || "A passionate Full Stack Developer with expertise in modern web technologies, building scalable and performant applications. I love turning complex problems into elegant solutions and continuously learning new tools and frameworks."}
                    </p>
                </section>

                {/* Experience Section */}
                <section className="space-y-12">
                    <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400">Professional Experience</h2>
                    <div className="space-y-16">
                        {experience && experience.map((exp, index) => (
                            <div key={index} className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                <div className="text-slate-400 font-medium">{exp.period}</div>
                                <div className="md:col-span-2 space-y-4">
                                    <h3 className="text-2xl font-bold text-slate-950">{exp.role} — <span className="text-blue-600">{exp.company}</span></h3>
                                    <p className="text-slate-600 leading-relaxed">{exp.description}</p>
                                    <div className="flex items-center gap-2 text-slate-400 text-sm">
                                        <MapPin size={14} />
                                        {exp.location}
                                    </div>
                                </div>
                            </div>
                        ))}
                        {(!experience || experience.length === 0) && <p className="text-slate-400 italic">No experience listed.</p>}
                    </div>
                </section>

                {/* Skills Section */}
                <section className="space-y-12">
                    <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400">Skills & expertise</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                        {skillsByCategory ? Object.entries(skillsByCategory).map(([category, items]) => (
                            items.length > 0 && (
                                <div key={category} className="space-y-4">
                                    <h3 className="text-xs font-black text-blue-600 uppercase tracking-widest border-b border-slate-100 pb-2">{category}</h3>
                                    <div className="flex flex-col gap-2">
                                        {items.map((skill, i) => (
                                            <span key={i} className="text-xl font-bold text-slate-900">{skill}</span>
                                        ))}
                                    </div>
                                </div>
                            )
                        )) : (
                            <div className="flex flex-wrap gap-x-12 gap-y-6">
                                {skills && skills.map((skill, index) => (
                                    <span key={index} className="text-3xl md:text-4xl font-bold text-slate-200 hover:text-slate-900 transition-colors cursor-default">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>
                </section>

                {/* Projects Section */}
                <section className="space-y-16">
                    <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400">Selected Works</h2>
                    <motion.div
                        variants={container}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-24"
                    >
                        {projects && projects.map((project, index) => (
                            <motion.div key={index} variants={item} className="group space-y-4 p-8 bg-slate-50/50 rounded-2xl border border-slate-100 hover:border-blue-200 hover:bg-white transition-all">
                                <div className="flex justify-between items-start">
                                    <h3 className="text-2xl font-bold text-slate-950 group-hover:text-blue-600 transition-colors">
                                        {project.name}
                                    </h3>
                                    <a href={project.url} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-600 p-2 bg-white rounded-full shadow-sm">
                                        <ExternalLink size={18} />
                                    </a>
                                </div>
                                <p className="text-slate-600 leading-relaxed">
                                    {project.description}
                                </p>
                                <div className="pt-2 flex items-center gap-3">
                                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 border border-slate-200 px-2 py-0.5 rounded">
                                        {project.language}
                                    </span>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </section>

                {/* Footer / Contact */}
                <footer className="border-t border-slate-100 pt-24 pb-12 text-center">
                    <p className="text-slate-400 text-sm mb-8 italic">Let's work together</p>
                    <a href={`mailto:${email}`} className="text-4xl md:text-6xl font-bold text-slate-950 hover:text-blue-600 transition-colors">
                        {email || "hello@example.com"}
                    </a>
                    <div className="flex justify-center flex-wrap gap-8 mt-16 text-slate-400">
                        {github && <a href={`https://github.com/${github}`} target="_blank" rel="noopener noreferrer"><Github size={20} className="hover:text-slate-900 transition-colors" /></a>}
                        {socials?.linkedin && <a href={`https://${socials.linkedin}`} target="_blank" rel="noopener noreferrer"><Linkedin size={20} className="hover:text-slate-900 transition-colors" /></a>}
                        {socials?.twitter && <a href={`https://${socials.twitter}`} target="_blank" rel="noopener noreferrer"><Twitter size={20} className="hover:text-slate-900 transition-colors" /></a>}
                    </div>
                    <p className="mt-20 text-xs text-slate-400">
                        © {new Date().getFullYear()} {fullName}. Built with DevGen.
                    </p>
                </footer>
            </div>
        </div>
    );
};

export default TemplateOne;
