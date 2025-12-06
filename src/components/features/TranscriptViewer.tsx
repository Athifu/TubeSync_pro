import React, { useState } from 'react';
import { Search, Download, Copy, Check } from 'lucide-react';
import type { VideoTranscript } from '../../types/video';

interface TranscriptViewerProps {
    transcript: VideoTranscript;
}

export const TranscriptViewer: React.FC<TranscriptViewerProps> = ({ transcript }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [copied, setCopied] = useState(false);

    const filteredLines = transcript.lines.filter(line =>
        line.text.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const formatTime = (seconds: number) => {
        const minutes = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${minutes}:${secs.toString().padStart(2, '0')}`;
    };

    const handleCopy = () => {
        const text = transcript.lines.map(l => `[${formatTime(l.start)}] ${l.text}`).join('\n');
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="h-[600px] flex flex-col">
            <div className="flex items-center gap-4 mb-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
                    <input
                        type="text"
                        placeholder="Search transcript..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-surface/30 border border-primary/20 rounded-lg py-2 pl-10 pr-4 text-sm text-text-primary focus:outline-none focus:border-accent transition-colors"
                    />
                </div>
                <button
                    onClick={handleCopy}
                    className="p-2 text-text-secondary hover:text-white bg-surface/30 rounded-lg transition-colors flex items-center gap-2 text-sm font-medium"
                >
                    {copied ? <Check className="w-4 h-4 text-success" /> : <Copy className="w-4 h-4" />}
                    {copied ? 'Copied' : 'Copy'}
                </button>
                <button className="p-2 text-text-secondary hover:text-white bg-surface/30 rounded-lg transition-colors">
                    <Download className="w-4 h-4" />
                </button>
            </div>

            <div className="flex-1 overflow-y-auto pr-2 space-y-1 custom-scrollbar">
                {filteredLines.map((line, idx) => (
                    <div
                        key={idx}
                        className="group flex gap-4 p-3 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
                    >
                        <span className="text-xs font-mono text-accent/70 pt-1 group-hover:text-accent whitespace-nowrap">
                            {formatTime(line.start)}
                        </span>
                        <p className="text-sm text-text-secondary group-hover:text-white leading-relaxed">
                            {searchTerm ? (
                                // Simple highlight logic
                                line.text.split(new RegExp(`(${searchTerm})`, 'gi')).map((part, i) =>
                                    part.toLowerCase() === searchTerm.toLowerCase()
                                        ? <span key={i} className="bg-accent/30 text-white px-0.5 rounded">{part}</span>
                                        : part
                                )
                            ) : line.text}
                        </p>
                    </div>
                ))}
                {filteredLines.length === 0 && (
                    <div className="text-center py-20 text-text-secondary opacity-50">
                        No remaining lines found.
                    </div>
                )}
            </div>
        </div>
    );
};
