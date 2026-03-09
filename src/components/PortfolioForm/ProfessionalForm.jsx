import React, { useState } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { ChevronRight, ChevronLeft, Plus, Trash2, Briefcase, GraduationCap, Calendar, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ProfessionalForm = ({ onNext, onPrev }) => {
    const { portfolioData, setPortfolioData } = usePortfolio();
    const [experience, setExperience] = useState(portfolioData.experience || []);
    const [education, setEducation] = useState(portfolioData.education || []);

    const addExperience = () => {
        setExperience([...experience, { id: Date.now(), role: '', company: '', period: '', description: '', location: '' }]);
    };

    const removeExperience = (id) => {
        setExperience(experience.filter(exp => exp.id !== id));
    };

    const updateExperience = (id, field, value) => {
        setExperience(experience.map(exp => exp.id === id ? { ...exp, [field]: value } : exp));
    };

    const addEducation = () => {
        setEducation([...education, { id: Date.now(), degree: '', school: '', period: '', description: '' }]);
    };

    const removeEducation = (id) => {
        setEducation(education.filter(edu => edu.id !== id));
    };

    const updateEducation = (id, field, value) => {
        setEducation(education.map(edu => edu.id === id ? { ...edu, [field]: value } : edu));
    };

    const handleContinue = () => {
        setPortfolioData({ experience, education });
        onNext();
    };

    return (
        <div className="space-y-12">
            <div className="space-y-2">
                <h2 className="text-3xl font-display font-bold">Experience & Education</h2>
                <p className="text-slate-400">Share your professional journey and academic background.</p>
            </div>

            {/* Work Experience */}
            <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-white/5 pb-4">
                    <h3 className="text-xl font-bold flex items-center gap-2">
                        <Briefcase size={20} className="text-primary-400" />
                        Work Experience
                    </h3>
                    <button onClick={addExperience} className="btn-secondary py-1.5 px-3 text-xs flex items-center gap-1 group">
                        <Plus size={14} className="group-hover:rotate-90 transition-transform" />
                        Add Role
                    </button>
                </div>

                <div className="space-y-6">
                    <AnimatePresence>
                        {experience.length === 0 && (
                            <p className="text-slate-500 italic text-sm text-center py-4 bg-slate-900/20 rounded-xl border border-dashed border-slate-800">
                                No experience added. Click 'Add Role' to share your work history.
                            </p>
                        )}
                        {experience.map((exp, index) => (
                            <motion.div
                                key={exp.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="p-6 bg-slate-900/40 rounded-2xl border border-white/5 space-y-4 relative group"
                            >
                                <button
                                    onClick={() => removeExperience(exp.id)}
                                    className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-red-500/10 text-red-500 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500 hover:text-white border border-red-500/20"
                                >
                                    <Trash2 size={14} />
                                </button>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Role Title</label>
                                        <input
                                            value={exp.role}
                                            onChange={(e) => updateExperience(exp.id, 'role', e.target.value)}
                                            placeholder="e.g. Senior Frontend Developer"
                                            className="input-field bg-slate-950/50"
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Company Name</label>
                                        <input
                                            value={exp.company}
                                            onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                                            placeholder="e.g. Google, Remote"
                                            className="input-field bg-slate-950/50"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Duration</label>
                                        <div className="relative">
                                            <Calendar className="absolute left-3 top-3.5 text-slate-600" size={14} />
                                            <input
                                                value={exp.period}
                                                onChange={(e) => updateExperience(exp.id, 'period', e.target.value)}
                                                placeholder="e.g. 2022 - Present"
                                                className="input-field bg-slate-950/50 pl-10"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Location</label>
                                        <div className="relative">
                                            <MapPin className="absolute left-3 top-3.5 text-slate-600" size={14} />
                                            <input
                                                value={exp.location}
                                                onChange={(e) => updateExperience(exp.id, 'location', e.target.value)}
                                                placeholder="e.g. London, UK"
                                                className="input-field bg-slate-950/50 pl-10"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Responsibilities / Description</label>
                                    <textarea
                                        value={exp.description}
                                        onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
                                        placeholder="Briefly describe what you did..."
                                        rows={2}
                                        className="input-field bg-slate-950/50"
                                    />
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>

            {/* Education */}
            <div className="space-y-6 pt-6">
                <div className="flex items-center justify-between border-b border-white/5 pb-4">
                    <h3 className="text-xl font-bold flex items-center gap-2">
                        <GraduationCap size={20} className="text-accent-400" />
                        Education
                    </h3>
                    <button onClick={addEducation} className="btn-secondary py-1.5 px-3 text-xs flex items-center gap-1 group">
                        <Plus size={14} className="group-hover:rotate-90 transition-transform" />
                        Add Education
                    </button>
                </div>

                <div className="space-y-6">
                    <AnimatePresence>
                        {education.length === 0 && (
                            <p className="text-slate-500 italic text-sm text-center py-4 bg-slate-900/20 rounded-xl border border-dashed border-slate-800">
                                No education history added.
                            </p>
                        )}
                        {education.map((edu, index) => (
                            <motion.div
                                key={edu.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="p-6 bg-slate-900/40 rounded-2xl border border-white/5 space-y-4 relative group"
                            >
                                <button
                                    onClick={() => removeEducation(edu.id)}
                                    className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-red-500/10 text-red-500 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500 hover:text-white border border-red-500/20"
                                >
                                    <Trash2 size={14} />
                                </button>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Degree / Certificate</label>
                                        <input
                                            value={edu.degree}
                                            onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                                            placeholder="e.g. B.Sc. in Computer Science"
                                            className="input-field bg-slate-950/50"
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">School / University</label>
                                        <input
                                            value={edu.school}
                                            onChange={(e) => updateEducation(edu.id, 'school', e.target.value)}
                                            placeholder="e.g. Stanford University"
                                            className="input-field bg-slate-950/50"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Duration</label>
                                    <div className="relative max-w-xs">
                                        <Calendar className="absolute left-3 top-3.5 text-slate-600" size={14} />
                                        <input
                                            value={edu.period}
                                            onChange={(e) => updateEducation(edu.id, 'period', e.target.value)}
                                            placeholder="e.g. 2018 - 2022"
                                            className="input-field bg-slate-950/50 pl-10"
                                        />
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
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
                    Next Step
                    <ChevronRight size={20} />
                </button>
            </div>
        </div>
    );
};

export default ProfessionalForm;
