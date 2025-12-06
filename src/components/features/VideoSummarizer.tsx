import React, { useState, useEffect } from 'react';
import { useVideoStore } from '../../store/useVideoStore';
import { aiService } from '../../services/aiService';
import { GlowButton } from '../ui/GlowButton';
import { Copy, Download, Sparkles, Check } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { motion } from 'framer-motion';

export const VideoSummarizer: React.FC = () => {
    const { summary } = useVideoStore();
    const [localSummary, setLocalSummary] = useState(summary);
    const [isGenerating, setIsGenerating] = useState(false);
    const [copied, setCopied] = useState(false);

    const generateAI = async () => {
        setIsGenerating(true);
        try {
            const result = await aiService.generateSummary("dummy transcript text");
            setLocalSummary(result);
        } catch (e) {
            console.error(e);
        } finally {
            setIsGenerating(false);
        }
    };

    useEffect(() => {
        if (!localSummary && !isGenerating) {
            generateAI();
        }
    }, []);

    const handleCopy = () => {
        if (!localSummary) return;
        const text = `# ${localSummary.overview}\n\n## Key Points\n${localSummary.keyPoints.map(p => `- ${p}`).join('\n')}\n\n## Conclusion\n${localSummary.conclusion}`;
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    if (isGenerating) {
        return (
            <div className="text-center py-12 space-y-4">
                <Sparkles className="w-12 h-12 text-accent animate-pulse mx-auto" />
                <h3 className="text-xl font-bold text-white">Generating Intelligence...</h3>
                <p className="text-text-secondary">Analyzing transcript patterns and extracting key insights.</p>
                <div className="w-64 h-2 bg-surface/50 rounded-full mx-auto overflow-hidden">
                    <motion.div
                        className="h-full bg-gradient-to-r from-primary to-accent"
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 2.5, ease: "easeInOut" }}
                    />
                </div>
            </div>
        );
    }

    if (!localSummary) return <div>Failed to generate summary.</div>;

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-wrap gap-4 justify-end">
                <GlowButton size="sm" variant="secondary" onClick={handleCopy} leftIcon={copied ? <Check className="w-4 h-4 text-success" /> : <Copy className="w-4 h-4" />}>
                    {copied ? 'Copied' : 'Copy'}
                </GlowButton>
                <GlowButton size="sm" variant="secondary" leftIcon={<Download className="w-4 h-4" />}>
                    Export
                </GlowButton>
            </div>

            <section className="space-y-4">
                <h3 className="text-lg font-bold text-accent uppercase tracking-wider">Overview</h3>
                <div className="text-lg text-text-primary leading-relaxed prose prose-invert">
                    <ReactMarkdown>{localSummary.overview}</ReactMarkdown>
                </div>
            </section>

            <section className="space-y-4">
                <h3 className="text-lg font-bold text-accent uppercase tracking-wider">Key Takeaways</h3>
                <ul className="grid gap-3">
                    {localSummary.keyPoints.map((point, i) => (
                        <motion.li
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="flex gap-3 items-start bg-surface/30 p-4 rounded-xl border border-white/5 hover:border-accent/30 transition-colors"
                        >
                            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-accent/20 text-accent flex items-center justify-center font-bold text-sm">
                                {i + 1}
                            </span>
                            <span className="text-text-primary/90">{point}</span>
                        </motion.li>
                    ))}
                </ul>
            </section>

            <section className="space-y-4">
                <h3 className="text-lg font-bold text-accent uppercase tracking-wider">Conclusion</h3>
                <div className="bg-gradient-to-br from-primary/10 to-accent/10 p-6 rounded-2xl border border-primary/20">
                    <p className="text-text-primary italic">{localSummary.conclusion}</p>
                </div>
            </section>
        </div>
    );
};
