import { clsx } from 'clsx';
import { createContext, useContext } from 'react';

const CardContext = createContext('light');

export default function Card({
    children,
    className = '',
    padding = 'p-6',
    variant = 'light',
    ...props
}) {
    const variants = {
        light: 'bg-white border-gray-100 text-gray-800',
        dark: 'bg-gray-900 text-white border-gray-800',
        accent: 'bg-teal-600 border-teal-600 text-white',
    };

    return (
        <CardContext.Provider value={variant}>
            <div
                className={clsx(
                    'rounded-2xl shadow-sm border flex flex-col',
                    'transition-shadow hover:shadow-md',
                    variants[variant],
                    padding,
                    className
                )}
                {...props}
            >
                {children}
            </div>
        </CardContext.Provider>
    );
}

Card.Header = function CardHeader({ children, className = '' }) {
    const variant = useContext(CardContext);
    const borderColors = {
        light: 'border-gray-100',
        dark: 'border-gray-700',
        accent: 'border-white/30',
    };
    return (
        <div className={clsx('pb-4 mb-4 border-b', borderColors[variant], className)}>
            {children}
        </div>
    );
};

Card.Title = function CardTitle({ children, className = '' }) {
    const variant = useContext(CardContext);
    const textColors = {
        light: 'text-gray-800',
        dark: 'text-white',
        accent: 'text-white',
    };
    return (
        <h3 className={clsx('text-lg font-semibold', textColors[variant], className)}>
            {children}
        </h3>
    );
};

Card.Body = function CardBody({ children, className = '' }) {
    return <div className={className}>{children}</div>;
};
