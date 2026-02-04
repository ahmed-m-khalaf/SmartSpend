
import React from 'react';
import { useFinance } from '../../context/FinanceContext';
import Card from '../../components/UI/Card';
import Button from '../../components/UI/Button';
import { ExpensesPieChart, SpendingLineChart } from '../../components/Charts';
import { ArrowUpRight, ArrowDownRight, Wallet, Plus, TrendingUp, PieChart, LineChart } from 'lucide-react';

const DashboardPage = ({ onOpenModal, navigateToTransactions }) => {
    const { getSummary, transactions, loading } = useFinance();
    const { income, expense, balance } = getSummary();

    const recentTransactions = transactions.slice(0, 5);

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-primary-600"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {/* Balance Card */}
                <div className="bg-gradient-to-br from-teal-600 to-teal-700 rounded-2xl p-6 text-white shadow-lg shadow-teal-600/20">
                    <div className="flex items-start justify-between">
                        <div>
                            <p className="text-teal-100 text-sm font-medium mb-1">Total Balance</p>
                            <h2 className="text-3xl font-bold tracking-tight">${balance.toLocaleString()}</h2>
                        </div>
                        <div className="p-2.5 bg-white/20 rounded-xl">
                            <Wallet className="text-white" size={22} />
                        </div>
                    </div>
                </div>

                {/* Income Card */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-xl bg-emerald-50 text-emerald-600">
                            <ArrowUpRight size={22} />
                        </div>
                        <div>
                            <p className="text-gray-500 text-sm font-medium">Total Income</p>
                            <h3 className="text-2xl font-bold text-emerald-600">
                                +${income.toLocaleString()}
                            </h3>
                        </div>
                    </div>
                </div>

                {/* Expense Card */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-xl bg-rose-50 text-rose-600">
                            <ArrowDownRight size={22} />
                        </div>
                        <div>
                            <p className="text-gray-500 text-sm font-medium">Total Expenses</p>
                            <h3 className="text-2xl font-bold text-rose-600">
                                -${expense.toLocaleString()}
                            </h3>
                        </div>
                    </div>
                </div>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Spending Trends */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 rounded-lg bg-blue-50 text-blue-600">
                            <LineChart size={20} />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-800">Spending Trends</h3>
                    </div>
                    <SpendingLineChart transactions={transactions} days={7} />
                </div>

                {/* Expense Breakdown */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 rounded-lg bg-violet-50 text-violet-600">
                            <PieChart size={20} />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-800">Expense Breakdown</h3>
                    </div>
                    <ExpensesPieChart transactions={transactions} />
                </div>
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Recent Transactions */}
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 h-full">
                        <div className="flex items-center justify-between mb-5">
                            <h3 className="text-lg font-semibold text-gray-800">Recent Transactions</h3>
                            {recentTransactions.length > 0 && (
                                <button
                                    onClick={navigateToTransactions}
                                    className="text-sm text-teal-600 hover:text-teal-700 font-medium"
                                >
                                    View All →
                                </button>
                            )}
                        </div>

                        {recentTransactions.length === 0 ? (
                            <div className="text-center py-10">
                                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <TrendingUp className="text-gray-400" size={28} />
                                </div>
                                <p className="text-gray-500 mb-4">No transactions yet</p>
                                <Button onClick={onOpenModal} size="sm">
                                    <Plus size={16} className="mr-1" /> Add Your First
                                </Button>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {recentTransactions.map(t => (
                                    <div
                                        key={t.id}
                                        className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-colors"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${t.type === 'income'
                                                ? 'bg-emerald-50 text-emerald-600'
                                                : 'bg-rose-50 text-rose-600'
                                                }`}>
                                                {t.type === 'income' ? <ArrowUpRight size={18} /> : <ArrowDownRight size={18} />}
                                            </div>
                                            <div>
                                                <p className="font-medium text-gray-800">{t.title}</p>
                                                <p className="text-xs text-gray-400">
                                                    {new Date(t.date).toLocaleDateString(undefined, {
                                                        month: 'short',
                                                        day: 'numeric'
                                                    })}
                                                </p>
                                            </div>
                                        </div>
                                        <span className={`font-semibold ${t.type === 'income' ? 'text-emerald-600' : 'text-rose-600'
                                            }`}>
                                            {t.type === 'income' ? '+' : '-'}${Number(t.amount).toLocaleString()}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="lg:col-span-1">
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 h-full">
                        <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h3>
                        <div className="space-y-3">
                            <button
                                onClick={onOpenModal}
                                className="w-full flex items-center gap-3 p-4 rounded-xl bg-teal-50 text-teal-700 hover:bg-teal-100 transition-colors text-left font-medium"
                            >
                                <Plus size={20} />
                                Add New Transaction
                            </button>
                            <button
                                className="w-full flex items-center gap-3 p-4 rounded-xl bg-gray-50 text-gray-400 cursor-not-allowed text-left"
                                disabled
                            >
                                📊 Set Budget (Coming Soon)
                            </button>
                            <button
                                className="w-full flex items-center gap-3 p-4 rounded-xl bg-gray-50 text-gray-400 cursor-not-allowed text-left"
                                disabled
                            >
                                📥 Export Report (Coming Soon)
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;
