import React from 'react';
import { Menu, Search, User } from 'lucide-react';
import { GlowButton } from '../ui/GlowButton';
import { GlassCard } from '../ui/GlassCard';

interface HeaderProps {
    onMenuClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
    return (
        <header className="flex items-center justify-between mb-8">
            <div className="md:hidden flex items-center gap-3">
                <button onClick={onMenuClick} className="p-2 text-white bg-surface/50 rounded-lg">
                    <Menu className="w-6 h-6" />
                </button>
                <div className="font-bold text-xl bg-clip-text text-transparent bg-gradient-to-r from-white to-accent">TubeSync</div>
            </div>

            <div className="hidden md:flex items-center gap-4 flex-1">
                <h2 className="text-2xl font-bold text-white">Dashboard</h2>
            </div>

            <div className="flex items-center gap-4">
                {/* <div className="hidden md:flex relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
          <input 
            type="text" 
            placeholder="Search history..." 
            className="bg-surface/30 border border-primary/20 rounded-full py-2 pl-10 pr-4 text-sm text-text-primary focus:outline-none focus:border-accent transition-colors w-64"
          />
        </div> */}

                <GlassCard className="!p-2 !rounded-full flex items-center gap-2 pr-4 hover:bg-surface/50 cursor-pointer transition-colors">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                        <User className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-sm font-medium hidden sm:block">Guest User</span>
                </GlassCard>
            </div>
        </header>
    );
};
