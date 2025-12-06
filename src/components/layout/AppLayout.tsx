import React from 'react';
import { Sidebar } from './Sidebar';
import { Outlet } from 'react-router-dom';

export const AppLayout: React.FC = () => {
    return (
        <div className="min-h-screen bg-background text-text-primary font-sans selection:bg-accent/30 selection:text-white">
            <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background pointer-events-none z-0"></div>
            <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-accent/5 via-background to-background pointer-events-none z-0"></div>

            <Sidebar />

            <main className="md:ml-64 min-h-screen relative z-10 p-4 md:p-8 overflow-x-hidden">
                <div className="max-w-7xl mx-auto animate-in fade-in zoom-in duration-500">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};
