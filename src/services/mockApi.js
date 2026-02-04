
const STORAGE_KEY = 'expense_tracker_data';

// Helper to generate unique IDs
const generateId = () => Math.random().toString(36).substr(2, 9);

// Helper to simulate network delay (for realism)
const delay = (ms = 700) => new Promise(resolve => setTimeout(resolve, ms));

const getStoredData = () => {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
        const parsed = JSON.parse(data);
        // Ensure budgets exist in stored data
        if (!parsed.budgets) {
            parsed.budgets = getDefaultBudgets();
            saveData(parsed);
        }
        if (!parsed.settings) {
            parsed.settings = getDefaultSettings();
            saveData(parsed);
        }
        return parsed;
    }

    // Initial Seed Data - so the app isn't empty on first load
    const seed = {
        transactions: [
            {
                id: '1',
                title: 'Monthly Salary',
                amount: 5000,
                type: 'income',
                category: 'Salary',
                date: new Date().toISOString()
            },
            {
                id: '2',
                title: 'Grocery Shopping',
                amount: 150,
                type: 'expense',
                category: 'Food',
                date: new Date(Date.now() - 86400000).toISOString() // Yesterday
            },
            {
                id: '3',
                title: 'Uber Ride',
                amount: 25,
                type: 'expense',
                category: 'Transport',
                date: new Date(Date.now() - 172800000).toISOString() // 2 days ago
            },
        ],
        budgets: getDefaultBudgets(),
        settings: getDefaultSettings(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
    return seed;
};

const getDefaultBudgets = () => [
    { id: '1', category: 'Food', limit: 500, color: '#f97316' },
    { id: '2', category: 'Transport', limit: 200, color: '#3b82f6' },
    { id: '3', category: 'Housing', limit: 1500, color: '#8b5cf6' },
    { id: '4', category: 'Utilities', limit: 300, color: '#eab308' },
    { id: '5', category: 'Entertainment', limit: 200, color: '#ec4899' },
    { id: '6', category: 'Other', limit: 300, color: '#6b7280' },
];

const getDefaultSettings = () => ({
    currency: 'USD',
    currencySymbol: '$',
});

const saveData = (data) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

export const mockApi = {
    // Get all transactions
    getTransactions: async () => {
        await delay(); // Simulate loading
        return getStoredData().transactions;
    },

    // Add a new transaction
    addTransaction: async (transaction) => {
        await delay();
        const data = getStoredData();
        const newTransaction = {
            ...transaction,
            id: generateId(),
            date: transaction.date || new Date().toISOString()
        };

        // Add to beginning of array (newest first)
        data.transactions.unshift(newTransaction);
        saveData(data);
        return newTransaction;
    },

    // Delete a transaction
    deleteTransaction: async (id) => {
        await delay();
        const data = getStoredData();
        data.transactions = data.transactions.filter(t => t.id !== id);
        saveData(data);
        return id;
    },

    // Update/Edit (Future proofing)
    updateTransaction: async (updatedTransaction) => {
        await delay();
        const data = getStoredData();
        data.transactions = data.transactions.map(t => t.id === updatedTransaction.id ? updatedTransaction : t);
        saveData(data);
        return updatedTransaction;
    },

    // Get all budgets
    getBudgets: async () => {
        await delay(300);
        return getStoredData().budgets;
    },

    // Update a budget
    updateBudget: async (updatedBudget) => {
        await delay(300);
        const data = getStoredData();
        data.budgets = data.budgets.map(b => b.id === updatedBudget.id ? updatedBudget : b);
        saveData(data);
        return updatedBudget;
    },

    // Get settings
    getSettings: async () => {
        await delay(200);
        return getStoredData().settings;
    },

    // Update settings
    updateSettings: async (newSettings) => {
        await delay(200);
        const data = getStoredData();
        data.settings = { ...data.settings, ...newSettings };
        saveData(data);
        return data.settings;
    },

    // Clear all data
    clearAllData: async () => {
        await delay(500);
        localStorage.removeItem(STORAGE_KEY);
        return true;
    }
};
