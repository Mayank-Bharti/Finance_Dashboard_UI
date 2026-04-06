import { v4 as uuidv4 } from 'uuid';
import { subDays } from 'date-fns';

const today = new Date();

export const generateMockTransactions = () => [
  {
    id: uuidv4(),
    date: subDays(today, 1).toISOString(),
    amount: 1500,
    category: 'Salary',
    type: 'Income',
    description: 'Tech Corp Payroll'
  },
  {
    id: uuidv4(),
    date: subDays(today, 2).toISOString(),
    amount: 55.40,
    category: 'Groceries',
    type: 'Expense',
    description: 'Whole Foods Market'
  },
  {
    id: uuidv4(),
    date: subDays(today, 3).toISOString(),
    amount: 120,
    category: 'Transport',
    type: 'Expense',
    description: 'Uber Rides'
  },
  {
    id: uuidv4(),
    date: subDays(today, 5).toISOString(),
    amount: 250,
    category: 'Utilities',
    type: 'Expense',
    description: 'Electric Bill'
  },
  {
    id: uuidv4(),
    date: subDays(today, 6).toISOString(),
    amount: 80,
    category: 'Entertainment',
    type: 'Expense',
    description: 'Netflix & Spotify'
  },
  {
    id: uuidv4(),
    date: subDays(today, 10).toISOString(),
    amount: 300,
    category: 'Freelance',
    type: 'Income',
    description: 'Client Project'
  },
  {
    id: uuidv4(),
    date: subDays(today, 12).toISOString(),
    amount: 45.99,
    category: 'Food',
    type: 'Expense',
    description: 'Restaurant'
  },
  {
    id: uuidv4(),
    date: subDays(today, 15).toISOString(),
    amount: 110,
    category: 'Shopping',
    type: 'Expense',
    description: 'Clothing'
  },
  // Previous Month Data for Comparison
  {
    id: uuidv4(),
    date: subDays(today, 32).toISOString(),
    amount: 1500,
    category: 'Salary',
    type: 'Income',
    description: 'Tech Corp Payroll (Last Month)'
  },
  {
    id: uuidv4(),
    date: subDays(today, 35).toISOString(),
    amount: 400,
    category: 'Rent',
    type: 'Expense',
    description: 'Monthly Rent'
  },
  {
    id: uuidv4(),
    date: subDays(today, 38).toISOString(),
    amount: 80,
    category: 'Food',
    type: 'Expense',
    description: 'Grocery Stockup'
  },
  {
    id: uuidv4(),
    date: subDays(today, 40).toISOString(),
    amount: 200,
    category: 'Other',
    type: 'Expense',
    description: 'Medical Checkup'
  },
  {
    id: uuidv4(),
    date: subDays(today, 45).toISOString(),
    amount: 500,
    category: 'Freelance',
    type: 'Income',
    description: 'Old Project Payout'
  }
];
