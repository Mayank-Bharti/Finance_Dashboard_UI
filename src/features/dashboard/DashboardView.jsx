import React from 'react';
import { Search, Shield, Bell } from 'lucide-react';
import OverviewMetrics from './OverviewMetrics';
import BalanceChart from './BalanceChart';
import SpendingBreakdown from './SpendingBreakdown';
import CalendarWidget from './CalendarWidget';
import ProgressWidgets from './ProgressWidgets';
import Insights from './Insights';
import { useFinance } from '../../context/FinanceContext';
import styles from './DashboardView.module.css';

const DashboardView = () => {
  const { role, toggleRole } = useFinance();

  return (
    <div className={styles.dashboard}>
      
      {/* Grid Areas */}
      <div className={styles.areaSummary}>
        <OverviewMetrics />
      </div>

      <div className={styles.areaCalendar}>
        <CalendarWidget />
      </div>

      <div className={styles.areaProgress}>
        <ProgressWidgets />
      </div>

      <div className={styles.areaMainChart}>
        <BalanceChart />
      </div>

      <div className={styles.areaSideInfo}>
        <Insights />
      </div>

      <div className={styles.areaDonut}>
        <SpendingBreakdown />
      </div>

    </div>
  );
};

export default DashboardView;
