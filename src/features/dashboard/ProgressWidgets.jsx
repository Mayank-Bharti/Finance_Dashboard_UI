import React from 'react';
import { useFinance } from '../../context/FinanceContext';
import styles from './ProgressWidgets.module.css';

const ProgressWidgets = () => {
  const { transactions } = useFinance();

  const categories = ['Shopping', 'Transport', 'Entertainment'];
  
  const getProgressData = () => {
    const expenses = transactions.filter(tx => tx.type === 'Expense');
    const grouped = {};
    let max = 0;
    
    expenses.forEach(tx => {
      grouped[tx.category] = (grouped[tx.category] || 0) + Number(tx.amount);
      if (grouped[tx.category] > max) max = grouped[tx.category];
    });

    return categories.map(cat => ({
      name: cat,
      value: grouped[cat] || 0,
      percent: max > 0 ? ((grouped[cat] || 0) / max) * 100 : 0
    }));
  };

  const progressData = getProgressData();

  return (
    <div className={styles.progressCard}>
      <h3 className={styles.title}>Budget Allocation</h3>
      <div className={styles.list}>
        {progressData.map((item, idx) => (
          <div key={item.name} className={styles.item}>
            <div className={styles.labelRow}>
              <span>{item.name}</span>
              <span className={styles.percentText}>{Math.round(item.percent)}%</span>
            </div>
            <div className={styles.track}>
              <div 
                className={styles.bar} 
                style={{ 
                  width: `${item.percent}%`,
                  backgroundColor: idx === 0 ? '#6366f1' : idx === 1 ? '#f59e0b' : '#ec4899'
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProgressWidgets;
