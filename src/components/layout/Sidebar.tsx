import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, LayoutDashboard, History, Star, Settings, FileText, FolderOpen } from 'lucide-react';
import { clsx } from 'clsx';

const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: History, label: 'History', path: '/history' },
    { icon: Star, label: 'Favorites', path: '/favorites' },
    // { icon: FolderOpen, label: 'Recent', path: '/recent' },
    { icon: Settings, label: 'Settings', path: '/settings' },
];

export const Sidebar: React.FC = () => {
    return (
        <aside className="fixed left-0 top-0 h-screen w-64 bg-surface/30 backdrop-blur-md border-r border-primary/20 p-6 hidden md:flex flex-col z-50">
            <div className="flex items-center gap-3 mb-10 px-2">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/30">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="white" />
                        <path d="M2 17L12 22L22 17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M2 12L12 17L22 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </div>
                <div>
                    <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-accent">TubeSync</h1>
                    <span className="text-xs text-primary font-medium tracking-wider">PRO</span>
                </div>
            </div>

            <nav className="flex-1 space-y-2">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => clsx(
                            "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden",
                            isActive
                                ? "text-white bg-primary/20 shadow-[0_0_20px_rgba(139,95,191,0.3)] border border-primary/30"
                                : "text-text-secondary hover:text-white hover:bg-surface/50"
                        )}
                    >
                        {({ isActive }) => (
                            <>
                                {isActive && (
                                    <motion.div
                                        layoutId="activeNav"
                                        className="absolute inset-0 bg-primary/10 rounded-xl"
                                        initial={false}
                                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                    />
                                )}
                                <item.icon className={clsx("w-5 h-5 z-10", isActive ? "text-accent" : "group-hover:text-accent transition-colors")} />
                                <span className="font-medium z-10">{item.label}</span>
                            </>
                        )}
                    </NavLink>
                ))}
            </nav>

            <div className="mt-auto pt-6 border-t border-primary/10">
                <div className="bg-gradient-to-br from-surface to-background border border-primary/20 rounded-xl p-4 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-accent/10 blur-2xl rounded-full -mr-10 -mt-10 group-hover:bg-accent/20 transition-all"></div>
                    <h3 className="font-bold text-white mb-1">Upgrade to Pro</h3>
                    <p className="text-xs text-text-secondary mb-3">Unlock unlimited AI summaries and detailed analytics.</p>
                    <button className="w-full py-2 bg-gradient-to-r from-primary to-accent rounded-lg text-xs font-bold text-white shadow-lg hover:shadow-accent/30 transition-shadow">
                        Upgrade Now
                    </button>
                </div>
            </div>
        </aside>
    );
};
