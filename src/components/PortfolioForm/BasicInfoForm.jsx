import React, { useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { usePortfolio } from '../../context/PortfolioContext';
import { ChevronRight, User, Briefcase, FileText, Mail, Globe, Image as ImageIcon, Camera, X, Sparkles } from 'lucide-react';

const BasicInfoForm = ({ onNext }) => {
    const { portfolioData, setPortfolioData } = usePortfolio();
    const [preview, setPreview] = useState(portfolioData.avatar);
    const fileInputRef = useRef(null);

    const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm({
        defaultValues: portfolioData
    });

    const resumeInputRef = useRef(null);
    const [resumeName, setResumeName] = useState(portfolioData.resumeName || '');

    const fullName = watch("fullName");
    const title = watch("title");

    const generateAIBio = () => {
        if (!fullName || !title) {
            alert("Please enter your Name and Title first to generate a bio.");
            return;
        }

        const templates = [
            `Passionate ${title} with a focus on building high-quality, scalable digital solutions. With expertise in modern web technologies, I strive to create seamless user experiences that solve real-world problems.`,
            `I am ${fullName}, a dedicated ${title} committed to clean code and innovative design. I love turning complex problems into simple, beautiful, and intuitive interfaces.`,
            `Experienced ${title} specialized in crafting robust applications. I'm driven by curiosity and a desire to merge technical excellence with creative storytelling.`,
            `${title} based in the digital world. I help brands and businesses stand out through strategic development and pixel-perfect implementation.`
        ];

        const randomTemplate = templates[Math.floor(Math.random() * templates.length)];
        setValue("bio", randomTemplate);
    };

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 2 * 1024 * 1024) {
                alert("Image must be smaller than 2MB");
                return;
            }
            const reader = new FileReader();
            reader.onloadend = () => {
                const base64String = reader.result;
                setPreview(base64String);
                setValue('avatar', base64String);
            };
            reader.readAsDataURL(file);
        }
    };

    const clearImage = () => {
        setPreview(null);
        setValue('avatar', null);
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const handleResumeUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.type !== 'application/pdf') {
                alert("Please upload a PDF file for your resume.");
                return;
            }
            setResumeName(file.name);
            setValue('resumeName', file.name);
            // In a real app we'd upload this. For now we'll simulate with a blob/dataURL or just the name if external link is used.
            const reader = new FileReader();
            reader.onloadend = () => {
                setValue('resumeData', reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const onSubmit = (data) => {
        setPortfolioData(data);
        onNext();
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            <div className="space-y-2">
                <h2 className="text-3xl font-display font-bold">Tell us about yourself</h2>
                <p className="text-slate-400">This information will be featured in the hero section of your portfolio.</p>
            </div>

            {/* Profile Picture Upload */}
            <div className="flex flex-col md:flex-row items-center gap-8 p-6 bg-slate-900/40 rounded-3xl border border-white/5">
                <div className="relative group">
                    <div className={`w-36 h-36 rounded-full overflow-hidden border-4 border-slate-800 bg-slate-950 flex items-center justify-center transition-all group-hover:border-primary-500/50 ${preview ? '' : 'border-dashed'}`}>
                        {preview ? (
                            <img src={preview} alt="Profile Preview" className="w-full h-full object-cover" />
                        ) : (
                            <div className="text-slate-700 flex flex-col items-center gap-2">
                                <Camera size={40} />
                                <span className="text-[10px] uppercase font-bold tracking-widest">No Image</span>
                            </div>
                        )}
                    </div>
                    {preview && (
                        <button
                            type="button"
                            onClick={clearImage}
                            className="absolute -top-1 -right-1 bg-red-500 text-white p-1 rounded-full shadow-lg hover:bg-red-600 transition-colors border-2 border-slate-900"
                        >
                            <X size={16} />
                        </button>
                    )}
                </div>

                <div className="flex-1 text-center md:text-left space-y-4">
                    <div className="space-y-1">
                        <h4 className="font-bold text-slate-200">Profile Image</h4>
                        <p className="text-xs text-slate-500">Upload a professional headshot. Max 2MB (JPG, PNG).</p>
                    </div>

                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleImageUpload}
                        accept="image/*"
                        className="hidden"
                    />

                    <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="btn-secondary py-2 px-6 text-sm flex items-center gap-2"
                    >
                        <ImageIcon size={18} />
                        {preview ? 'Change Image' : 'Select Image'}
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="label">Full Name</label>
                    <div className="relative">
                        <User className="absolute left-4 top-3.5 text-slate-500" size={18} />
                        <input
                            {...register("fullName", { required: "Name is required" })}
                            placeholder="e.g. John Doe"
                            className={`input-field pl-12 ${errors.fullName ? 'border-red-500/50' : ''}`}
                        />
                    </div>
                    {errors.fullName && <p className="text-xs text-red-400 mt-1">{errors.fullName.message}</p>}
                </div>

                <div className="space-y-2">
                    <label className="label">Professional Title</label>
                    <div className="relative">
                        <Briefcase className="absolute left-4 top-3.5 text-slate-500" size={18} />
                        <input
                            {...register("title", { required: "Title is required" })}
                            placeholder="e.g. Fullstack Developer"
                            className={`input-field pl-12 ${errors.title ? 'border-red-500/50' : ''}`}
                        />
                    </div>
                    {errors.title && <p className="text-xs text-red-400 mt-1">{errors.title.message}</p>}
                </div>
            </div>

            <div className="space-y-4">
                <div className="flex justify-between items-end">
                    <label className="label">Bio / Description</label>
                    <button
                        type="button"
                        onClick={generateAIBio}
                        className="text-xs font-bold text-primary-400 hover:text-primary-300 flex items-center gap-1.5 px-3 py-1.5 bg-primary-500/10 border border-primary-500/20 rounded-lg transition-all"
                    >
                        <Sparkles size={14} />
                        AI Generate
                    </button>
                </div>
                <div className="relative">
                    <FileText className="absolute left-4 top-4 text-slate-500" size={18} />
                    <textarea
                        {...register("bio", { required: "Bio is required" })}
                        placeholder="Write a brief intro about yourself and what you do..."
                        rows={4}
                        className={`input-field pl-12 pt-3 ${errors.bio ? 'border-red-500/50' : ''}`}
                    />
                </div>
                {errors.bio && <p className="text-xs text-red-400 mt-1">{errors.bio.message}</p>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="label">Email Address</label>
                    <div className="relative">
                        <Mail className="absolute left-4 top-3.5 text-slate-500" size={18} />
                        <input
                            {...register("email", { required: "Email is required" })}
                            type="email"
                            placeholder="hello@example.com"
                            className={`input-field pl-12 ${errors.email ? 'border-red-500/50' : ''}`}
                        />
                    </div>
                    {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email.message}</p>}
                </div>

                <div className="space-y-2">
                    <label className="label">Resume / CV (PDF or Link)</label>
                    <div className="flex gap-2">
                        <div className="relative flex-1">
                            <FileText className="absolute left-4 top-3.5 text-slate-500" size={18} />
                            <input
                                {...register("resumeUrl")}
                                placeholder="Link to Google Drive / Dropbox"
                                className="input-field pl-12 text-sm"
                            />
                        </div>
                        <input
                            type="file"
                            ref={resumeInputRef}
                            onChange={handleResumeUpload}
                            accept=".pdf"
                            className="hidden"
                        />
                        <button
                            type="button"
                            onClick={() => resumeInputRef.current?.click()}
                            className="bg-slate-800 hover:bg-slate-700 text-white px-4 rounded-xl text-xs font-bold transition-all border border-white/5 whitespace-nowrap"
                        >
                            {resumeName ? 'File Added' : 'Upload PDF'}
                        </button>
                    </div>
                    {resumeName && <p className="text-[10px] text-primary-400 px-2 italic">Attached: {resumeName}</p>}
                </div>
            </div>

            <div className="pt-4 flex justify-end">
                <button type="submit" className="btn-primary flex items-center gap-2 pr-4">
                    Next Step
                    <ChevronRight size={20} />
                </button>
            </div>
        </form>
    );
};

export default BasicInfoForm;
