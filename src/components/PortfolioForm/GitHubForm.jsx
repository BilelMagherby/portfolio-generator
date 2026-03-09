import React, { useState, useEffect } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { ChevronRight, ChevronLeft, Github, Search, RefreshCw, ExternalLink, Star } from 'lucide-react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';

const GitHubForm = ({ onNext, onPrev }) => {
    const { portfolioData, setPortfolioData } = usePortfolio();
    const [username, setUsername] = useState(portfolioData.github || '');
    const [repos, setRepos] = useState(portfolioData.projects || []);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchRepos = async () => {
        let cleanUsername = username.trim();
        // If user pasted a full GitHub URL, extract the username
        if (cleanUsername.includes('github.com/')) {
            cleanUsername = cleanUsername.split('github.com/')[1].split('/')[0];
        }

        if (!cleanUsername) return;

        setLoading(true);
        setError(null);
        try {
            const response = await axios.get(`https://api.github.com/users/${cleanUsername}/repos?sort=updated&per_page=6`);
            const filteredRepos = response.data.map(repo => {
                // Use GitHub's social preview image (OpenGraph)
                const imageUrl = `https://opengraph.githubassets.com/1/${username}/${repo.name}`;

                return {
                    id: repo.id,
                    name: repo.name,
                    description: repo.description,
                    url: repo.html_url,
                    language: repo.language,
                    stars: repo.stargazers_count,
                    image: imageUrl,
                    selected: true
                };
            });
            setRepos(filteredRepos);
            // Sync clean username back to state to avoid confusion
            setUsername(cleanUsername);
        } catch (err) {
            if (err.response?.status === 403) {
                setError("GitHub API limit exceeded. Please try again later or use individual project names.");
            } else if (err.response?.status === 404) {
                setError("GitHub user not found. Please check the username/URL.");
            } else {
                setError("Failed to fetch repositories. Please try again.");
            }
        } finally {
            setLoading(false);
        }
    };

    const toggleRepo = (id) => {
        setRepos(repos.map(repo =>
            repo.id === id ? { ...repo, selected: !repo.selected } : repo
        ));
    };

    const handleContinue = () => {
        setPortfolioData({
            github: username,
            projects: repos.filter(r => r.selected)
        });
        onNext();
    };

    return (
        <div className="space-y-8">
            <div className="space-y-2">
                <h2 className="text-3xl font-display font-bold">Import your work</h2>
                <p className="text-slate-400">Connect your GitHub to automatically feature your top repositories.</p>
            </div>

            <div className="space-y-6">
                <div className="space-y-2">
                    <label className="label">GitHub Username</label>
                    <div className="flex gap-2">
                        <div className="relative flex-1">
                            <Github className="absolute left-4 top-3.5 text-slate-500" size={18} />
                            <input
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="e.g. gaurav-singh"
                                className="input-field pl-12"
                            />
                        </div>
                        <button
                            onClick={fetchRepos}
                            disabled={loading}
                            className="bg-primary-600 hover:bg-primary-500 disabled:opacity-50 text-white px-6 py-3 rounded-xl font-semibold transition-all shadow-lg flex items-center gap-2"
                        >
                            {loading ? <RefreshCw className="animate-spin" size={18} /> : <Search size={18} />}
                            Fetch
                        </button>
                    </div>
                    {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <AnimatePresence>
                        {repos.map((repo, index) => (
                            <motion.div
                                key={repo.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                                onClick={() => toggleRepo(repo.id)}
                                className={`p-5 rounded-2xl border-2 cursor-pointer transition-all duration-300 ${repo.selected
                                    ? 'bg-primary-500/10 border-primary-500 ring-2 ring-primary-500/20'
                                    : 'bg-slate-900/40 border-slate-800 hover:border-slate-700'
                                    }`}
                            >
                                <div className="flex justify-between items-start mb-2">
                                    <h4 className="font-bold text-slate-100 truncate pr-4">{repo.name}</h4>
                                    <div className="flex items-center gap-1 text-xs text-amber-400">
                                        <Star size={12} fill="currentColor" />
                                        {repo.stars}
                                    </div>
                                </div>
                                <p className="text-xs text-slate-400 line-clamp-2 mb-4 h-8">
                                    {repo.description || "No description available."}
                                </p>
                                <div className="flex justify-between items-center">
                                    <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-800 text-slate-400 px-2 py-1 rounded">
                                        {repo.language || "Code"}
                                    </span>
                                    <ExternalLink size={14} className="text-slate-500" />
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {!loading && repos.length === 0 && (
                    <div className="text-center py-12 glass-dark rounded-3xl border border-dashed border-slate-800">
                        <Github className="mx-auto text-slate-700 mb-4" size={48} />
                        <p className="text-slate-500">Enter your username to see your projects.</p>
                    </div>
                )}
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

export default GitHubForm;
