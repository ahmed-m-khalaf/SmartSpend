import { clsx } from 'clsx';

const variants = {
    primary: 'bg-teal-600 text-white hover:bg-teal-700 shadow-sm shadow-teal-600/20',
    secondary: 'bg-gray-600 text-white hover:bg-gray-700',
    danger: 'bg-rose-500 text-white hover:bg-rose-600',
    success: 'bg-emerald-500 text-white hover:bg-emerald-600',
    ghost: 'bg-transparent text-teal-600 hover:bg-teal-50',
    dark: 'bg-gray-800 text-white hover:bg-gray-900',
};

const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2.5 text-base',
    lg: 'px-6 py-3 text-lg',
};

export default function Button({
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    disabled = false,
    ...props
}) {
    return (
        <button
            className={clsx(
                'rounded-xl font-medium transition-all duration-200 flex items-center justify-center gap-2',
                'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500',
                'disabled:opacity-50 disabled:cursor-not-allowed',
                variants[variant],
                sizes[size],
                className
            )}
            disabled={disabled}
            {...props}
        >
            {children}
        </button>
    );
}
