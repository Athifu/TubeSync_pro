import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useVideoStore } from '../store/useVideoStore';
import { GlassCard } from '../components/ui/GlassCard';
import { GlowButton } from '../components/ui/GlowButton';
import { FileText, AlignLeft, Bot, ArrowLeft } from 'lucide-react';
import clsx from 'clsx';
import { motion, AnimatePresence } from 'framer-motion';
import { TranscriptViewer } from '../components/features/TranscriptViewer';
import { VideoSummarizer } from '../components/features/VideoSummarizer';
import { ChatInterface } from '../components/features/ChatInterface';

const TABS = [
    { id: 'summary', label: 'Summary', icon: FileText },
    { id: 'transcript', label: 'Transcript', icon: AlignLeft },
    { id: 'ai', label: 'AI Chat', icon: Bot },
];

export const VideoDetails: React.FC = () => {
    const { videoId } = useParams();
    const navigate = useNavigate();
    const { currentVideo, transcript, isLoading, error, fetchVideo, fetchTranscript } = useVideoStore();
    const [activeTab, setActiveTab] = useState('summary');

    useEffect(() => {
        if (videoId) {
            if (!currentVideo || currentVideo.id !== videoId) {
                fetchVideo(`https://youtube.com/watch?v=${videoId}`);
            }
            if (!transcript || transcript.id !== videoId) {
                fetchTranscript(videoId);
            }
        }
    }, [videoId, currentVideo, transcript, fetchVideo, fetchTranscript]);

    if (isLoading && !currentVideo) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh]">
                <div className="w-16 h-16 border-4 border-primary border-t-accent rounded-full animate-spin mb-4"></div>
                <p className="text-text-secondary animate-pulse">Processing video intelligence...</p>
            </div>
        );
    }

    if (error || (!isLoading && !currentVideo)) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-bold text-red-500 mb-4">Error Loading Video</h2>
                <p className="text-text-secondary mb-8">{error || 'Video not found'}</p>
                <GlowButton onClick={() => navigate('/')} leftIcon={<ArrowLeft className="w-4 h-4" />}>
                    Back to Dashboard
                </GlowButton>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            {/* Header / Back */}
            <button
                onClick={() => navigate('/')}
                className="flex items-center text-text-secondary hover:text-white transition-colors gap-2 text-sm font-medium"
            >
                <ArrowLeft className="w-4 h-4" /> Back to Dashboard
            </button>

            {/* Video Info Card */}
            {currentVideo && (
                <GlassCard className="flex flex-col md:flex-row gap-6 p-6">
                    <div className="w-full md:w-64 shrink-0 rounded-xl overflow-hidden shadow-lg aspect-video relative group">
                        <img
                            src={currentVideo.thumbnailUrl}
                            alt={currentVideo.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <a
                                href={`https://youtube.com/watch?v=${currentVideo.id}`}
                                target="_blank"
                                rel="noreferrer"
                                className="bg-white/20 backdrop-blur-md p-3 rounded-full hover:bg-white/30 transition-colors"
                            >
                                <ArrowLeft className="w-6 h-6 rotate-180" />
                            </a>
                        </div>
                        <div className="absolute bottom-2 right-2 bg-black/80 text-xs px-2 py-1 rounded">
                            {currentVideo.duration}
                        </div>
                    </div>

                    <div className="flex-1 space-y-4">
                        <h1 className="text-2xl font-bold text-white line-clamp-2">{currentVideo.title}</h1>
                        <div className="flex items-center gap-4 text-sm text-text-secondary">
                            <span className="flex items-center gap-1">
                                <span className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center font-bold text-xs text-primary">
                                    {currentVideo.channelTitle.charAt(0)}
                                </span>
                                {currentVideo.channelTitle}
                            </span>
                            <span>•</span>
                            <span>{currentVideo.viewCount} views</span>
                            <span>•</span>
                            <span>{new Date(currentVideo.publishedAt).toLocaleDateString()}</span>
                        </div>
                    </div>
                </GlassCard>
            )}

            {/* Tabs */}
            <div className="space-y-6">
                <div className="flex items-center gap-2 p-1 bg-surface/30 backdrop-blur-sm rounded-xl w-fit border border-primary/10">
                    {TABS.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={clsx(
                                "flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-bold transition-all duration-300 relative",
                                activeTab === tab.id ? "text-white" : "text-text-secondary hover:text-white"
                            )}
                        >
                            {activeTab === tab.id && (
                                <motion.div
                                    layoutId="activeTab"
                                    className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-lg shadow-lg shadow-primary/20"
                                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                />
                            )}
                            <span className="relative z-10 flex items-center gap-2">
                                <tab.icon className="w-4 h-4" />
                                {tab.label}
                            </span>
                        </button>
                    ))}
                </div>

                {/* Tab Content */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                        className="min-h-[400px]"
                    >
                        <GlassCard>
                            {activeTab === 'summary' && (
                                <VideoSummarizer />
                            )}
                            {activeTab === 'transcript' && (
                                transcript ? (
                                    <TranscriptViewer transcript={transcript} />
                                ) : (
                                    <div className="text-center py-20">
                                        <div className="w-8 h-8 border-2 border-primary border-t-accent rounded-full animate-spin mx-auto mb-4"></div>
                                        <p className="text-text-secondary">Loading transcript...</p>
                                    </div>
                                )
                            )}
                            {activeTab === 'ai' && (
                                <ChatInterface />
                            )}
                        </GlassCard>
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
};
