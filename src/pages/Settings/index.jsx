import React, { useState } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { Settings as SettingsIcon, DollarSign, Trash2, RefreshCw, Check, AlertTriangle, Info } from 'lucide-react';

const currencies = [
    { code: 'USD', symbol: '$', name: 'US Dollar' },
    { code: 'EUR', symbol: '€', name: 'Euro' },
    { code: 'GBP', symbol: '£', name: 'British Pound' },
    { code: 'EGP', symbol: 'E£', name: 'Egyptian Pound' },
    { code: 'SAR', symbol: 'ر.س', name: 'Saudi Riyal' },
    { code: 'AED', symbol: 'د.إ', name: 'UAE Dirham' },
];

const SettingsPage = () => {
    const { settings, updateSettings, clearAllData, loading, transactions } = useFinance();
    const [showConfirmClear, setShowConfirmClear] = useState(false);
    const [saving, setSaving] = useState(false);
    const [clearing, setClearing] = useState(false);
    const [savedMessage, setSavedMessage] = useState('');

    const handleCurrencyChange = async (currencyCode) => {
        const currency = currencies.find(c => c.code === currencyCode);
        if (!currency) return;

        setSaving(true);
        try {
            await updateSettings({
                currency: currency.code,
                currencySymbol: currency.symbol
            });
            setSavedMessage('Currency updated!');
            setTimeout(() => setSavedMessage(''), 2000);
        } catch (err) {
            console.error(err);
        } finally {
            setSaving(false);
        }
    };

    const handleClearData = async () => {
        setClearing(true);
        try {
            await clearAllData();
        } catch (err) {
            console.error(err);
            setClearing(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-teal-600"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6 w-full">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Settings</h1>
                    <p className="text-gray-500 text-sm mt-1">Configure your preferences and manage your data</p>
                </div>
            </div>

            {/* Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                {/* Currency Setting */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500 to-teal-600 flex items-center justify-center shadow-lg shadow-teal-500/20">
                            <DollarSign className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                            <h2 className="text-lg font-semibold text-gray-800">Currency</h2>
                            <p className="text-sm text-gray-500">Choose your preferred currency</p>
                        </div>
                        {(saving || savedMessage) && (
                            <div className="flex items-center gap-2 text-teal-600 bg-teal-50 px-3 py-1.5 rounded-full">
                                {saving ? (
                                    <RefreshCw className="w-4 h-4 animate-spin" />
                                ) : (
                                    <>
                                        <Check className="w-4 h-4" />
                                        <span className="text-sm font-medium">{savedMessage}</span>
                                    </>
                                )}
                            </div>
                        )}
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {currencies.map((currency) => (
                            <button
                                key={currency.code}
                                onClick={() => handleCurrencyChange(currency.code)}
                                disabled={saving}
                                className={`p-4 rounded-xl border-2 text-left transition-all hover:scale-[1.02] ${settings.currency === currency.code
                                    ? 'border-teal-500 bg-teal-50 shadow-md shadow-teal-500/10'
                                    : 'border-gray-100 hover:border-gray-200 hover:bg-gray-50'
                                    }`}
                            >
                                <span className="text-2xl font-bold text-gray-800">{currency.symbol}</span>
                                <p className="text-sm font-medium text-gray-600 mt-1">{currency.code}</p>
                                <p className="text-xs text-gray-400">{currency.name}</p>
                            </button>
                        ))}
                    </div>
                </div>

                {/* App Info Card */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
                            <Info className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h2 className="text-lg font-semibold text-gray-800">App Information</h2>
                            <p className="text-sm text-gray-500">About your expense tracker</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="flex justify-between items-center py-3 border-b border-gray-100">
                            <span className="text-gray-600">Version</span>
                            <span className="font-medium text-gray-800 bg-gray-100 px-3 py-1 rounded-full text-sm">v1.0.0</span>
                        </div>
                        <div className="flex justify-between items-center py-3 border-b border-gray-100">
                            <span className="text-gray-600">Total Transactions</span>
                            <span className="font-bold text-teal-600 text-lg">{transactions?.length || 0}</span>
                        </div>
                        <div className="flex justify-between items-center py-3 border-b border-gray-100">
                            <span className="text-gray-600">Current Currency</span>
                            <span className="font-medium text-gray-800">{settings.currencySymbol} {settings.currency}</span>
                        </div>
                        <div className="flex justify-between items-center py-3">
                            <span className="text-gray-600">Data Storage</span>
                            <span className="font-medium text-gray-800">Local Storage</span>
                        </div>
                    </div>

                    <div className="mt-6 p-4 bg-gradient-to-r from-teal-50 to-blue-50 rounded-xl border border-teal-100">
                        <p className="text-center text-gray-600 text-sm">
                            <span className="font-semibold text-gray-800">Smart Expense Tracker</span>
                            <br />
                            <span className="text-gray-500">Made with ❤️ for better financial management</span>
                        </p>
                    </div>
                </div>
            </div>

            {/* Danger Zone - Full Width */}
            <div className="bg-white rounded-2xl shadow-sm border-2 border-rose-100 p-6">
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-500 to-rose-600 flex items-center justify-center shadow-lg shadow-rose-500/20">
                        <Trash2 className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <h2 className="text-lg font-semibold text-gray-800">Danger Zone</h2>
                        <p className="text-sm text-gray-500">Irreversible and destructive actions</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="p-4 bg-rose-50 rounded-xl border border-rose-100">
                        <h3 className="font-medium text-rose-800 mb-2">Clear All Data</h3>
                        <p className="text-sm text-rose-600 mb-4">
                            This will permanently delete all your transactions, budgets, and reset settings to defaults.
                        </p>

                        {!showConfirmClear ? (
                            <button
                                onClick={() => setShowConfirmClear(true)}
                                className="w-full p-3 rounded-xl border-2 border-rose-300 text-rose-600 font-medium hover:bg-rose-100 transition-colors flex items-center justify-center gap-2"
                            >
                                <Trash2 size={18} />
                                Clear All Data
                            </button>
                        ) : (
                            <div className="space-y-3">
                                <div className="p-3 rounded-lg bg-rose-100 border border-rose-200 flex items-start gap-2">
                                    <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                                    <p className="text-sm text-rose-700 font-medium">
                                        Are you absolutely sure? This cannot be undone!
                                    </p>
                                </div>
                                <div className="flex gap-3">
                                    <button
                                        onClick={() => setShowConfirmClear(false)}
                                        disabled={clearing}
                                        className="flex-1 p-3 rounded-xl border border-gray-200 text-gray-600 font-medium hover:bg-gray-50 transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={handleClearData}
                                        disabled={clearing}
                                        className="flex-1 p-3 rounded-xl bg-rose-600 text-white font-medium hover:bg-rose-700 transition-colors flex items-center justify-center gap-2"
                                    >
                                        {clearing ? (
                                            <>
                                                <RefreshCw className="w-4 h-4 animate-spin" />
                                                Clearing...
                                            </>
                                        ) : (
                                            <>
                                                <Trash2 size={18} />
                                                Yes, Delete
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="p-4 bg-amber-50 rounded-xl border border-amber-100">
                        <h3 className="font-medium text-amber-800 mb-2">Important Note</h3>
                        <p className="text-sm text-amber-700">
                            Your data is stored locally in your browser. If you clear your browser data or use a different browser,
                            your expense data will not be available. Consider exporting your data regularly for backup.
                        </p>
                        <div className="mt-4 flex items-center gap-2 text-amber-600">
                            <AlertTriangle size={16} />
                            <span className="text-xs font-medium">Data is not synced across devices</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SettingsPage;

