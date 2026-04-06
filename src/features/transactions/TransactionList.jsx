import React, { useMemo, useState } from 'react';
import { format, parseISO } from 'date-fns';
import { Edit2, Trash2, ArrowUpRight, ArrowDownRight, Search, ChevronUp, ChevronDown } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import styles from './TransactionList.module.css';

const TransactionList = ({ onEdit, filters }) => {
  const { transactions, role, deleteTransaction } = useFinance();
  const [sortOrder, setSortOrder] = useState('desc');

  const filteredData = useMemo(() => {
    let result = [...transactions];
    
    // Search filter
    if (filters.search) {
      const lowerSearch = filters.search.toLowerCase();
      result = result.filter(tx => 
        tx.description?.toLowerCase().includes(lowerSearch) ||
        tx.category?.toLowerCase().includes(lowerSearch)
      );
    }

    // Category filter
    if (filters.category !== 'All') {
      result = result.filter(tx => tx.category === filters.category);
    }

    // Sort by date
    result.sort((a, b) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();
      return sortOrder === 'desc' ? dateB - dateA : dateA - dateB;
    });

    return result;
  }, [transactions, filters, sortOrder]);

  const toggleSort = () => {
    setSortOrder(prev => prev === 'desc' ? 'asc' : 'desc');
  };

  const formatCurrency = (val) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);

  if (filteredData.length === 0) {
    return (
      <div className={`${styles.emptyState} animate-fade-in`}>
        <div className={styles.emptyBox}>
          <Search size={48} className={styles.emptyIcon} />
          <h3>No transactions found</h3>
          <p>Try adjusting your search or filters to find what you're looking for.</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.listContainer}>
      <div className={styles.tableResponsive}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th onClick={toggleSort} className={styles.sortable}>
                <div className={styles.headerCell}>
                  <span>Date</span>
                  {sortOrder === 'desc' ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
                </div>
              </th>
              <th>Description</th>
              <th>Category</th>
              <th>Type</th>
              <th className={styles.amountCol}>Amount</th>
              {role === 'Admin' && <th className={styles.actionCol}>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {filteredData.map((tx, index) => (
              <tr 
                key={tx.id} 
                className={`${styles.rowWrapper} animate-fade-in`}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <td>{format(parseISO(tx.date), 'MMM dd, yyyy')}</td>
                <td className={styles.descCol}>
                  <div className={styles.mainText}>{tx.description}</div>
                </td>
                <td>
                  <span className={styles.badge}>{tx.category}</span>
                </td>
                <td>
                  {tx.type === 'Income' ? (
                    <span className={styles.typeIncome}>
                      <ArrowUpRight size={14} /> Income
                    </span>
                  ) : (
                    <span className={styles.typeExpense}>
                      <ArrowDownRight size={14} /> Expense
                    </span>
                  )}
                </td>
                <td className={`${styles.amountCol} ${tx.type === 'Income' ? styles.positiveAmt : ''}`}>
                  {tx.type === 'Income' ? '+' : '-'}{formatCurrency(tx.amount)}
                </td>
                {role === 'Admin' && (
                  <td className={styles.actionCol}>
                    <button onClick={() => onEdit(tx)} className={styles.iconBtn} title="Edit">
                      <Edit2 size={16} />
                    </button>
                    <button onClick={() => deleteTransaction(tx.id)} className={`${styles.iconBtn} ${styles.danger}`} title="Delete">
                      <Trash2 size={16} />
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionList;
