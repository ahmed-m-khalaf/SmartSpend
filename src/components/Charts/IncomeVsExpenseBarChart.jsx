import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const IncomeVsExpenseBarChart = ({ summary }) => {
    const { income = 0, expense = 0, balance = 0 } = summary || {};

    const chartData = [
        { name: 'Income', value: income, color: '#10b981' },
        { name: 'Expenses', value: expense, color: '#f43f5e' },
        { name: 'Balance', value: Math.abs(balance), color: balance >= 0 ? '#14b8a6' : '#ef4444' }
    ];

    if (income === 0 && expense === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-64 text-gray-400">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-3">
                    <span className="text-2xl">📊</span>
                </div>
                <p className="text-sm">No transaction data available</p>
            </div>
        );
    }

    const CustomTooltip = ({ active, payload }) => {
        if (active && payload && payload.length) {
            const data = payload[0].payload;
            return (
                <div className="bg-white px-4 py-2 shadow-lg rounded-lg border border-gray-100">
                    <p className="font-medium text-gray-800">{data.name}</p>
                    <p className="text-sm" style={{ color: data.color }}>
                        ${data.value.toLocaleString()}
                    </p>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="w-full h-64">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart
                    data={chartData}
                    margin={{ top: 20, right: 20, left: 0, bottom: 10 }}
                    barCategoryGap="25%"
                >
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                    <XAxis
                        dataKey="name"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#64748b', fontSize: 13, fontWeight: 500 }}
                        dy={10}
                    />
                    <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#94a3b8', fontSize: 12 }}
                        tickFormatter={(value) => `$${value}`}
                        width={70}
                    />
                    <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0,0,0,0.05)' }} />
                    <Bar
                        dataKey="value"
                        radius={[8, 8, 0, 0]}
                        animationBegin={0}
                        animationDuration={800}
                    >
                        {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default IncomeVsExpenseBarChart;
