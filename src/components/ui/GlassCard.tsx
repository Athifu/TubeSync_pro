import React from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface GlassCardProps extends HTMLMotionProps<'div'> {
    children: React.ReactNode;
    className?: string;
    hoverEffect?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({
    children,
    className,
    hoverEffect = false,
    ...props
}) => {
    return (
        <motion.div
            className={cn(
                "glass-card bg-surface/70 backdrop-blur-xl border border-primary/20 rounded-2xl shadow-lg p-6",
                hoverEffect && "hover:translate-y-[-8px] hover:shadow-[0_20px_40px_rgba(139,95,191,0.3)] hover:border-accent/50 transition-all duration-300",
                className
            )}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            {...props}
        >
            {children}
        </motion.div>
    );
};
