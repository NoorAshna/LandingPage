import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    size?: 'small' | 'medium' | 'large';
}

const Button: React.FC<ButtonProps> = ({
    children,
    className = '',
    variant = 'primary',
    size = 'medium',
    ...props
}) => {
    const baseStyles = "inline-flex items-center justify-center rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";

    const variants = {
        primary: "bg-brand-primary text-white hover:bg-brand-primary/90 focus:ring-brand-primary",
        secondary: "bg-neutral-silver text-brand-primary hover:bg-neutral-silver/80 focus:ring-neutral-silver",
        outline: "border border-brand-primary text-brand-primary hover:bg-brand-primary/10 focus:ring-brand-primary",
        ghost: "text-brand-primary hover:bg-brand-primary/10 focus:ring-brand-primary",
    };

    const sizes = {
        small: "px-3 py-1.5 text-sm",
        medium: "px-6 py-3 text-base",
        large: "px-8 py-4 text-lg",
    };

    return (
        <button
            className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
