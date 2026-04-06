import React, { useState } from 'react';
import { Menu } from 'lucide-react';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import DashboardView from './features/dashboard/DashboardView';
import TransactionView from './features/transactions/TransactionView';
import { FinanceProvider } from './context/FinanceContext';
import styles from './App.module.css';

const AppContent = () => {
  const [currentView, setCurrentView] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const closeSidebar = () => setIsSidebarOpen(false);

  const renderView = () => {
    switch(currentView) {
      case 'dashboard':
        return <DashboardView />;
      case 'transactions':
        return <TransactionView />;
      case 'reports':
        return (
          <div className={styles.placeholder}>
            <h2>Reports</h2>
            <p className={styles.placeholderText}>Detailed reporting features coming soon.</p>
          </div>
        );
      default:
        return <DashboardView />;
    }
  };

  const getTitle = () => {
    switch(currentView) {
      case 'dashboard': return 'Dashboard Overview';
      case 'transactions': return 'Transactions History';
      case 'reports': return 'Financial Reports';
      default: return 'Dashboard';
    }
  };

  return (
    <div className={styles.appContainer}>
      <div className={`${styles.overlay} ${isSidebarOpen ? styles.show : ''}`} onClick={closeSidebar}></div>
      
      <Sidebar 
        currentView={currentView} 
        onViewChange={(view) => {
          setCurrentView(view);
          closeSidebar();
        }} 
        isOpen={isSidebarOpen}
        onClose={closeSidebar}
      />
      <main className={styles.mainContent}>
        <Header 
          title={getTitle()} 
          onMenuClick={toggleSidebar} 
        />
        <div className={styles.pageWrapper}>
          {renderView()}
        </div>
      </main>
    </div>
  );
};

const App = () => {
  return (
    <FinanceProvider>
      <AppContent />
    </FinanceProvider>
  );
};

export default App;
