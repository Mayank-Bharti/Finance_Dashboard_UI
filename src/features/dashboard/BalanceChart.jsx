import React, { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { format, parseISO, subDays } from 'date-fns';
import Card from '../../components/ui/Card';
import { useFinance } from '../../context/FinanceContext';
import styles from './Charts.module.css';

const BalanceChart = () => {
  const { transactions } = useFinance();

  const data = useMemo(() => {
    // Generate data for the last 15 days
    const today = new Date();
    const windowDays = 15;
    const startDateLimit = subDays(today, windowDays - 1);
    
    const days = Array.from({ length: windowDays }).map((_, i) => format(subDays(today, (windowDays - 1) - i), 'MMM dd'));
    
    // 1. Calculate Starting Balance (sum of all transactions BEFORE the window)
    let baselineBalance = 0;
    transactions.forEach(tx => {
      const txDate = new Date(tx.date);
      if (txDate < startDateLimit) {
        baselineBalance += (tx.type === 'Income' ? Number(tx.amount) : -Number(tx.amount));
      }
    });

    // 2. Group transactions WITHIN the window by date
    const dailyDelta = {};
    transactions.forEach(tx => {
      const txDate = new Date(tx.date);
      if (txDate >= startDateLimit) {
        const dateStr = format(txDate, 'MMM dd');
        if (!dailyDelta[dateStr]) dailyDelta[dateStr] = 0;
        dailyDelta[dateStr] += (tx.type === 'Income' ? Number(tx.amount) : -Number(tx.amount));
      }
    });

    let runningBalance = baselineBalance;
    
    return days.map(day => {
      const delta = dailyDelta[day] || 0;
      runningBalance += delta;
      return {
        name: day,
        Balance: runningBalance
      };
    });
  }, [transactions]);

  return (
    <Card title="Activity Trend" className={styles.chartCard}>
      <div className={styles.chartContainer}>
        {data.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%" minHeight={300}>
            <AreaChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#818cf8" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#818cf8" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
              <XAxis 
                dataKey="name" 
                tick={{ fill: 'var(--text-tertiary)', fontSize: 10 }} 
                axisLine={false} 
                tickLine={false} 
                dy={10}
              />
              <YAxis 
                hide={true}
              />
              <Tooltip 
                contentStyle={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)', borderRadius: '12px', boxShadow: 'var(--shadow-md)' }}
                itemStyle={{ color: 'var(--text-primary)', fontSize: '12px' }}
              />
              <Area 
                type="monotone" 
                dataKey="Balance" 
                stroke="#6366f1" 
                strokeWidth={3}
                dot={{ r: 4, fill: '#6366f1', strokeWidth: 2, stroke: '#fff' }}
                activeDot={{ r: 6, strokeWidth: 0 }}
                fillOpacity={1} 
                fill="url(#colorBalance)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        ) : (
          <div className={styles.emptyState}>No data available</div>
        )}
      </div>
    </Card>
  );
};

export default BalanceChart;
