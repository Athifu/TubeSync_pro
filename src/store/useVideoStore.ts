import { create } from 'zustand';
import type { VideoMetadata, VideoTranscript, VideoSummary } from '../types/video';
import { youtubeService } from '../services/youtubeService';

interface VideoState {
    currentVideo: VideoMetadata | null;
    transcript: VideoTranscript | null;
    summary: VideoSummary | null;
    isLoading: boolean;
    error: string | null;

    fetchVideo: (url: string) => Promise<string | null>; // Returns ID if success
    fetchTranscript: (videoId: string) => Promise<void>;
    reset: () => void;
}

export const useVideoStore = create<VideoState>((set) => ({
    currentVideo: null,
    transcript: null,
    summary: null,
    isLoading: false,
    error: null,

    fetchVideo: async (url: string) => {
        set({ isLoading: true, error: null });
        try {
            const videoId = youtubeService.extractVideoId(url);
            if (!videoId) {
                throw new Error('Invalid YouTube URL');
            }

            const metadata = await youtubeService.getVideoDetails(videoId);

            // Add to history
            const historyItem = { ...metadata, visitedAt: new Date().toISOString() };
            const currentHistory = JSON.parse(localStorage.getItem('tubesync_history') || '[]');
            // Remove duplicate if exists
            const newHistory = [historyItem, ...currentHistory.filter((v: any) => v.id !== videoId)].slice(0, 50);
            localStorage.setItem('tubesync_history', JSON.stringify(newHistory));

            set({ currentVideo: metadata, isLoading: false });
            return videoId;
        } catch (err: any) {
            set({ error: err.message || 'Failed to fetch video', isLoading: false });
            return null;
        }
    },

    fetchTranscript: async (videoId: string) => {
        try {
            const transcript = await youtubeService.getTranscript(videoId);
            set({ transcript });
        } catch (err) {
            console.error(err);
        }
    },

    reset: () => set({ currentVideo: null, transcript: null, summary: null, error: null })
}));
