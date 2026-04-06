import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { format } from 'date-fns';
import Button from '../../components/ui/Button';
import styles from './TransactionForm.module.css';

const INCOME_CATEGORIES = ['Salary', 'Freelance', 'Investment', 'Other'];
const EXPENSE_CATEGORIES = ['Groceries', 'Transport', 'Utilities', 'Entertainment', 'Shopping', 'Food', 'Other'];

const TransactionForm = ({ onSubmit, onCancel, initialData = null }) => {
  const isEditing = !!initialData;
  const [formData, setFormData] = useState(initialData || {
    description: '',
    amount: '',
    type: 'Expense',
    category: 'Food',
    date: format(new Date(), 'yyyy-MM-dd')
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // When switching type, reset category to a valid one for that type
    if (name === 'type') {
      const newCategory = value === 'Income' ? INCOME_CATEGORIES[0] : EXPENSE_CATEGORIES[0];
      setFormData(prev => ({ ...prev, [name]: value, category: newCategory }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.description || !formData.amount || !formData.date) return;
    
    onSubmit({
      ...formData,
      amount: parseFloat(formData.amount),
      id: isEditing ? formData.id : uuidv4(),
      // Ensure time matches ISO string format expected
      date: new Date(formData.date).toISOString() 
    });
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.group}>
        <label htmlFor="description">Description</label>
        <input 
          type="text" 
          id="description" 
          name="description" 
          value={formData.description}
          onChange={handleChange}
          placeholder="e.g. Weekly Groceries"
          required
        />
      </div>

      <div className={styles.row}>
        <div className={styles.group}>
          <label htmlFor="amount">Amount</label>
          <input 
            type="number" 
            id="amount" 
            name="amount" 
            value={formData.amount}
            onChange={handleChange}
            placeholder="0.00"
            step="0.01"
            min="0"
            required
          />
        </div>
        <div className={styles.group}>
          <label htmlFor="date">Date</label>
          <input 
            type="date" 
            id="date" 
            name="date" 
            value={typeof formData.date === 'string' && formData.date.includes('T') ? format(new Date(formData.date), 'yyyy-MM-dd') : formData.date}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.group}>
          <label htmlFor="type">Type</label>
          <select id="type" name="type" value={formData.type} onChange={handleChange}>
            <option value="Expense">Expense</option>
            <option value="Income">Income</option>
          </select>
        </div>
        <div className={styles.group}>
          <label htmlFor="category">Category</label>
          <select id="category" name="category" value={formData.category} onChange={handleChange}>
            {(formData.type === 'Income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES).map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      <div className={styles.actions}>
        <Button variant="ghost" type="button" onClick={onCancel}>Cancel</Button>
        <Button variant="primary" type="submit">
          {isEditing ? 'Save Changes' : 'Add Transaction'}
        </Button>
      </div>
    </form>
  );
};

export default TransactionForm;
