
import { useState } from 'react';
import { Link } from 'react-router-dom';

import {
  Plus,
  Receipt,
  Wallet,
  Pencil,
  Trash2,
  X,
  Download,
  Calendar,
  RotateCcw
} from 'lucide-react';

import { useExpenses } from '../context/ExpenseContext';

function Expenses() {
  const { expenses = [], updateExpense, deleteExpense } = useExpenses();

  // Edit states
  const [editingId, setEditingId] = useState(null);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState('');

  // Search and filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // Format date
  const formatDate = (value) => {
    const parsedDate = new Date(value);

    if (Number.isNaN(parsedDate.getTime())) {
      return 'Date unavailable';
    }

    return parsedDate.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  // Start editing
  const startEditing = (item) => {
    setEditingId(item._id);
    setTitle(item.title);
    setAmount(String(item.amount));
    setCategory(item.category);
    setDate(new Date(item.date).toISOString().slice(0, 10));
  };

  // Cancel editing
  const cancelEditing = () => {
    setEditingId(null);
    setTitle('');
    setAmount('');
    setCategory('');
    setDate('');
  };

  // Update transaction
  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!title.trim() || Number(amount) <= 0 || !date) {
      alert('Please enter valid transaction details.');
      return;
    }

    try {
      await updateExpense(editingId, {
        title: title.trim(),
        amount: Number(amount),
        category,
        date
      });

      alert('Transaction updated successfully!');
      cancelEditing();
    } catch (error) {
      alert(error.message || 'Failed to update transaction.');
    }
  };

  // Delete transaction
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this transaction?'
    );

    if (confirmed) {
      try {
        await deleteExpense(id);
        alert('Transaction deleted successfully!');
      } catch (error) {
        alert(error.message || 'Failed to delete transaction.');
      }
    }
  };

  // Clear all filters
  const clearFilters = () => {
    setSearchTerm('');
    setTypeFilter('all');
    setCategoryFilter('all');
    setStartDate('');
    setEndDate('');
  };

  // Filter transactions
  const filteredExpenses = expenses.filter((item) => {
    const matchesSearch = (item.title || '')
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesType =
      typeFilter === 'all' || item.type === typeFilter;

    const matchesCategory =
      categoryFilter === 'all' || item.category === categoryFilter;

    const transactionDate = new Date(item.date);
    const dateValue = Number.isNaN(transactionDate.getTime())
      ? ''
      : transactionDate.toISOString().slice(0, 10);

    const matchesStartDate =
      !startDate || (dateValue && dateValue >= startDate);

    const matchesEndDate =
      !endDate || (dateValue && dateValue <= endDate);

    return (
      matchesSearch &&
      matchesType &&
      matchesCategory &&
      matchesStartDate &&
      matchesEndDate
    );
  });

  // Available categories
  const categories = [
    ...new Set(expenses.map((item) => item.category).filter(Boolean))
  ];

  // Export filtered transactions to CSV
  const handleExportCSV = () => {
    if (filteredExpenses.length === 0) {
      alert('No transactions available to export.');
      return;
    }

    const headers = ['Title', 'Amount', 'Type', 'Category', 'Date'];

    const rows = filteredExpenses.map((item) => [
      item.title,
      item.amount,
      item.type,
      item.category,
      formatDate(item.date)
    ]);

    const csvContent = [headers, ...rows]
      .map((row) =>
        row
          .map((value) =>
            `"${String(value ?? '').replace(/"/g, '""')}"`
          )
          .join(',')
      )
      .join('\r\n');

    const blob = new Blob(
      ['\uFEFF' + csvContent],
      { type: 'text/csv;charset=utf-8;' }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = 'ExpenseTrack-Transactions.csv';

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="dashboard">

      {/* Page Header */}
      <div className="dashboard-header">
        <div>
          <h1>Transactions</h1>
          <p>Manage and track your daily transactions.</p>
        </div>

        <div className="header-actions">
          <button
            type="button"
            className="export-button"
            onClick={handleExportCSV}
            disabled={filteredExpenses.length === 0}
          >
            <Download size={18} />
            Export CSV
          </button>

          <Link to="/add-expense" className="primary-button">
            <Plus size={18} />
            Add Transaction
          </Link>
        </div>
      </div>

      <div className="transaction-card">

        {/* Search and Filters */}
        <div className="transaction-filters">

          <input
            type="text"
            placeholder="Search transactions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
          >
            <option value="all">All Transactions</option>
            <option value="income">Income</option>
            <option value="expense">Expenses</option>
          </select>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="all">All Categories</option>

            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>

          <div>
            <label>
              <Calendar size={15} /> Start Date
            </label>
            <input
              type="date"
              value={startDate}
              max={endDate || undefined}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>

          <div>
            <label>
              <Calendar size={15} /> End Date
            </label>
            <input
              type="date"
              value={endDate}
              min={startDate || undefined}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>

          <button
            type="button"
            className="export-button"
            onClick={clearFilters}
          >
            <RotateCcw size={16} />
            Clear Filters
          </button>

        </div>

        {/* Transaction Heading */}
        <div className="transaction-heading">
          <div>
            <h2>Transaction History</h2>
            <p>Your saved transactions</p>
          </div>

          <span>{filteredExpenses.length} Transactions</span>
        </div>

        {/* Edit Form */}
        {editingId !== null && (
          <form
            className="edit-transaction-form"
            onSubmit={handleUpdate}
          >
            <div className="edit-heading">
              <h3>Edit Transaction</h3>

              <button type="button" onClick={cancelEditing}>
                <X size={20} />
              </button>
            </div>

            <label>Title</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            <label>Amount (₹)</label>
            <input
              type="number"
              min="0.01"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />

            <label>Category</label>
            <input
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            />

            <label>Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />

            <button type="submit" className="primary-button">
              Update Transaction
            </button>
          </form>
        )}

        {/* Transaction List */}
        {expenses.length === 0 ? (
          <div className="empty-transactions">
            <Wallet size={40} />
            <h3>No transactions yet</h3>
            <p>Add your first transaction to see it here.</p>

            <Link to="/add-expense" className="primary-button">
              Add Your First Transaction
            </Link>
          </div>
        ) : filteredExpenses.length === 0 ? (
          <div className="empty-transactions">
            <Receipt size={40} />
            <h3>No matching transactions</h3>
            <p>Try changing your search or filters.</p>
          </div>
        ) : (
          filteredExpenses.map((item) => (
            <div className="transaction-row" key={item._id}>
              <div
                className={`transaction-icon ${
                  item.type === 'income' ? 'income-bg' : ''
                }`}
              >
                <Receipt size={20} />
              </div>

              <div className="transaction-details">
                <h4>{item.title}</h4>
                <p>
                  {item.category} • {formatDate(item.date)}
                </p>
              </div>

              <strong
                className={
                  item.type === 'income' ? 'income' : 'expense'
                }
              >
                {item.type === 'income' ? '+ ' : '- '}
                ₹{Number(item.amount).toLocaleString('en-IN')}
              </strong>

              <button
                type="button"
                className="transaction-action"
                onClick={() => startEditing(item)}
                title="Edit transaction"
              >
                <Pencil size={17} />
              </button>

              <button
                type="button"
                className="transaction-action delete-action"
                onClick={() => handleDelete(item._id)}
                title="Delete transaction"
              >
                <Trash2 size={17} />
              </button>
            </div>
          ))
        )}

      </div>
    </div>
  );
}

export default Expenses;
