import React from 'react';
import TransactionForm from '../../components/TransactionForm';

const AddTransactionPage = () => {
    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '5px' }}>
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#1f2937', marginBottom: '8px' }}>
                    Add New Transaction
                </h1>
                <p style={{ color: '#6b7280', fontSize: '14px' }}>
                    Keep track of your spending and income.
                </p>
            </div>

            <div style={{
                backgroundColor: '#ffffff',
                borderRadius: '16px',
                padding: '32px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
            }}>
                <TransactionForm onSuccess={() => {
                    alert("Transaction added successfully!");
                }} />
            </div>
        </div>
    );
};

export default AddTransactionPage;
