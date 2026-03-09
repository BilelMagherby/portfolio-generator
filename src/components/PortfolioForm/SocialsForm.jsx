import React, { useState } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { ChevronRight, ChevronLeft, Linkedin, Twitter, Github, Instagram, Dribbble, Globe, Share2 } from 'lucide-react';

const SocialsForm = ({ onNext, onPrev }) => {
    const { portfolioData, setPortfolioData } = usePortfolio();
    const [socials, setSocials] = useState(portfolioData.socials || {});

    const updateSocial = (platform, value) => {
        setSocials(prev => ({ ...prev, [platform]: value }));
    };

    const handleContinue = () => {
        setPortfolioData({ socials });
        onNext();
    };

    const socialPlatforms = [
        { id: 'linkedin', label: 'LinkedIn', icon: <Linkedin size={18} />, placeholder: 'linkedin.com/in/username' },
        { id: 'twitter', label: 'Twitter / X', icon: <Twitter size={18} />, placeholder: 'twitter.com/username' },
        { id: 'instagram', label: 'Instagram', icon: <Instagram size={18} />, placeholder: 'instagram.com/username' },
        { id: 'dribbble', label: 'Dribbble', icon: <Dribbble size={18} />, placeholder: 'dribbble.com/username' },
        { id: 'behance', label: 'Behance', icon: <Globe size={18} />, placeholder: 'behance.net/username' },
    ];

    return (
        <div className="space-y-8">
            <div className="space-y-2">
                <h2 className="text-3xl font-display font-bold">Connect your socials</h2>
                <p className="text-slate-400">Where can people find you? Add your profiles to increase your reach.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {socialPlatforms.map((platform) => (
                    <div key={platform.id} className="space-y-2">
                        <label className="label">{platform.label}</label>
                        <div className="relative group">
                            <div className="absolute left-4 top-3.5 text-slate-500 group-focus-within:text-primary-400 transition-colors">
                                {platform.icon}
                            </div>
                            <input
                                value={socials[platform.id] || ''}
                                onChange={(e) => updateSocial(platform.id, e.target.value)}
                                placeholder={platform.placeholder}
                                className="input-field pl-12 bg-slate-900/40"
                            />
                        </div>
                    </div>
                ))}
            </div>

            <div className="p-6 bg-primary-950/20 border border-primary-500/20 rounded-2xl flex items-start gap-4">
                <div className="p-2 bg-primary-500/20 rounded-lg">
                    <Share2 className="text-primary-400" size={20} />
                </div>
                <div className="space-y-1">
                    <p className="text-sm font-semibold text-primary-200">Pro Tip</p>
                    <p className="text-xs text-slate-400 leading-relaxed">
                        Adding several professional profiles (LinkedIn, Behance) makes your portfolio look more established and easier for recruiters to find.
                    </p>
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

export default SocialsForm;
