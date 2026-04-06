import React, { useState, useMemo } from 'react';
import { Plus } from 'lucide-react';
import TransactionList from './TransactionList';
import TransactionFilters from './TransactionFilters';
import TransactionForm from './TransactionForm';
import Modal from '../../components/ui/Modal';
import Button from '../../components/ui/Button';
import { useFinance } from '../../context/FinanceContext';
import styles from './TransactionView.module.css';

const TransactionView = () => {
  const { transactions, role, addTransaction, updateTransaction } = useFinance();
  const [filters, setFilters] = useState({ search: '', category: 'All' });
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);

  const categories = useMemo(() => {
    const cats = new Set(transactions.map(t => t.category));
    return Array.from(cats);
  }, [transactions]);

  const handleOpenModal = (tx = null) => {
    setEditingTransaction(tx);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTransaction(null);
  };

  const handleFormSubmit = (data) => {
    if (editingTransaction) {
      updateTransaction(data);
    } else {
      addTransaction(data);
    }
    handleCloseModal();
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.titleInfo}>
          <h2>Transactions</h2>
          <p>View and manage your recent financial activity.</p>
        </div>
        
        {role === 'Admin' && (
          <Button icon={Plus} onClick={() => handleOpenModal()}>
            New Transaction
          </Button>
        )}
      </div>

      <TransactionFilters 
        searchTerm={filters.search}
        onSearchChange={(val) => setFilters(prev => ({ ...prev, search: val }))}
        categoryFilter={filters.category}
        onCategoryChange={(val) => setFilters(prev => ({ ...prev, category: val }))}
        categories={categories}
      />

      <TransactionList 
        filters={filters}
        onEdit={(tx) => handleOpenModal(tx)}
      />

      <Modal 
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingTransaction ? 'Edit Transaction' : 'Add Transaction'}
      >
        <TransactionForm 
          initialData={editingTransaction}
          onSubmit={handleFormSubmit}
          onCancel={handleCloseModal}
        />
      </Modal>
    </div>
  );
};

export default TransactionView;
