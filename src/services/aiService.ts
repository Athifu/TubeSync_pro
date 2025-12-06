import type { VideoSummary } from '../types/video';
const MOCK_SUMMARY: VideoSummary = {
    overview: "This video provides a comprehensive guide to building a modern React application using Vite, TypeScript, and TailwindCSS. The instructor demonstrates how to set up the project environment, configure styling utilities, and implement a responsive UI with glassmorphism effects.",
    keyPoints: [
        "Vite offers significantly faster build times compared to Release.",
        "TailwindCSS configuration allows for custom color palettes and theming.",
        "Zustand provides a simplified state management solution avoiding boilerplate.",
        "Glassmorphism adds a premium feel to the user interface."
    ],
    conclusion: "By following these steps, developers can create high-performance, visually appealing web applications in a fraction of the time required by traditional methods."
};

export const aiService = {
    generateSummary: async (transcriptText: string, mode: 'quick' | 'detailed' = 'detailed'): Promise<VideoSummary> => {
        // Simulate AI thinking time
        await new Promise(resolve => setTimeout(resolve, 2500));

        return {
            ...MOCK_SUMMARY,
            overview: mode === 'quick' ? MOCK_SUMMARY.overview.split('.')[0] + '.' : MOCK_SUMMARY.overview
        };
    },

    chat: async (message: string, context: string): Promise<string> => {
        await new Promise(resolve => setTimeout(resolve, 1500));
        return `Use state management effectively. Based on the video, "${message}" is an interesting point. The speaker emphasizes modularity and separation of concerns.`;
    }
};
