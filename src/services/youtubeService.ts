import type { VideoMetadata, VideoTranscript } from '../types/video';

// Mock data
const MOCK_VIDEOS: Record<string, VideoMetadata> = {
    'default': {
        id: 'dQw4w9WgXcQ',
        title: 'Rick Astley - Never Gonna Give You Up (Official Music Video)',
        channelTitle: 'Rick Astley',
        thumbnailUrl: 'https://i.ytimg.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
        duration: '3:33',
        viewCount: '1,234,567,890',
        publishedAt: '2009-10-25',
    }
};

const MOCK_TRANSCRIPT: VideoTranscript = {
    id: 'default',
    lines: Array.from({ length: 50 }, (_, i) => ({
        start: i * 5,
        duration: 4,
        text: `This is a sample transcript line number ${i + 1} that contains some dummy text for demonstration purposes.`
    }))
};

export const youtubeService = {
    extractVideoId: (url: string): string | null => {
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
        const match = url.match(regExp);
        return (match && match[2].length === 11) ? match[2] : null;
    },

    getVideoDetails: async (videoId: string): Promise<VideoMetadata> => {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Return mock data with dynamic ID to make it look real
        return {
            ...MOCK_VIDEOS['default'],
            id: videoId,
            thumbnailUrl: `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`,
        };
    },

    getTranscript: async (videoId: string): Promise<VideoTranscript> => {
        await new Promise(resolve => setTimeout(resolve, 1500));
        return {
            ...MOCK_TRANSCRIPT,
            id: videoId
        };
    }
};
