import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import Card from '../../components/ui/Card';
import { useFinance } from '../../context/FinanceContext';
import styles from './Charts.module.css';

const SpendingBreakdown = () => {
  const { transactions } = useFinance();

  const data = useMemo(() => {
    const expenses = transactions.filter(tx => tx.type === 'Expense');
    const grouped = {};
    
    expenses.forEach(tx => {
      grouped[tx.category] = (grouped[tx.category] || 0) + Number(tx.amount);
    });

    return Object.keys(grouped).map((cat, idx) => ({
      name: cat,
      value: grouped[cat],
      color: idx === 0 ? '#6366f1' : idx === 1 ? '#f59e0b' : idx === 2 ? '#ec4899' : '#3b82f6'
    })).sort((a, b) => b.value - a.value).slice(0, 4);
  }, [transactions]);

  const totalExpense = useMemo(() => {
    return transactions
      .filter(tx => tx.type === 'Expense')
      .reduce((sum, tx) => sum + Number(tx.amount), 0);
  }, [transactions]);

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className={styles.customTooltip}>
          <p className={styles.label}>{`${payload[0].name}`}</p>
          <p className={styles.value}>${payload[0].value.toLocaleString()}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <Card title="Spending Analysis" className={styles.chartCard}>
      <div className={styles.chartContainer}>
        {data.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%" minHeight={250}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="45%"
                innerRadius={55}
                outerRadius={75}
                paddingAngle={4}
                dataKey="value"
                stroke="none"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend 
                verticalAlign="bottom" 
                align="center"
                iconType="circle"
                wrapperStyle={{ paddingTop: '20px', fontSize: '10px' }}
              />
              <text
                x="50%"
                y="45%"
                textAnchor="middle"
                dominantBaseline="middle"
              >
                <tspan x="50%" dy="-0.2em" style={{ fontSize: '1rem', fontWeight: 700, fill: 'var(--text-primary)' }}>
                  ${totalExpense.toLocaleString()}
                </tspan>
                <tspan x="50%" dy="1.4em" style={{ fontSize: '0.65rem', fill: 'var(--text-tertiary)', fontWeight: 500 }}>Total</tspan>
              </text>
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className={styles.emptyState}>No data found</div>
        )}
      </div>
    </Card>
  );
};

export default SpendingBreakdown;
