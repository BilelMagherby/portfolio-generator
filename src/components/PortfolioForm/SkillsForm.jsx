import React, { useState } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { ChevronRight, ChevronLeft, Plus, X, Cpu } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const SkillsForm = ({ onNext, onPrev }) => {
    const { portfolioData, setPortfolioData } = usePortfolio();
    const [skillInput, setSkillInput] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('Frontend');
    const [skillsByCategory, setSkillsByCategory] = useState(
        portfolioData.skillsByCategory || {
            Frontend: [],
            Backend: [],
            Database: [],
            Tools: []
        }
    );

    const categories = ['Frontend', 'Backend', 'Database', 'Tools'];

    const addSkill = () => {
        if (skillInput.trim() && !skillsByCategory[selectedCategory].includes(skillInput.trim())) {
            const updated = {
                ...skillsByCategory,
                [selectedCategory]: [...skillsByCategory[selectedCategory], skillInput.trim()]
            };
            setSkillsByCategory(updated);
            setSkillInput('');
        }
    };

    const removeSkill = (category, skillToRemove) => {
        const updated = {
            ...skillsByCategory,
            [category]: skillsByCategory[category].filter(skill => skill !== skillToRemove)
        };
        setSkillsByCategory(updated);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            addSkill();
        }
    };

    const handleContinue = () => {
        // Flatten for backward compatibility if needed
        const flatSkills = Object.values(skillsByCategory).flat();
        setPortfolioData({
            skillsByCategory,
            skills: flatSkills
        });
        onNext();
    };

    const suggestions = {
        Frontend: ['React', 'Next.js', 'Tailwind', 'TypeScript', 'Framer Motion'],
        Backend: ['Node.js', 'Express', 'Python', 'Go', 'PHP'],
        Database: ['MongoDB', 'PostgreSQL', 'Firebase', 'MySQL', 'Redis'],
        Tools: ['Git', 'Docker', 'Figma', 'AWS', 'Vercel']
    };

    return (
        <div className="space-y-8">
            <div className="space-y-2">
                <h2 className="text-3xl font-display font-bold">Showcase your specialized skills</h2>
                <p className="text-slate-400">Organize your tech stack into categories to show your versatility.</p>
            </div>

            <div className="space-y-8">
                {/* Category Selection */}
                <div className="flex flex-wrap gap-2">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-4 py-2 rounded-xl font-bold text-xs transition-all border-2 ${selectedCategory === cat
                                    ? 'bg-primary-500 border-primary-400 text-white shadow-lg shadow-primary-500/20'
                                    : 'bg-slate-900 border-slate-800 text-slate-500 hover:border-slate-700'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                <div className="space-y-4">
                    <div className="flex gap-2">
                        <div className="relative flex-1">
                            <Cpu className="absolute left-4 top-3.5 text-slate-500" size={18} />
                            <input
                                value={skillInput}
                                onChange={(e) => setSkillInput(e.target.value)}
                                onKeyDown={handleKeyDown}
                                placeholder={`Add a ${selectedCategory} skill...`}
                                className="input-field pl-12"
                            />
                        </div>
                        <button
                            onClick={addSkill}
                            className="bg-primary-600 hover:bg-primary-500 p-3.5 rounded-xl transition-colors shadow-lg"
                        >
                            <Plus size={20} />
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {categories.map(cat => (
                            <div key={cat} className={`p-5 rounded-2xl border-2 transition-all ${selectedCategory === cat ? 'bg-slate-900/50 border-primary-500/30' : 'bg-slate-950/40 border-slate-900'}`}>
                                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-4 text-slate-500">{cat}</h4>
                                <div className="flex flex-wrap gap-2">
                                    {skillsByCategory[cat].length === 0 && <span className="text-[10px] text-slate-700 italic">No skills added</span>}
                                    {skillsByCategory[cat].map(skill => (
                                        <span key={skill} className="flex items-center gap-1.5 bg-slate-800 text-slate-300 px-3 py-1 rounded-lg text-xs font-semibold border border-white/5 group">
                                            {skill}
                                            <button onClick={() => removeSkill(cat, skill)} className="text-slate-600 hover:text-red-400 transition-colors">
                                                <X size={10} />
                                            </button>
                                        </span>
                                    ))}
                                </div>
                                {selectedCategory === cat && (
                                    <div className="mt-4 pt-4 border-t border-slate-800 space-y-2">
                                        <p className="text-[10px] font-bold text-slate-600 uppercase">Suggested</p>
                                        <div className="flex flex-wrap gap-1.5">
                                            {suggestions[cat].filter(s => !skillsByCategory[cat].includes(s)).map(s => (
                                                <button
                                                    key={s}
                                                    onClick={() => setSkillsByCategory({ ...skillsByCategory, [cat]: [...skillsByCategory[cat], s] })}
                                                    className="text-[9px] font-black bg-slate-900 hover:bg-primary-500 text-slate-500 hover:text-white px-2 py-1 rounded border border-white/5 transition-colors"
                                                >
                                                    + {s}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="pt-8 flex justify-between items-center">
                <button onClick={onPrev} className="btn-secondary flex items-center gap-2 pl-4">
                    <ChevronLeft size={20} />
                    Back
                </button>
                <button
                    onClick={handleContinue}
                    className="btn-primary flex items-center gap-2 pr-4"
                >
                    Final Step
                    <ChevronRight size={20} />
                </button>
            </div>
        </div>
    );
};

export default SkillsForm;
