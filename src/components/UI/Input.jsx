import { clsx } from 'clsx';

export default function Input({
    label,
    type = 'text',
    error,
    className = '',
    ...props
}) {
    return (
        <div className="w-full">
            {label && (
                <label className="block text-sm font-medium text-brand-dark mb-1">
                    {label}
                </label>
            )}
            <input
                type={type}
                className={clsx(
                    'w-full px-4 py-2.5 rounded-lg border transition-all duration-200',
                    'focus:outline-none focus:ring-2 focus:ring-brand-accent focus:border-transparent',
                    'placeholder:text-brand-muted',
                    error
                        ? 'border-red-500 bg-red-50'
                        : 'border-brand-sage/50 bg-white hover:border-brand-accent',
                    className
                )}
                {...props}
            />
            {error && (
                <p className="mt-1 text-sm text-red-500">{error}</p>
            )}
        </div>
    );
}
