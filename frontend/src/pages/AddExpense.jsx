
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useExpenses } from '../context/ExpenseContext';

function AddExpense() {
  const navigate = useNavigate();
  const { addExpense } = useExpenses();

  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('expense');
  const [category, setCategory] = useState('Food');
  const [date, setDate] = useState(
    new Date().toISOString().split('T')[0]
  );

  const expenseCategories = [
    'Food',
    'Shopping',
    'Travel',
    'Bills',
    'Entertainment',
    'Healthcare',
    'Other'
  ];

  const incomeCategories = [
    'Salary',
    'Freelance',
    'Business',
    'Investment',
    'Gift',
    'Other'
  ];

  const categories =
    type === 'income' ? incomeCategories : expenseCategories;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || Number(amount) <= 0) {
      alert('Please enter valid transaction details');
      return;
    }

    addExpense({
      title: title.trim(),
      amount: Number(amount),
      category,
      date,
      type
    });

    alert(
      `${type === 'income' ? 'Income' : 'Expense'} saved successfully!`
    );

    navigate('/dashboard');
  };

  return (
    <div className="dashboard">
      <div className="form-card">
        <h1>Add Transaction</h1>
        <p>Record your income or expenses.</p>

        <form onSubmit={handleSubmit}>

          <label>Transaction Type</label>
          <select
            value={type}
            onChange={(e) => {
              setType(e.target.value);
              setCategory(
                e.target.value === 'income' ? 'Salary' : 'Food'
              );
            }}
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>

          <label>Title</label>
          <input
            type="text"
            placeholder="e.g. Monthly Salary"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <label>Amount (₹)</label>
          <input
            type="number"
            placeholder="Enter amount"
            min="0.01"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />

          <label>Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <label>Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />

          <button type="submit" className="primary-button">
            Save Transaction
          </button>

          <Link to="/dashboard" className="cancel-link">
            Cancel
          </Link>

        </form>
      </div>
    </div>
  );
}

export default AddExpense;


