import React, { useState } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { PiggyBank, Edit2, Check, X, AlertCircle } from 'lucide-react';

const BudgetsPage = () => {
    const { budgets, loading, updateBudget, getSpendingByCategory, settings } = useFinance();
    const [editingId, setEditingId] = useState(null);
    const [editValue, setEditValue] = useState('');

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-teal-600"></div>
            </div>
        );
    }

    const handleEdit = (budget) => {
        setEditingId(budget.id);
        setEditValue(budget.limit.toString());
    };

    const handleSave = async (budget) => {
        const newLimit = parseFloat(editValue);
        if (isNaN(newLimit) || newLimit <= 0) return;

        await updateBudget({ ...budget, limit: newLimit });
        setEditingId(null);
        setEditValue('');
    };

    const handleCancel = () => {
        setEditingId(null);
        setEditValue('');
    };

    const getProgressColor = (spent, limit) => {
        const percentage = (spent / limit) * 100;
        if (percentage >= 100) return 'bg-rose-500';
        if (percentage >= 80) return 'bg-amber-500';
        return 'bg-teal-500';
    };

    const getBackgroundColor = (spent, limit) => {
        const percentage = (spent / limit) * 100;
        if (percentage >= 100) return 'bg-rose-100';
        if (percentage >= 80) return 'bg-amber-100';
        return 'bg-gray-100';
    };

    // Calculate total budget and total spending
    const totalBudget = budgets.reduce((sum, b) => sum + b.limit, 0);
    const totalSpent = Object.values(getSpendingByCategory).reduce((sum, val) => sum + val, 0);
    const overallPercentage = totalBudget > 0 ? (totalSpent / totalBudget) * 100 : 0;

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Monthly Budgets</h1>
                    <p className="text-gray-500 text-sm mt-1">Track your spending limits by category</p>
                </div>
            </div>

            {/* Overall Budget Summary */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500 to-teal-600 flex items-center justify-center shadow-lg shadow-teal-500/20">
                            <PiggyBank className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h2 className="text-lg font-semibold text-gray-800">Total Monthly Budget</h2>
                            <p className="text-sm text-gray-500">
                                {settings.currencySymbol}{totalSpent.toLocaleString()} of {settings.currencySymbol}{totalBudget.toLocaleString()} spent
                            </p>
                        </div>
                    </div>
                    <div className="text-right">
                        <span className={`text-2xl font-bold ${overallPercentage >= 100 ? 'text-rose-600' : overallPercentage >= 80 ? 'text-amber-600' : 'text-teal-600'}`}>
                            {overallPercentage.toFixed(0)}%
                        </span>
                        <p className="text-sm text-gray-500">used</p>
                    </div>
                </div>

                {/* Overall Progress Bar */}
                <div className={`h-3 rounded-full ${getBackgroundColor(totalSpent, totalBudget)} overflow-hidden`}>
                    <div
                        className={`h-full rounded-full transition-all duration-500 ${getProgressColor(totalSpent, totalBudget)}`}
                        style={{ width: `${Math.min(overallPercentage, 100)}%` }}
                    />
                </div>

                {overallPercentage >= 100 && (
                    <div className="mt-4 flex items-center gap-2 text-rose-600 bg-rose-50 px-4 py-2 rounded-xl">
                        <AlertCircle size={18} />
                        <span className="text-sm font-medium">You've exceeded your total monthly budget!</span>
                    </div>
                )}
            </div>

            {/* Individual Budgets */}
            <div className="grid gap-4">
                {budgets.map((budget) => {
                    const spent = getSpendingByCategory[budget.category] || 0;
                    const percentage = budget.limit > 0 ? (spent / budget.limit) * 100 : 0;
                    const isEditing = editingId === budget.id;
                    const isOverBudget = percentage >= 100;

                    return (
                        <div
                            key={budget.id}
                            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow"
                        >
                            <div className="flex items-center justify-between mb-3">
                                <div className="flex items-center gap-3">
                                    <div
                                        className="w-10 h-10 rounded-xl flex items-center justify-center"
                                        style={{ backgroundColor: `${budget.color}20` }}
                                    >
                                        <div
                                            className="w-4 h-4 rounded-full"
                                            style={{ backgroundColor: budget.color }}
                                        />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-800">{budget.category}</h3>
                                        <p className="text-sm text-gray-500">
                                            {settings.currencySymbol}{spent.toLocaleString()} spent
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    {isEditing ? (
                                        <div className="flex items-center gap-2">
                                            <span className="text-gray-500">{settings.currencySymbol}</span>
                                            <input
                                                type="number"
                                                value={editValue}
                                                onChange={(e) => setEditValue(e.target.value)}
                                                className="w-24 px-3 py-1.5 rounded-lg border border-gray-200 text-right font-medium focus:outline-none focus:ring-2 focus:ring-teal-500"
                                                autoFocus
                                            />
                                            <button
                                                onClick={() => handleSave(budget)}
                                                className="p-2 rounded-lg bg-teal-500 text-white hover:bg-teal-600 transition-colors"
                                            >
                                                <Check size={16} />
                                            </button>
                                            <button
                                                onClick={handleCancel}
                                                className="p-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
                                            >
                                                <X size={16} />
                                            </button>
                                        </div>
                                    ) : (
                                        <>
                                            <div className="text-right">
                                                <span className="font-bold text-gray-800">
                                                    {settings.currencySymbol}{budget.limit.toLocaleString()}
                                                </span>
                                                <span className="text-gray-500 text-sm ml-1">limit</span>
                                            </div>
                                            <button
                                                onClick={() => handleEdit(budget)}
                                                className="p-2 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
                                            >
                                                <Edit2 size={16} />
                                            </button>
                                        </>
                                    )}
                                </div>
                            </div>

                            {/* Progress Bar */}
                            <div className={`h-2 rounded-full ${getBackgroundColor(spent, budget.limit)} overflow-hidden`}>
                                <div
                                    className={`h-full rounded-full transition-all duration-500 ${getProgressColor(spent, budget.limit)}`}
                                    style={{ width: `${Math.min(percentage, 100)}%` }}
                                />
                            </div>

                            {/* Status */}
                            <div className="flex justify-between items-center mt-2">
                                <span className={`text-xs font-medium ${isOverBudget ? 'text-rose-600' : percentage >= 80 ? 'text-amber-600' : 'text-gray-500'}`}>
                                    {isOverBudget ? 'Over budget!' : percentage >= 80 ? 'Almost at limit' : `${(100 - percentage).toFixed(0)}% remaining`}
                                </span>
                                <span className="text-xs text-gray-400">
                                    {settings.currencySymbol}{Math.max(0, budget.limit - spent).toLocaleString()} left
                                </span>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default BudgetsPage;
