import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

// Predefined colors for categories
const CATEGORY_COLORS = {
    'Food': '#10b981',      // emerald
    'Transport': '#3b82f6', // blue
    'Shopping': '#f59e0b',  // amber
    'Entertainment': '#8b5cf6', // violet
    'Bills': '#ef4444',     // red
    'Health': '#ec4899',    // pink
    'Education': '#06b6d4', // cyan
    'Other': '#6b7280',     // gray
    // Income categories
    'Salary': '#14b8a6',    // teal
    'Freelance': '#22c55e', // green
    'Investment': '#eab308', // yellow
};

const DEFAULT_COLORS = [
    '#10b981', '#3b82f6', '#f59e0b', '#8b5cf6',
    '#ef4444', '#ec4899', '#06b6d4', '#6b7280'
];

const ExpensesPieChart = ({ transactions, showIncome = false }) => {
    // Filter transactions by type
    const filteredTransactions = transactions.filter(t =>
        showIncome ? t.type === 'income' : t.type === 'expense'
    );

    // Group by category and sum amounts
    const categoryData = filteredTransactions.reduce((acc, t) => {
        const category = t.category || 'Other';
        if (!acc[category]) {
            acc[category] = 0;
        }
        acc[category] += Number(t.amount);
        return acc;
    }, {});

    // Convert to chart data format
    const chartData = Object.entries(categoryData).map(([name, value]) => ({
        name,
        value,
        color: CATEGORY_COLORS[name] || DEFAULT_COLORS[Math.floor(Math.random() * DEFAULT_COLORS.length)]
    }));

    // Sort by value descending
    chartData.sort((a, b) => b.value - a.value);

    if (chartData.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-64 text-gray-400">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-3">
                    <span className="text-2xl">📊</span>
                </div>
                <p className="text-sm">No {showIncome ? 'income' : 'expense'} data to display</p>
            </div>
        );
    }

    const CustomTooltip = ({ active, payload }) => {
        if (active && payload && payload.length) {
            const data = payload[0].payload;
            return (
                <div className="bg-white px-4 py-2 shadow-lg rounded-lg border border-gray-100">
                    <p className="font-medium text-gray-800">{data.name}</p>
                    <p className="text-sm text-gray-600">
                        ${data.value.toLocaleString()}
                    </p>
                </div>
            );
        }
        return null;
    };

    const renderCustomLegend = (props) => {
        const { payload } = props;
        return (
            <ul className="flex flex-wrap justify-center gap-3 mt-4">
                {payload.map((entry, index) => (
                    <li key={`legend-${index}`} className="flex items-center gap-1.5 text-sm">
                        <span
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: entry.color }}
                        />
                        <span className="text-gray-600">{entry.value}</span>
                    </li>
                ))}
            </ul>
        );
    };

    return (
        <div className="w-full h-72">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={chartData}
                        cx="50%"
                        cy="45%"
                        innerRadius={60}
                        outerRadius={90}
                        paddingAngle={3}
                        dataKey="value"
                        animationBegin={0}
                        animationDuration={800}
                    >
                        {chartData.map((entry, index) => (
                            <Cell
                                key={`cell-${index}`}
                                fill={entry.color}
                                stroke="white"
                                strokeWidth={2}
                            />
                        ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                    <Legend content={renderCustomLegend} />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
};

export default ExpensesPieChart;
