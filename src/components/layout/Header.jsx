import React from 'react';
import { Sun, Moon, Bell, Menu, Shield } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import styles from './Header.module.css';

const Header = ({ title = 'Dashboard', onMenuClick }) => {
  const { theme, toggleTheme, role, toggleRole } = useFinance();

  return (
    <header className={styles.header}>
      {/* For mobile layout */}
      <button className={styles.menuBtn} onClick={onMenuClick}>
        <Menu size={24} />
      </button>

      <div className={styles.pageTitle}>
        <h2>{title}</h2>
      </div>

      <div className={styles.actions}>
        
        {/* Role Toggle Switch designed specially */}
        <div className={styles.roleToggle}>
          <span className={styles.roleLabel}>Mode:</span>
          <button 
            className={`${styles.roleBtn} ${role === 'Admin' ? styles.adminMode : styles.viewerMode}`}
            onClick={toggleRole}
            title={`Switch to ${role === 'Admin' ? 'Viewer' : 'Admin'} Mode`}
          >
            <Shield size={16} />
            <span>{role}</span>
          </button>
        </div>

        <div className={styles.divider}></div>

        <button 
          className={styles.iconBtn} 
          onClick={toggleTheme}
          title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} theme`}
        >
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>
        
        <button className={styles.iconBtn}>
          <Bell size={20} />
          <span className={styles.notificationBadge}></span>
        </button>

        <div className={styles.profile}>
          <img 
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
            alt="User avatar" 
            className={styles.avatar} 
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
