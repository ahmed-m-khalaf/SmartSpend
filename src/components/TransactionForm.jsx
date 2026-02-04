import React, { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import Button from './UI/Button';
import { PlusCircle } from 'lucide-react';

const TransactionForm = ({ onSuccess }) => {
    const { addTransaction } = useFinance();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        amount: '',
        category: '',
        date: new Date().toISOString().split('T')[0],
        type: 'expense'
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.title || !formData.amount) return;

        setLoading(true);
        try {
            await addTransaction({
                ...formData,
                amount: Number(formData.amount),
            });

            setFormData({
                title: '',
                amount: '',
                category: '',
                date: new Date().toISOString().split('T')[0],
                type: 'expense'
            });

            if (onSuccess) onSuccess();
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            {/* Type Toggle */}
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginBottom: '24px' }}>
                <button
                    type="button"
                    onClick={() => setFormData({ ...formData, type: 'income' })}
                    style={{
                        padding: '10px 24px',
                        borderRadius: '9999px',
                        fontSize: '14px',
                        fontWeight: '600',
                        border: 'none',
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        backgroundColor: formData.type === 'income' ? '#10b981' : '#f3f4f6',
                        color: formData.type === 'income' ? '#ffffff' : '#6b7280',
                    }}
                >
                    💰 Income
                </button>
                <button
                    type="button"
                    onClick={() => setFormData({ ...formData, type: 'expense' })}
                    style={{
                        padding: '10px 24px',
                        borderRadius: '9999px',
                        fontSize: '14px',
                        fontWeight: '600',
                        border: 'none',
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        backgroundColor: formData.type === 'expense' ? '#f43f5e' : '#f3f4f6',
                        color: formData.type === 'expense' ? '#ffffff' : '#6b7280',
                    }}
                >
                    💸 Expense
                </button>
            </div>

            {/* Title Input */}
            <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '8px' }}>
                    Title
                </label>
                <input
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="What is this for?"
                    required
                    style={{
                        width: '100%',
                        padding: '12px 16px',
                        borderRadius: '12px',
                        border: '1px solid #e5e7eb',
                        backgroundColor: '#ffffff',
                        color: '#1f2937',
                        fontSize: '14px',
                        outline: 'none',
                        boxSizing: 'border-box',
                    }}
                />
            </div>

            {/* Amount & Date Row */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
                <div>
                    <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '8px' }}>
                        Amount
                    </label>
                    <input
                        name="amount"
                        type="number"
                        value={formData.amount}
                        onChange={handleChange}
                        placeholder="0.00"
                        min="0"
                        step="0.01"
                        required
                        style={{
                            width: '100%',
                            padding: '12px 16px',
                            borderRadius: '12px',
                            border: '1px solid #e5e7eb',
                            backgroundColor: '#ffffff',
                            color: '#1f2937',
                            fontSize: '14px',
                            outline: 'none',
                            boxSizing: 'border-box',
                        }}
                    />
                </div>

                <div>
                    <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '8px' }}>
                        Date
                    </label>
                    <input
                        name="date"
                        type="date"
                        value={formData.date}
                        onChange={handleChange}
                        required
                        style={{
                            width: '100%',
                            padding: '12px 16px',
                            borderRadius: '12px',
                            border: '1px solid #e5e7eb',
                            backgroundColor: '#ffffff',
                            color: '#1f2937',
                            fontSize: '14px',
                            outline: 'none',
                            boxSizing: 'border-box',
                        }}
                    />
                </div>
            </div>

            {/* Category Select */}
            <div style={{ marginBottom: '24px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '8px' }}>
                    Category
                </label>
                <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                    style={{
                        width: '100%',
                        padding: '12px 16px',
                        borderRadius: '12px',
                        border: '1px solid #e5e7eb',
                        backgroundColor: '#ffffff',
                        color: '#1f2937',
                        fontSize: '14px',
                        outline: 'none',
                        cursor: 'pointer',
                        boxSizing: 'border-box',
                    }}
                >
                    <option value="" disabled>Select a category</option>
                    {formData.type === 'income' ? (
                        <>
                            <option value="Salary">💼 Salary</option>
                            <option value="Freelance">💻 Freelance</option>
                            <option value="Investments">📈 Investments</option>
                            <option value="Other">📦 Other</option>
                        </>
                    ) : (
                        <>
                            <option value="Food">🍔 Food</option>
                            <option value="Transport">🚗 Transport</option>
                            <option value="Housing">🏠 Housing</option>
                            <option value="Utilities">💡 Utilities</option>
                            <option value="Entertainment">🎮 Entertainment</option>
                            <option value="Other">📦 Other</option>
                        </>
                    )}
                </select>
            </div>

            {/* Submit Button */}
            <Button
                style={{ width: '100%', padding: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                disabled={loading}
            >
                {loading ? 'Saving...' : (
                    <>
                        <PlusCircle size={20} />
                        Add Transaction
                    </>
                )}
            </Button>
        </form>
    );
};

export default TransactionForm;
