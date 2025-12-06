import React, { useEffect, useState } from 'react';
import { GlassCard } from '../components/ui/GlassCard';
import { Header } from '../components/layout/Header';
import type { VideoMetadata } from '../types/video';
import { Link } from 'react-router-dom';
import { Play } from 'lucide-react';

export const HistoryPage: React.FC = () => {
    const [history, setHistory] = useState<(VideoMetadata & { visitedAt: string })[]>([]);

    useEffect(() => {
        const stored = localStorage.getItem('tubesync_history');
        if (stored) {
            setHistory(JSON.parse(stored));
        }
    }, []);

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <Header />
            <h1 className="text-3xl font-bold text-white">Watch History</h1>

            {history.length === 0 ? (
                <div className="text-center py-20 text-text-secondary">
                    <p>No history found. Process a video to get started!</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {history.map((video) => (
                        <Link key={video.id} to={`/video/${video.id}`}>
                            <GlassCard hoverEffect className="h-full group">
                                <div className="relative aspect-video rounded-xl overflow-hidden mb-4">
                                    <img src={video.thumbnailUrl} alt={video.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                        <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
                                            <Play className="w-4 h-4 text-white fill-current" />
                                        </div>
                                    </div>
                                    <span className="absolute bottom-2 right-2 bg-black/80 text-[10px] px-1.5 py-0.5 rounded text-white">{video.duration}</span>
                                </div>
                                <h3 className="font-bold text-white line-clamp-2 mb-2 group-hover:text-accent transition-colors">{video.title}</h3>
                                <p className="text-sm text-text-secondary">{video.channelTitle}</p>
                                <p className="text-xs text-text-secondary/50 mt-2">Visited: {new Date(video.visitedAt).toLocaleDateString()}</p>
                            </GlassCard>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
};
