import { LayoutDashboard, ReceiptText, BarChart3, Settings, X } from 'lucide-react';
import styles from './Sidebar.module.css';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions', icon: ReceiptText },
  { id: 'reports', label: 'Reports', icon: BarChart3 },
];

const Sidebar = ({ currentView, onViewChange, isOpen, onClose }) => {
  return (
    <aside className={`${styles.sidebar} ${isOpen ? styles.open : ''}`}>
      <div className={styles.brand}>
        <div className={styles.logo}>
          <div className={styles.logoMark}>F</div>
        </div>
        <span className={styles.brandName}>FinDash</span>
        
        {/* Close button for mobile */}
        <button className={styles.closeBtn} onClick={onClose}>
          <X size={24} />
        </button>
      </div>
      
      <nav className={styles.nav}>
        <div className={styles.navLabel}>MAIN MENU</div>
        <ul className={styles.navList}>
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                className={`${styles.navItem} ${currentView === item.id ? styles.active : ''}`}
                onClick={() => onViewChange(item.id)}
              >
                <item.icon size={20} className={styles.icon} />
                <span>{item.label}</span>
              </button>
            </li>
          ))}
        </ul>

        {/* Can stretch others to bottom but let's just keep Settings here */}
        <div className={styles.bottomNav}>
          <div className={styles.navLabel}>PREFERENCES</div>
          <button className={styles.navItem}>
            <Settings size={20} className={styles.icon} />
            <span>Settings</span>
          </button>
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;
