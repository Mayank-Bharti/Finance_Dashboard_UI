import React, { useMemo } from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';
import Card from '../../components/ui/Card';
import { useFinance } from '../../context/FinanceContext';
import styles from './OverviewMetrics.module.css';

const OverviewMetrics = () => {
  const { transactions } = useFinance();

  const { income, expense, prevIncome, prevExpense } = useMemo(() => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    
    // Determine previous month/year
    const prevMonth = currentMonth === 0 ? 11 : currentMonth - 1;
    const prevYear = currentMonth === 0 ? currentYear - 1 : currentYear;

    let inc = 0, exp = 0, pInc = 0, pExp = 0;

    transactions.forEach(tx => {
      const txDate = new Date(tx.date);
      const txMonth = txDate.getMonth();
      const txYear = txDate.getFullYear();
      const amt = Number(tx.amount);

      if (txMonth === currentMonth && txYear === currentYear) {
        if (tx.type === 'Income') inc += amt;
        if (tx.type === 'Expense') exp += amt;
      } else if (txMonth === prevMonth && txYear === prevYear) {
        if (tx.type === 'Income') pInc += amt;
        if (tx.type === 'Expense') pExp += amt;
      }
    });

    return { income: inc, expense: exp, prevIncome: pInc, prevExpense: pExp };
  }, [transactions]);

  const calcGrowth = (curr, prev) => {
    if (prev === 0) return curr > 0 ? 100 : 0;
    return (((curr - prev) / prev) * 100).toFixed(1);
  };

  const incomeGrowth = calcGrowth(income, prevIncome);
  const expenseGrowth = calcGrowth(expense, prevExpense);

  return (
    <Card className={styles.summaryCard}>
      <div className={styles.cardHeader}>
        <span className={styles.title}>Monthly Overview</span>
        <span className={styles.monthBadge}>{new Date().toLocaleString('default', { month: 'long' })}</span>
      </div>
      
      <div className={styles.metricSection}>
        <div className={styles.labelRow}>
          <div className={styles.iconContainer}>
            <ArrowUp size={18} />
            <span className={styles.value}>${income.toLocaleString()}</span>
          </div>
          {Number(incomeGrowth) !== 0 && (
            <span className={`${styles.growth} ${Number(incomeGrowth) >= 0 ? styles.positive : styles.negative}`}>
              {incomeGrowth > 0 ? '+' : ''}{incomeGrowth}%
            </span>
          )}
        </div>
        <p className={styles.subtext}>Income generated in {new Date().toLocaleString('default', { month: 'short' })}</p>
      </div>

      <div className={styles.divider}></div>

      <div className={styles.metricSection}>
        <div className={styles.labelRow}>
          <div className={`${styles.iconContainer} ${styles.expense}`}>
            <ArrowDown size={18} />
            <span className={styles.value}>${expense.toLocaleString()}</span>
          </div>
          {Number(expenseGrowth) !== 0 && (
            <span className={`${styles.growth} ${Number(expenseGrowth) <= 0 ? styles.positive : styles.negative}`}>
              {expenseGrowth > 0 ? '+' : ''}{expenseGrowth}%
            </span>
          )}
        </div>
        <p className={styles.subtext}>Spending recorded in {new Date().toLocaleString('default', { month: 'short' })}</p>
      </div>
    </Card>
  );
};

export default OverviewMetrics;
