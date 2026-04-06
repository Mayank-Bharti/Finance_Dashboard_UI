import React, { useState, useMemo } from 'react';
import { 
  format, 
  addMonths, 
  subMonths, 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  eachDayOfInterval, 
  isSameDay, 
  isSameMonth, 
  isToday,
  parseISO
} from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import styles from './CalendarWidget.module.css';

const daysOfWeek = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

const CalendarWidget = () => {
  const { transactions } = useFinance();
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const calendarDays = useMemo(() => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);

    return eachDayOfInterval({
      start: startDate,
      end: endDate,
    });
  }, [currentMonth]);

  const transactionsByDate = useMemo(() => {
    const map = {};
    transactions.forEach(tx => {
      const dateStr = format(parseISO(tx.date), 'yyyy-MM-dd');
      if (!map[dateStr]) map[dateStr] = [];
      map[dateStr].push(tx);
    });
    return map;
  }, [transactions]);

  const handlePrevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));
  const handleNextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));

  return (
    <div className={styles.calendarCard}>
      <div className={styles.header}>
        <button className={styles.navBtn} onClick={handlePrevMonth}>
          <ChevronLeft size={18} />
        </button>
        <h3 className={styles.monthDisplay}>
          {format(currentMonth, 'MMMM yyyy')}
        </h3>
        <button className={styles.navBtn} onClick={handleNextMonth}>
          <ChevronRight size={18} />
        </button>
      </div>
      
      <div className={styles.weekDays}>
        {daysOfWeek.map(day => <span key={day}>{day}</span>)}
      </div>
      
      <div className={styles.datesGrid}>
        {calendarDays.map((day, idx) => {
          const dateStr = format(day, 'yyyy-MM-dd');
          const dayTransactions = transactionsByDate[dateStr] || [];
          const hasTransactions = dayTransactions.length > 0;
          const isCurrentMonth = isSameMonth(day, startOfMonth(currentMonth));

          return (
            <div 
              key={idx} 
              className={`
                ${styles.dateCell} 
                ${!isCurrentMonth ? styles.offsetDay : ''} 
                ${isToday(day) ? styles.today : ''}
              `}
            >
              <span className={styles.dateNumber}>{format(day, 'd')}</span>
              {hasTransactions && (
                <div className={styles.indicators}>
                  {dayTransactions.slice(0, 3).map((tx, i) => (
                    <span 
                      key={i} 
                      className={`${styles.dot} ${tx.type === 'Income' ? styles.incomeDot : styles.expenseDot}`}
                    />
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CalendarWidget;
