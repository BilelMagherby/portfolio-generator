import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { usePortfolio } from '../../context/PortfolioContext';
import BasicInfoForm from '../../components/PortfolioForm/BasicInfoForm';
import SkillsForm from '../../components/PortfolioForm/SkillsForm';
import GitHubForm from '../../components/PortfolioForm/GitHubForm';
import ProfessionalForm from '../../components/PortfolioForm/ProfessionalForm';
import SocialsForm from '../../components/PortfolioForm/SocialsForm';
import TemplateSelector from '../../components/TemplateSelector/TemplateSelector';
import { CheckCircle2, ChevronRight, ChevronLeft, Save } from 'lucide-react';
import confetti from 'canvas-confetti';

const Generator = () => {
    const [step, setStep] = useState(1);
    const { portfolioData, setPortfolioData } = usePortfolio();
    const navigate = useNavigate();

    const totalSteps = 6;

    const nextStep = () => {
        if (step < totalSteps) setStep(step + 1);
    };

    const prevStep = () => {
        if (step > 1) setStep(step - 1);
    };

    const handleFinish = () => {
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#8b5cf6', '#06b6d4', '#ffffff']
        });

        // Give it a moment for the confetti and then navigate
        setTimeout(() => {
            navigate('/preview');
        }, 1000);
    };

    const renderStep = () => {
        switch (step) {
            case 1:
                return <BasicInfoForm onNext={nextStep} />;
            case 2:
                return <SkillsForm onNext={nextStep} onPrev={prevStep} />;
            case 3:
                return <ProfessionalForm onNext={nextStep} onPrev={prevStep} />;
            case 4:
                return <GitHubForm onNext={nextStep} onPrev={prevStep} />;
            case 5:
                return <SocialsForm onNext={nextStep} onPrev={prevStep} />;
            case 6:
                return <TemplateSelector onFinish={handleFinish} onPrev={prevStep} />;
            default:
                return <BasicInfoForm onNext={nextStep} />;
        }
    };

    const stepLabels = ["Basic Info", "Skills", "Exp & Edu", "Projects", "Socials", "Template"];

    return (
        <div className="min-h-screen pt-32 pb-20 px-6">
            <div className="max-w-4xl mx-auto">
                {/* Progress Tracker */}
                <div className="mb-12">
                    <div className="flex items-center justify-between relative">
                        <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-800 -translate-y-1/2 z-0"></div>
                        <div
                            className="absolute top-1/2 left-0 h-0.5 bg-primary-500 -translate-y-1/2 z-0 transition-all duration-500"
                            style={{ width: `${((step - 1) / (totalSteps - 1)) * 100}%` }}
                        ></div>

                        {stepLabels.map((label, index) => {
                            const stepNum = index + 1;
                            const isActive = step >= stepNum;
                            const isCurrent = step === stepNum;

                            return (
                                <div key={index} className="relative z-10 flex flex-col items-center gap-2">
                                    <div
                                        className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${isActive
                                            ? 'bg-primary-600 text-white border-2 border-primary-400'
                                            : 'bg-slate-900 text-slate-500 border-2 border-slate-800'
                                            } ${isCurrent ? 'ring-4 ring-primary-500/20 scale-110' : ''}`}
                                    >
                                        {step > stepNum ? <CheckCircle2 size={20} /> : stepNum}
                                    </div>
                                    <span className={`text-xs font-semibold whitespace-nowrap ${isActive ? 'text-primary-300' : 'text-slate-500'}`}>
                                        {label}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Form Container */}
                <div className="glass-dark rounded-[2.5rem] border border-white/5 p-8 md:p-12 shadow-2xl relative overflow-hidden">
                    {/* Animated Background Decoration */}
                    <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-primary-600/10 rounded-full blur-3xl"></div>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={step}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                        >
                            {renderStep()}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default Generator;
