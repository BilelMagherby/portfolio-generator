import React, { useRef } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { useNavigate } from 'react-router-dom';
import TemplateOne from '../../templates/TemplateOne/TemplateOne';
import TemplateTwo from '../../templates/TemplateTwo/TemplateTwo';
import TemplateThree from '../../templates/TemplateThree/TemplateThree';
import TemplateGlass from '../../templates/TemplateGlass/TemplateGlass';
import TemplateTerminal from '../../templates/TemplateTerminal/TemplateTerminal';
import TemplateIndustrial from '../../templates/TemplateIndustrial/TemplateIndustrial';
import TemplateCorporate from '../../templates/TemplateCorporate/TemplateCorporate';
import { Download, ChevronLeft, Edit3, Share2, Image as ImageIcon, FileCode, Loader2 } from 'lucide-react';
import html2canvas from 'html2canvas';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';

const Preview = () => {
    const { portfolioData } = usePortfolio();
    const navigate = useNavigate();
    const portfolioRef = useRef(null);
    const [isDownloading, setIsDownloading] = React.useState(false);
    const [isExporting, setIsExporting] = React.useState(false);

    const downloadAsImage = async () => {
        if (!portfolioRef.current || isDownloading) return;

        setIsDownloading(true);
        try {
            // Wait a bit for any late-loading fonts or images
            await new Promise(resolve => setTimeout(resolve, 500));

            const element = portfolioRef.current;
            const canvas = await html2canvas(element, {
                scale: 1, // Reduced scale for faster processing and lower memory usage
                useCORS: true,
                allowTaint: true,
                logging: false,
                backgroundColor: null,
                windowWidth: 1200, // Fixed width for consistent capture
                onclone: (clonedDoc) => {
                    // Ensure the cloned content is visible and layouted correctly
                    const clonedElement = clonedDoc.querySelector('[ref]');
                    if (clonedElement) {
                        clonedElement.style.height = 'auto';
                        clonedElement.style.maxHeight = 'none';
                    }
                }
            });

            const image = canvas.toDataURL("image/png", 0.8);
            const link = document.createElement('a');
            link.download = `${portfolioData.fullName?.replace(/\s+/g, '_') || 'portfolio'}_devgen.png`;
            link.href = image;
            link.click();
        } catch (error) {
            console.error("Export failed:", error);
            alert("Sorry, we couldn't generate the image. The portfolio might be too large for your browser's memory.");
        } finally {
            setIsDownloading(false);
        }
    };

    const downloadAsZip = async () => {
        if (isExporting) return;
        setIsExporting(true);

        try {
            const zip = new JSZip();

            // Simple HTML Template wrapper
            const getHtmlContent = () => `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${portfolioData.fullName || 'Portfolio'} | DevGen</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Outfit:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
    <style>
        body { font-family: 'Inter', sans-serif; }
        .font-display { font-family: 'Outfit', sans-serif; }
        ::-webkit-scrollbar { width: 10px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #334155; border-radius: 5px; }
    </style>
</head>
<body>
    <div id="root">
        <!-- This is a simplified static export. For full interactivity, use the live link. -->
        ${portfolioRef.current.innerHTML}
    </div>
</body>
</html>`;

            zip.file("index.html", getHtmlContent());
            zip.file("README.md", `# ${portfolioData.fullName}'s Portfolio\nGenerated with DevGen.`);

            const content = await zip.generateAsync({ type: "blob" });
            saveAs(content, `${portfolioData.fullName?.replace(/\s+/g, '_') || 'portfolio'}_site.zip`);
            alert("Website ZIP generated successfully!");

        } catch (error) {
            console.error("ZIP Generation failed:", error);
            alert("Failed to create ZIP file.");
        } finally {
            setIsExporting(false);
        }
    };

    const sharePortfolio = () => {
        const url = window.location.href;
        navigator.clipboard.writeText(url);
        alert("Link copied to clipboard! You can now share this preview link.");
    };

    const renderTemplate = () => {
        switch (portfolioData.template) {
            case 'minimalist':
                return <TemplateOne data={portfolioData} />;
            case 'modern':
                return <TemplateTwo data={portfolioData} />;
            case 'futuristic':
                return <TemplateThree data={portfolioData} />;
            case 'glass':
                return <TemplateGlass data={portfolioData} />;
            case 'terminal':
                return <TemplateTerminal data={portfolioData} />;
            case 'industrial':
                return <TemplateIndustrial data={portfolioData} />;
            case 'corporate':
                return <TemplateCorporate data={portfolioData} />;
            default:
                return <TemplateOne data={portfolioData} />;
        }
    };

    return (
        <div className="min-h-screen bg-slate-950">
            {/* Control Bar */}
            <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-2 p-2 glass-dark rounded-2xl border border-white/10 shadow-2xl scale-90 md:scale-100">
                <button
                    onClick={() => navigate('/generator')}
                    className="p-3 hover:bg-white/10 rounded-xl text-slate-400 hover:text-white transition-all flex items-center gap-2"
                    title="Back to Generator"
                >
                    <Edit3 size={18} />
                    <span className="hidden md:inline font-semibold text-sm">Edit</span>
                </button>

                <div className="w-px h-6 bg-slate-800 mx-1"></div>

                <button
                    onClick={sharePortfolio}
                    className="p-3 hover:bg-white/10 rounded-xl text-slate-400 hover:text-white transition-all flex items-center gap-2"
                >
                    <Share2 size={18} />
                    <span className="hidden md:inline font-semibold text-sm">Share</span>
                </button>

                <div className="w-px h-6 bg-slate-800 mx-1"></div>

                <button
                    onClick={() => {
                        navigator.clipboard.writeText(JSON.stringify(portfolioData, null, 2));
                        alert("Portfolio configuration copied to clipboard!");
                    }}
                    className="p-3 hover:bg-white/10 rounded-xl text-slate-400 hover:text-white transition-all flex items-center gap-2"
                    title="Copy Configuration Code"
                >
                    <Share2 size={18} />
                    <span className="hidden md:inline font-semibold text-sm">Copy Code</span>
                </button>

                <button
                    onClick={downloadAsZip}
                    disabled={isExporting}
                    className="p-3 hover:bg-white/10 rounded-xl text-slate-400 hover:text-white transition-all flex items-center gap-2"
                    title="Export as Website ZIP"
                >
                    {isExporting ? <Loader2 className="animate-spin" size={18} /> : <FileCode size={18} />}
                    <span className="hidden md:inline font-semibold text-sm">ZIP</span>
                </button>

                <button
                    onClick={downloadAsImage}
                    disabled={isDownloading}
                    className="bg-primary-600 hover:bg-primary-500 text-white px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 transition-all shadow-lg shadow-primary-500/20 mx-2 disabled:opacity-50"
                >
                    {isDownloading ? (
                        <>
                            <Loader2 className="animate-spin" size={18} />
                            <span>Processing...</span>
                        </>
                    ) : (
                        <>
                            <Download size={18} />
                            <span>Download PNG</span>
                        </>
                    )}
                </button>
            </div>

            {/* Portfolio Render Area */}
            <div className="pt-0">
                <div ref={portfolioRef} className="w-full">
                    {renderTemplate()}
                </div>
            </div>
        </div>
    );
};

export default Preview;
