import React from 'react';
import { Search, Filter } from 'lucide-react';
import styles from './TransactionFilters.module.css';

const TransactionFilters = ({ searchTerm, onSearchChange, categoryFilter, onCategoryChange, categories }) => {
  return (
    <div className={styles.filtersContainer}>
      <div className={styles.searchWrapper}>
        <Search className={styles.searchIcon} size={18} />
        <input 
          type="text" 
          placeholder="Search transactions..."
          className={styles.searchInput}
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
      
      <div className={styles.filterWrapper}>
        <Filter className={styles.filterIcon} size={18} />
        <select 
          className={styles.filterSelect}
          value={categoryFilter}
          onChange={(e) => onCategoryChange(e.target.value)}
        >
          <option value="All">All Categories</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default TransactionFilters;
