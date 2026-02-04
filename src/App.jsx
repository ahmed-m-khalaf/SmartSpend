import { useState } from 'react';
import { MainLayout } from './components/Layout';
import { Button, Input, Card, Modal } from './components/UI';
import TransactionsPage from './pages/Transactions';
import AddTransactionPage from './pages/AddTransaction';
import DashboardPage from './pages/Dashboard';
import BudgetsPage from './pages/Budgets';
import SettingsPage from './pages/Settings';
import TransactionForm from './components/TransactionForm';
import './index.css';

// Page title mapping
const pageTitles = {
  dashboard: 'Dashboard',
  transactions: 'Transactions',
  add: 'Add Transaction',
  budgets: 'Budgets',
  settings: 'Settings',
};

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleNavigate = (pageId) => {
    setCurrentPage(pageId);
    // Clear search when navigating to a new page
    setSearchQuery('');
  };

  // Render page content based on current page
  const renderPageContent = () => {
    switch (currentPage) {
      case 'dashboard':
        return <DashboardPage onOpenModal={() => setIsModalOpen(true)} navigateToTransactions={() => setCurrentPage('transactions')} searchQuery={searchQuery} />;
      case 'transactions':
        return <TransactionsPage searchQuery={searchQuery} />;
      case 'add':
        return <AddTransactionPage />;
      case 'budgets':
        return <BudgetsPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <DashboardPage onOpenModal={() => setIsModalOpen(true)} navigateToTransactions={() => setCurrentPage('transactions')} searchQuery={searchQuery} />;
    }
  };

  return (
    <>
      <MainLayout
        currentPage={currentPage}
        pageTitle={pageTitles[currentPage]}
        onNavigate={handleNavigate}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      >
        {renderPageContent()}
      </MainLayout>

      {/* Add Transaction Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add Transaction"
      >
        <TransactionForm onSuccess={() => setIsModalOpen(false)} />
      </Modal>
    </>
  );
}
export default App;
