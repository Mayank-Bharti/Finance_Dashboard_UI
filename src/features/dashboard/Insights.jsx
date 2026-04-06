import React, { useMemo } from 'react';
import { Lightbulb, TrendingUp, TrendingDown, AlertCircle, Shield } from 'lucide-react';
import Card from '../../components/ui/Card';
import { useFinance } from '../../context/FinanceContext';
import styles from './Insights.module.css';

const Insights = () => {
  const { transactions } = useFinance();

  const insights = useMemo(() => {
    if (transactions.length === 0) return [];

    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    let totalIncome = 0;
    let totalExpense = 0;
    let totalBalance = 0;
    const categoryTotals = {};
    const monthlySpending = {}; // To detect spikes

    transactions.forEach(tx => {
      const amt = Number(tx.amount);
      const txDate = new Date(tx.date);
      const monthKey = `${txDate.getFullYear()}-${txDate.getMonth()}`;

      // Overall Balance for Burn Rate
      totalBalance += (tx.type === 'Income' ? amt : -amt);

      if (txDate.getMonth() === currentMonth && txDate.getFullYear() === currentYear) {
        if (tx.type === 'Income') totalIncome += amt;
        if (tx.type === 'Expense') {
          totalExpense += amt;
          categoryTotals[tx.category] = (categoryTotals[tx.category] || 0) + amt;
        }
      }

      // Track monthly spending per category for spike detection
      if (tx.type === 'Expense') {
        if (!monthlySpending[tx.category]) monthlySpending[tx.category] = {};
        monthlySpending[tx.category][monthKey] = (monthlySpending[tx.category][monthKey] || 0) + amt;
      }
    });

    const generated = [];
    const formatCur = (val) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);

    // 1. Burn Rate Insight (How long current balance lasts at current spending)
    if (totalExpense > 0 && totalBalance > 0) {
      const monthsLeft = totalBalance / totalExpense;
      if (monthsLeft < 3) {
        generated.push({
          icon: AlertCircle,
          color: 'var(--danger-color)',
          bg: 'rgba(239, 68, 68, 0.1)',
          title: 'Low Runway',
          desc: `At this month's spending rate, your liquidity covers only ${monthsLeft.toFixed(1)} months.`
        });
      } else {
        generated.push({
          icon: TrendingUp,
          color: 'var(--success-color)',
          bg: 'rgba(16, 185, 129, 0.1)',
          title: 'Healthy Runway',
          desc: `Your current balance can sustain your typical monthly expenses for ${Math.floor(monthsLeft)} months.`
        });
      }
    }

    // 2. Spending Spike Detection
    Object.keys(categoryTotals).forEach(cat => {
      const current = categoryTotals[cat];
      const history = Object.values(monthlySpending[cat] || {});
      const avg = history.reduce((a, b) => a + b, 0) / history.length;

      if (current > avg * 1.5 && history.length > 1) {
        generated.push({
          icon: TrendingUp,
          color: 'var(--warning-color)',
          bg: 'rgba(245, 158, 11, 0.1)',
          title: `${cat} Spike`,
          desc: `Your ${cat} spending is ${((current/avg - 1)*100).toFixed(0)}% higher than your average.`
        });
      }
    });

    // 3. Saving Target
    if (totalIncome > 0) {
      const saveRate = ((totalIncome - totalExpense) / totalIncome) * 100;
      if (saveRate < 10) {
        generated.push({
          icon: Lightbulb,
          color: 'var(--warning-color)',
          bg: 'rgba(245, 158, 11, 0.1)',
          title: 'Saving Opportunity',
          desc: `Your savings rate is ${saveRate.toFixed(1)}%. Aiming for 20% could improve your long-term runway.`
        });
      }
    }

    if (generated.length === 0) {
      // Default / Starter Insights
      return [
        {
          icon: Lightbulb,
          color: 'var(--accent-primary)',
          bg: 'rgba(99, 102, 241, 0.1)',
          title: 'Start Tracking',
          desc: 'Add your first few transactions to see personalized spending insights.'
        },
        {
          icon: Shield,
          color: 'var(--success-color)',
          bg: 'rgba(16, 185, 129, 0.1)',
          title: 'Set a Budget',
          desc: 'Users who set monthly limits save 20% more on average.'
        },
        {
          icon: TrendingUp,
          color: 'var(--warning-color)',
          bg: 'rgba(245, 158, 11, 0.1)',
          title: 'Security Tip',
          desc: 'Switch to Admin mode to securely manage your financial records.'
        }
      ];
    }

    return generated.slice(0, 3);
  }, [transactions]);

  return (
    <Card title="Quick Insights" className={styles.insightsCard}>
      <div className={styles.list}>
        {insights.map((item, idx) => (
          <div key={idx} className={styles.insightItem} style={{ animationDelay: `${idx * 0.1}s` }}>
            <div 
              className={styles.iconCircle} 
              style={{ backgroundColor: item.bg, color: item.color }}
            >
              <item.icon size={20} />
            </div>
            <div className={styles.content}>
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default Insights;
