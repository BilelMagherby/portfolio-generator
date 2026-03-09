import React, { createContext, useContext, useState, useEffect } from 'react';

const PortfolioContext = createContext();

export const usePortfolio = () => {
    const context = useContext(PortfolioContext);
    if (!context) {
        throw new Error('usePortfolio must be used within a PortfolioProvider');
    }
    return context;
};

export const PortfolioProvider = ({ children }) => {
    const [portfolioData, setPortfolioData] = useState(() => {
        const saved = localStorage.getItem('portfolioData');
        return saved ? JSON.parse(saved) : {
            fullName: '',
            title: '',
            bio: '',
            github: '',
            email: '',
            skills: [],
            skillsByCategory: {
                Frontend: [],
                Backend: [],
                Database: [],
                Tools: []
            },
            projects: [],
            experience: [],
            education: [],
            resumeUrl: '',
            resumeName: '',
            resumeData: null,
            socials: {
                linkedin: '',
                twitter: '',
                github: '',
                instagram: '',
                dribbble: '',
                behance: ''
            },
            avatar: null,
            template: 'minimalist'
        };
    });

    useEffect(() => {
        localStorage.setItem('portfolioData', JSON.stringify(portfolioData));
    }, [portfolioData]);

    const updateData = (newData) => {
        setPortfolioData(prev => ({ ...prev, ...newData }));
    };

    return (
        <PortfolioContext.Provider value={{ portfolioData, setPortfolioData: updateData }}>
            {children}
        </PortfolioContext.Provider>
    );
};
