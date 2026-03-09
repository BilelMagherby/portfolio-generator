import React from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { ChevronLeft, Check, Layout, Monitor, Rocket, Sparkles, Code, Briefcase } from 'lucide-react';
import { motion } from 'framer-motion';

const TemplateSelector = ({ onFinish, onPrev }) => {
    const { portfolioData, setPortfolioData } = usePortfolio();

    const templates = [
        {
            id: 'minimalist',
            name: 'Clean Minimalist',
            description: 'Elegant white and gray design emphasizing typography and whitespace.',
            icon: <Layout className="text-blue-400" />,
            color: 'from-blue-500/20 to-indigo-500/20'
        },
        {
            id: 'modern',
            name: 'Dark Premium',
            description: 'Sophisticated dark mode with high contrast accents and smooth gradients.',
            icon: <Monitor className="text-purple-400" />,
            color: 'from-purple-500/20 to-pink-500/20'
        },
        {
            id: 'futuristic',
            name: 'Neo Futuristic',
            description: 'Bold animations, glowing elements, and interactive background particles.',
            icon: <Rocket className="text-emerald-400" />,
            color: 'from-emerald-500/20 to-cyan-500/20'
        },
        {
            id: 'glass',
            name: 'Soft Glass',
            description: 'Beautiful glassmorphism effects with blurred cards and pastel gradients.',
            icon: <Sparkles className="text-pink-400" />,
            color: 'from-pink-500/20 to-rose-500/20'
        },
        {
            id: 'terminal',
            name: 'Hacker Terminal',
            description: 'Retro command-line interface with matrix effects and mono fonts.',
            icon: <Code className="text-green-400" />,
            color: 'from-green-500/20 to-emerald-500/20'
        },
        {
            id: 'industrial',
            name: 'Industrial Stark',
            description: 'High-contrast monochrome look with bold borders and raw aesthetic.',
            icon: <Check className="text-slate-400" />,
            color: 'from-slate-500/20 to-black/20'
        },
        {
            id: 'corporate',
            name: 'Enterprise Corporate',
            description: 'Refined professional design for architects and software consultants.',
            icon: <Briefcase className="text-blue-600" />,
            color: 'from-blue-600/10 to-blue-400/10'
        }
    ];

    return (
        <div className="space-y-8">
            <div className="space-y-2">
                <h2 className="text-3xl font-display font-bold">Pick your style</h2>
                <p className="text-slate-400">Choose a template that best reflects your personality and professional brand.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {templates.map((template) => {
                    const isSelected = portfolioData.template === template.id;

                    return (
                        <motion.div
                            key={template.id}
                            whileHover={{ y: -5 }}
                            onClick={() => setPortfolioData({ template: template.id })}
                            className={`relative overflow-hidden p-6 rounded-[2rem] border-2 cursor-pointer transition-all duration-300 group ${isSelected
                                ? 'bg-primary-500/10 border-primary-500 ring-4 ring-primary-500/10'
                                : 'bg-slate-900/40 border-slate-800 hover:border-slate-700'
                                }`}
                        >
                            <div className={`absolute inset-0 bg-gradient-to-br ${template.color} opacity-0 group-hover:opacity-100 transition-opacity`}></div>

                            <div className="relative z-10 space-y-4">
                                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center bg-slate-800 border border-white/5 transition-transform group-hover:scale-110 shadow-lg`}>
                                    {template.icon}
                                </div>

                                <div className="space-y-1">
                                    <h3 className="font-bold text-lg">{template.name}</h3>
                                    <p className="text-xs text-slate-400 leading-relaxed">
                                        {template.description}
                                    </p>
                                </div>

                                <div className={`p-1 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${isSelected ? 'bg-primary-500 border-primary-500 text-white' : 'border-slate-700'
                                    }`}>
                                    {isSelected && <Check size={14} />}
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            <div className="pt-8 flex justify-between items-center">
                <button onClick={onPrev} className="btn-secondary flex items-center gap-2 pl-4">
                    <ChevronLeft size={20} />
                    Back
                </button>
                <button
                    onClick={onFinish}
                    className="btn-primary flex items-center gap-2 pr-6 px-10"
                >
                    Generate Portfolio
                    <Rocket size={20} />
                </button>
            </div>
        </div>
    );
};

export default TemplateSelector;
