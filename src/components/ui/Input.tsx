import React, { forwardRef } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    leftIcon?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(({
    className,
    label,
    error,
    leftIcon,
    ...props
}, ref) => {
    return (
        <div className="w-full">
            {label && <label className="block text-sm font-medium text-text-secondary mb-1.5">{label}</label>}
            <div className="relative">
                {leftIcon && (
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-text-secondary">
                        {leftIcon}
                    </div>
                )}
                <input
                    ref={ref}
                    className={cn(
                        "w-full bg-surface/30 border border-primary/20 text-text-primary rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent placeholder:text-text-secondary/50 transition-all duration-300 outline-none",
                        leftIcon ? "pl-10 pr-4 py-3" : "px-4 py-3",
                        error && "border-red-500 focus:ring-red-500",
                        className
                    )}
                    {...props}
                />
            </div>
            {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
        </div>
    );
});

Input.displayName = 'Input';
