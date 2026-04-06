import React from 'react';
import styles from './Button.module.css';

const Button = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  type = 'button',
  fullWidth = false,
  className = '',
  icon: Icon
}) => {
  return (
    <button 
      type={type}
      className={`${styles.btn} ${styles[variant]} ${fullWidth ? styles.fullWidth : ''} ${className}`}
      onClick={onClick}
    >
      {Icon && <Icon className={styles.icon} size={18} />}
      {children}
    </button>
  );
};

export default Button;
