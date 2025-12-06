export interface VideoMetadata {
    id: string;
    title: string;
    channelTitle: string;
    thumbnailUrl: string;
    duration: string; // ISO 8601 or formatted
    viewCount: string;
    publishedAt: string;
}

export interface VideoTranscript {
    id: string;
    lines: {
        start: number; // seconds
        duration: number;
        text: string;
    }[];
}

export interface VideoSummary {
    overview: string;
    keyPoints: string[];
    conclusion: string;
}
