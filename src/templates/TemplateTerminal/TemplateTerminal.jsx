import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Terminal, Github, Mail, Globe, ExternalLink, Linkedin, Twitter,
    Instagram, Briefcase, GraduationCap, Code, Cpu, Shield, Command
} from 'lucide-react';

const TemplateTerminal = ({ data }) => {
    const { fullName, title, bio, email, skills, projects, github, avatar, experience, education, socials } = data;
    const [lines, setLines] = useState([]);
    const [command, setCommand] = useState('');

    const initialLines = [
        `> INITIALIZING SYSTEM...`,
        `> LOADING KERNEL... OK`,
        `> DECRYPTING USER_PROFILE: ${fullName?.toUpperCase() || 'USER'}`,
        `> RECOGNIZING ROLE: ${title?.toUpperCase() || 'DEVELOPER'}`,
        `> SYSTEM READY.`,
        ``,
        `Type 'help' to see available commands.`
    ];

    useEffect(() => {
        let i = 0;
        const interval = setInterval(() => {
            if (i < initialLines.length) {
                setLines(prev => [...prev, initialLines[i]]);
                i++;
            } else {
                clearInterval(interval);
            }
        }, 150);
        return () => clearInterval(interval);
    }, []);

    const handleCommand = (e) => {
        if (e.key === 'Enter') {
            const input = command.toLowerCase().trim();
            let response = `> ${command}`;
            let output = '';

            switch (input) {
                case 'help':
                    output = 'Available commands: about, skills, projects, contact, clear';
                    break;
                case 'about':
                    output = bio || 'Bio data encrypted or not provided.';
                    break;
                case 'skills':
                    output = `STK_REPORT: ${skills?.join(', ') || 'NONE'}`;
                    break;
                case 'clear':
                    setLines([]);
                    setCommand('');
                    return;
                default:
                    output = `Command not found: ${input}. Type 'help' for assistance.`;
            }

            setLines(prev => [...prev, response, output]);
            setCommand('');
        }
    };

    return (
        <div className="min-h-screen bg-black text-green-500 font-mono p-4 md:p-10 selection:bg-green-500/30 overflow-x-hidden">
            {/* Matrix Scanline Effect */}
            <div className="fixed inset-0 pointer-events-none z-50 opacity-10 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]"></div>

            <div className="max-w-5xl mx-auto space-y-12">
                {/* Header Terminal Window */}
                <div className="border border-green-500/30 rounded-lg overflow-hidden shadow-[0_0_20px_rgba(34,197,94,0.1)]">
                    <div className="bg-green-500/10 px-4 py-2 flex items-center justify-between border-b border-green-500/30">
                        <div className="flex gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                            <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                            <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                        </div>
                        <div className="text-[10px] uppercase tracking-widest font-black text-green-500/50 flex items-center gap-2">
                            <Shield size={10} />
                            Secured Connection: 127.0.0.1
                        </div>
                    </div>

                    <div className="p-6 md:p-8 space-y-4 min-h-[400px]">
                        <div className="flex flex-col md:flex-row gap-8 items-start mb-10">
                            <div className="w-32 h-32 border-2 border-green-500/20 p-1 relative group">
                                <div className="absolute inset-0 border border-green-500 animate-pulse"></div>
                                {avatar ? (
                                    <img src={avatar} alt={fullName} className="w-full h-full object-cover grayscale brightness-50 sepia-[.9] hue-rotate-[70deg] contrast-150" />
                                ) : (
                                    <div className="w-full h-full bg-green-500/5 flex items-center justify-center">
                                        <Cpu size={48} className="text-green-500/20" />
                                    </div>
                                )}
                            </div>
                            <div className="space-y-2">
                                <h1 className="text-4xl md:text-5xl font-black tracking-tighter uppercase glitch" data-text={fullName}>
                                    {fullName || 'ACCESSING_NAME...'}
                                </h1>
                                <p className="text-green-500/60 uppercase tracking-[0.3em] text-xs">
                                    AUTH_IDENTITY: {title || 'UNDEFINED'}
                                </p>
                            </div>
                        </div>

                        <div className="space-y-1">
                            {lines.map((line, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -5 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="text-sm md:text-base leading-relaxed"
                                >
                                    {line}
                                </motion.div>
                            ))}
                            <div className="flex items-center gap-2 pt-2">
                                <span className="text-green-400 font-black animate-pulse">{">"}</span>
                                <input
                                    type="text"
                                    value={command}
                                    onChange={(e) => setCommand(e.target.value)}
                                    onKeyDown={handleCommand}
                                    autoFocus
                                    className="bg-transparent border-none outline-none flex-1 text-green-400 placeholder:text-green-900"
                                    placeholder="Execute command..."
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Skills/System Modules */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="border border-green-500/20 p-8 space-y-6">
                        <div className="flex items-center gap-2 text-green-500 border-b border-green-500/20 pb-4">
                            <Code size={20} />
                            <h2 className="font-black uppercase tracking-widest text-sm">System_Packages</h2>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            {skills && skills.map((skill, i) => (
                                <div key={i} className="text-xs group flex items-center gap-2">
                                    <span className="text-green-900 group-hover:text-green-500 transition-colors">[{i + 1}]</span>
                                    {skill.toUpperCase()}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="border border-green-500/20 p-8 space-y-6">
                        <div className="flex items-center gap-2 text-green-500 border-b border-green-500/20 pb-4">
                            <Briefcase size={20} />
                            <h2 className="font-black uppercase tracking-widest text-sm">Operation_Logs</h2>
                        </div>
                        <div className="space-y-4">
                            {experience && experience.map((exp, i) => (
                                <div key={i} className="text-xs space-y-1">
                                    <div className="flex justify-between font-black">
                                        <span>{exp.role.toUpperCase()}</span>
                                        <span className="text-green-900">{exp.period}</span>
                                    </div>
                                    <div className="text-green-500/60 ">{exp.company.toUpperCase()}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Projects - Terminal List */}
                <div className="space-y-8">
                    <div className="flex items-center gap-4">
                        <h2 className="text-2xl font-black uppercase tracking-tighter">Project_Repositories</h2>
                        <div className="h-px flex-1 bg-green-500/20"></div>
                    </div>

                    <div className="grid grid-cols-1 gap-4">
                        {projects && projects.map((project, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ backgroundColor: 'rgba(34, 197, 94, 0.05)' }}
                                className="group border border-green-500/10 p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 hover:border-green-500/40 transition-all relative overflow-hidden"
                            >
                                <div className="absolute left-0 top-0 w-1 h-full bg-green-500/20 group-hover:bg-green-500 transition-all"></div>
                                <div className="space-y-4 flex-1">
                                    <div className="flex items-center gap-4">
                                        <div className="text-[10px] bg-green-500/10 text-green-500 px-3 py-0.5 font-black tracking-widest uppercase ring-1 ring-green-500/30">
                                            {project.language || "ASM"}
                                        </div>
                                        <div className="h-px w-8 bg-green-500/20"></div>
                                    </div>
                                    <div className="space-y-2">
                                        <h3 className="font-black text-3xl group-hover:text-white transition-colors tracking-tighter uppercase italic">
                                            {project.name.toUpperCase()}
                                        </h3>
                                        <p className="text-sm md:text-base text-green-500/70 max-w-2xl leading-relaxed border-l border-green-500/10 pl-4 py-1">
                                            {project.description || "Experimental architecture deployment detected."}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <a href={project.url} target="_blank" rel="noopener noreferrer" className="text-xs font-black border-2 border-green-500/40 px-6 py-2 hover:bg-green-500 hover:text-black transition-all uppercase flex items-center gap-2">
                                        EXEC_SOURCE <ExternalLink size={14} />
                                    </a>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Site Footer */}
                <footer className="pt-20 pb-10 border-t border-green-500/10 flex flex-col md:flex-row justify-between items-center gap-6 opacity-40 grayscale hover:grayscale-0 hover:opacity-100 transition-all">
                    <div className="flex gap-6">
                        {github && <a href={`https://github.com/${github}`}><Github size={18} /></a>}
                        {socials?.linkedin && <a href={`https://${socials.linkedin}`}><Linkedin size={18} /></a>}
                        {socials?.twitter && <a href={`https://${socials.twitter}`}><Twitter size={18} /></a>}
                    </div>
                    <div className="text-[10px] uppercase font-bold tracking-[0.5em]">
                        Terminal_V1 | © {new Date().getFullYear()} {fullName}
                    </div>
                </footer>
            </div>

            <style>{`
                .glitch {
                    position: relative;
                }
                .glitch::before, .glitch::after {
                    content: attr(data-text);
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                }
                .glitch:hover::before {
                    left: 2px;
                    text-shadow: -2px 0 #ff00c1;
                    clip: rect(44px, 450px, 56px, 0);
                    animation: glitch-anim 5s infinite linear alternate-reverse;
                }
                .glitch:hover::after {
                    left: -2px;
                    text-shadow: -2px 0 #00fff9, 2px 2px #ff00c1;
                    animation: glitch-anim2 1s infinite linear alternate-reverse;
                }
                @keyframes glitch-anim {
                    0% { clip: rect(31px, 9999px, 94px, 0); }
                    20% { clip: rect(62px, 9999px, 42px, 0); }
                }
                @keyframes glitch-anim2 {
                    0% { clip: rect(65px, 9999px, 100px, 0); }
                    20% { clip: rect(50px, 9999px, 30px, 0); }
                }
            `}</style>
        </div>
    );
};

export default TemplateTerminal;
