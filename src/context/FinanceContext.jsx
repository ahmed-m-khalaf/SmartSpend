import { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { mockApi } from '../services/mockApi';

// 1. Create the Context (The "Box" to store our data)
const FinanceContext = createContext();

export const FinanceProvider = ({ children }) => {
    // Global State (available to any component wrapped in this provider)
    const [transactions, setTransactions] = useState([]);
    const [budgets, setBudgets] = useState([]);
    const [settings, setSettings] = useState({ currency: 'USD', currencySymbol: '$' });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // 2. Load Data on Startup (runs once when app opens)
    useEffect(() => {
        const loadData = async () => {
            setLoading(true);
            try {
                const [transactionsData, budgetsData, settingsData] = await Promise.all([
                    mockApi.getTransactions(),
                    mockApi.getBudgets(),
                    mockApi.getSettings()
                ]);
                setTransactions(transactionsData);
                setBudgets(budgetsData);
                setSettings(settingsData);
            } catch (err) {
                setError(err);
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, []);

    // 3. Action: Add Transaction
    const addTransaction = async (transaction) => {
        try {
            const newTx = await mockApi.addTransaction(transaction);
            setTransactions(prev => [newTx, ...prev]);
            return newTx;
        } catch (err) {
            console.error("Failed to add transaction", err);
            throw err;
        }
    };

    // 4. Action: Delete Transaction
    const deleteTransaction = async (id) => {
        try {
            await mockApi.deleteTransaction(id);
            setTransactions(prev => prev.filter(t => t.id !== id));
        } catch (err) {
            console.error("Failed to delete transaction", err);
        }
    };

    // 5. Action: Update Budget
    const updateBudget = async (budget) => {
        try {
            const updated = await mockApi.updateBudget(budget);
            setBudgets(prev => prev.map(b => b.id === budget.id ? updated : b));
            return updated;
        } catch (err) {
            console.error("Failed to update budget", err);
            throw err;
        }
    };

    // 6. Action: Update Settings
    const updateSettings = async (newSettings) => {
        try {
            const updated = await mockApi.updateSettings(newSettings);
            setSettings(updated);
            return updated;
        } catch (err) {
            console.error("Failed to update settings", err);
            throw err;
        }
    };

    // 7. Action: Clear All Data
    const clearAllData = async () => {
        try {
            await mockApi.clearAllData();
            // Reload the page to reset everything
            window.location.reload();
        } catch (err) {
            console.error("Failed to clear data", err);
            throw err;
        }
    };

    // 8. Helper: Calculate Totals (Dynamic logic)
    const getSummary = () => {
        const income = transactions
            .filter(t => t.type === 'income')
            .reduce((sum, t) => sum + Number(t.amount), 0);

        const expense = transactions
            .filter(t => t.type === 'expense')
            .reduce((sum, t) => sum + Number(t.amount), 0);

        return {
            income,
            expense,
            balance: income - expense
        };
    };

    // 9. Helper: Get spending by category (for current month)
    const getSpendingByCategory = useMemo(() => {
        const now = new Date();
        const currentMonth = now.getMonth();
        const currentYear = now.getFullYear();

        const spending = {};

        transactions
            .filter(t => {
                if (t.type !== 'expense') return false;
                const date = new Date(t.date);
                return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
            })
            .forEach(t => {
                if (!spending[t.category]) {
                    spending[t.category] = 0;
                }
                spending[t.category] += Number(t.amount);
            });

        return spending;
    }, [transactions]);

    // Provide these values to the whole app
    const value = {
        transactions,
        budgets,
        settings,
        loading,
        error,
        addTransaction,
        deleteTransaction,
        updateBudget,
        updateSettings,
        clearAllData,
        getSummary,
        getSpendingByCategory
    };

    return (
        <FinanceContext.Provider value={value}>
            {children}
        </FinanceContext.Provider>
    );
};

// Custom Hook to use the context easily (e.g. const { transactions } = useFinance())
export const useFinance = () => {
    const context = useContext(FinanceContext);
    if (!context) {
        throw new Error('useFinance must be used within a FinanceProvider');
    }
    return context;
};
