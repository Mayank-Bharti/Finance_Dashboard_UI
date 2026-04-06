import React, { createContext, useContext, useState, useEffect } from 'react';
import { generateMockTransactions } from '../utils/mockData';

const FinanceContext = createContext();

export const useFinance = () => useContext(FinanceContext);

export const FinanceProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('finance_transactions');
    if (saved) {
      return JSON.parse(saved);
    }
    return generateMockTransactions();
  });

  const [role, setRole] = useState(() => {
    return localStorage.getItem('finance_role') || 'Admin'; // Default to admin for demo
  });

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('finance_theme') || 'light';
  });

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('finance_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('finance_role', role);
  }, [role]);

  useEffect(() => {
    localStorage.setItem('finance_theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Actions
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const toggleRole = () => {
    setRole(prev => prev === 'Admin' ? 'Viewer' : 'Admin');
  };

  const addTransaction = (transaction) => {
    if (role === 'Viewer') return;
    setTransactions(prev => [transaction, ...prev]);
  };

  const updateTransaction = (updatedTx) => {
    if (role === 'Viewer') return;
    setTransactions(prev => 
      prev.map(tx => tx.id === updatedTx.id ? updatedTx : tx)
    );
  };

  const deleteTransaction = (id) => {
    if (role === 'Viewer') return;
    setTransactions(prev => prev.filter(tx => tx.id !== id));
  };

  return (
    <FinanceContext.Provider value={{
      transactions,
      role,
      theme,
      toggleTheme,
      toggleRole,
      addTransaction,
      updateTransaction,
      deleteTransaction
    }}>
      {children}
    </FinanceContext.Provider>
  );
};
