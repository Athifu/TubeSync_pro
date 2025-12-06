import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useVideoStore } from '../store/useVideoStore';
import { Header } from '../components/layout/Header';
import { GlassCard } from '../components/ui/GlassCard';
import { GlowButton } from '../components/ui/GlowButton';
import { Link, Play, FileText, Download, Sparkles } from 'lucide-react';

export const Dashboard: React.FC = () => {
    const navigate = useNavigate();
    const { fetchVideo, isLoading } = useVideoStore();
    const [url, setUrl] = useState('');

    const handleProcess = async () => {
        if (!url) return;

        const videoId = await fetchVideo(url);
        if (videoId) {
            navigate(`/video/${videoId}`);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') handleProcess();
    };

    return (
        <>
            <Header />

            <div className="max-w-4xl mx-auto space-y-12">
                <div className="text-center space-y-4">
                    <h1 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-primary to-accent drop-shadow-[0_0_15px_rgba(139,95,191,0.5)]">
                        From Video to Value<br />in Seconds
                    </h1>
                    <p className="text-lg text-text-secondary max-w-2xl mx-auto">
                        Paste any YouTube URL to extract intelligent summaries, accurate transcripts, and actionable insights instantly.
                    </p>
                </div>

                <GlassCard className="p-2 !rounded-2xl flex flex-col md:flex-row gap-2 items-center bg-surface/40 backdrop-blur-2xl border-primary/30 shadow-[0_0_50px_rgba(139,95,191,0.15)]">
                    <div className="w-full relative">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-text-secondary">
                            <Link className="w-5 h-5 text-accent" />
                        </div>
                        <input
                            type="text"
                            value={url}
                            onChange={(e) => setUrl(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="Paste YouTube URL here..."
                            className="w-full bg-transparent border-none text-lg py-4 pl-12 pr-4 text-white focus:outline-none placeholder:text-text-secondary/50"
                        />
                    </div>
                    <GlowButton
                        size="lg"
                        className="w-full md:w-auto shrink-0"
                        rightIcon={<Sparkles className="w-5 h-5 fill-current" />}
                        onClick={handleProcess}
                        isLoading={isLoading}
                    >
                        Process Video
                    </GlowButton>
                </GlassCard>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        { icon: FileText, title: "Summarize", desc: "Get key takeaways and 3-paragraph summaries instantly." },
                        { icon: Play, title: "Transcript", desc: "Full timestamped transcripts with search functionality." },
                        { icon: Download, title: "Download", desc: "Export as PDF, TXT, SRT, or JSON in one click." }
                    ].map((feature, idx) => (
                        <GlassCard key={idx} hoverEffect className="text-center group border-white/5 bg-white/5">
                            <div className="w-12 h-12 mx-auto mb-4 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                <feature.icon className="w-6 h-6 text-accent" />
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                            <p className="text-sm text-text-secondary">{feature.desc}</p>
                        </GlassCard>
                    ))}
                </div>
            </div>
        </>
    );
};
