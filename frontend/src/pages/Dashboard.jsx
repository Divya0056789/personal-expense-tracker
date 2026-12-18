
import { Link } from 'react-router-dom';

import {
  Wallet,
  TrendingUp,
  TrendingDown,
  Plus,
  Receipt,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell
} from 'recharts';

import { useExpenses } from '../context/ExpenseContext';

const COLORS = [
  '#6366f1',
  '#14b8a6',
  '#f59e0b',
  '#ec4899',
  '#8b5cf6',
  '#f97316',
  '#64748b'
];

function Dashboard() {
  const { expenses = [] } = useExpenses();

  // Safe date conversion
  const getDate = (date) => {
    if (!date) return null;

    const parsedDate = new Date(date);

    return Number.isNaN(parsedDate.getTime())
      ? null
      : parsedDate;
  };

  // Currency formatting
  const formatCurrency = (amount) =>
    '₹' + Number(amount || 0).toLocaleString('en-IN', {
      maximumFractionDigits: 2
    });

  // Total income
  const totalIncome = expenses
    .filter((item) => item.type === 'income')
    .reduce((total, item) => total + Number(item.amount || 0), 0);

  // Total expenses
  const totalExpenses = expenses
    .filter((item) => item.type === 'expense')
    .reduce((total, item) => total + Number(item.amount || 0), 0);

  // Total balance
  const totalBalance = totalIncome - totalExpenses;

  // Monthly income and expense chart
  const monthlyData = [];

  for (let i = 5; i >= 0; i--) {
    const date = new Date();
    date.setDate(1);
    date.setMonth(date.getMonth() - i);

    const month = date.getMonth();
    const year = date.getFullYear();

    const monthTransactions = expenses.filter((item) => {
      const transactionDate = getDate(item.date);

      return transactionDate &&
        transactionDate.getMonth() === month &&
        transactionDate.getFullYear() === year;
    });

    monthlyData.push({
      month: date.toLocaleDateString('en-IN', {
        month: 'short'
      }),

      income: monthTransactions
        .filter((item) => item.type === 'income')
        .reduce((sum, item) => sum + Number(item.amount || 0), 0),

      expenses: monthTransactions
        .filter((item) => item.type === 'expense')
        .reduce((sum, item) => sum + Number(item.amount || 0), 0)
    });
  }

  // Expense category chart
  const categoryTotals = {};

  expenses
    .filter((item) => item.type === 'expense')
    .forEach((item) => {
      const category = item.category || 'Other';

      categoryTotals[category] =
        (categoryTotals[category] || 0) +
        Number(item.amount || 0);
    });

  const categoryData = Object.entries(categoryTotals).map(
    ([name, value]) => ({
      name,
      value
    })
  );

  // Recent transactions
  const recentTransactions = [...expenses]
    .sort((a, b) => {
      const dateA = getDate(a.date)?.getTime() || 0;
      const dateB = getDate(b.date)?.getTime() || 0;

      return dateB - dateA;
    })
    .slice(0, 5);

  // Date formatting
  const formatDate = (date) => {
    const parsedDate = getDate(date);

    if (!parsedDate) return 'Date unavailable';

    return parsedDate.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <div className="dashboard">

      {/* Dashboard Header */}
      <div className="dashboard-header">
        <div>
          <h1>Dashboard Overview</h1>
          <p>Track your income and expenses in one place.</p>
        </div>

        <Link to="/add-expense" className="primary-button">
          <Plus size={18} />
          Add Transaction
        </Link>
      </div>

      {/* Summary Cards */}
      <div className="summary-grid">

        <div className="summary-card">
          <div className="summary-icon balance-icon">
            <Wallet size={23} />
          </div>

          <p>Total Balance</p>
          <h2>{formatCurrency(totalBalance)}</h2>
          <span>Income minus expenses</span>
        </div>

        <div className="summary-card">
          <div className="summary-icon income-icon">
            <TrendingUp size={23} />
          </div>

          <p>Total Income</p>
          <h2>{formatCurrency(totalIncome)}</h2>

          <span>
            <ArrowUpRight size={15} />
            Income received
          </span>
        </div>

        <div className="summary-card">
          <div className="summary-icon expense-icon">
            <TrendingDown size={23} />
          </div>

          <p>Total Expenses</p>
          <h2>{formatCurrency(totalExpenses)}</h2>

          <span>
            <ArrowDownRight size={15} />
            Money spent
          </span>
        </div>

      </div>

      {/* Charts */}
      <div className="charts-grid">

        {/* Monthly Chart */}
        <div className="chart-card">
          <h2>Monthly Income vs Expenses</h2>
          <p>Financial activity over the last six months</p>

          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />

                <Tooltip
                  formatter={(value) => formatCurrency(value)}
                />

                <Legend />

                <Bar
                  dataKey="income"
                  name="Income"
                  fill="#14b8a6"
                  radius={[5, 5, 0, 0]}
                />

                <Bar
                  dataKey="expenses"
                  name="Expenses"
                  fill="#f97316"
                  radius={[5, 5, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Chart */}
        <div className="chart-card">
          <h2>Expense by Category</h2>
          <p>Understand your spending distribution</p>

          {categoryData.length === 0 ? (
            <div className="chart-empty">
              <Receipt size={35} />
              <p>No expense data available yet.</p>
            </div>
          ) : (
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    label
                  >
                    {categoryData.map((item, index) => (
                      <Cell
                        key={item.name}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>

                  <Tooltip
                    formatter={(value) => formatCurrency(value)}
                  />

                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

      </div>

      {/* Recent Transactions */}
      <div className="transaction-card">

        <div className="transaction-heading">
          <div>
            <h2>Recent Transactions</h2>
            <p>Your latest financial activity</p>
          </div>

          <Link to="/expenses">View All</Link>
        </div>

        {recentTransactions.length === 0 ? (
          <div className="empty-transactions">
            <Receipt size={40} />
            <h3>No transactions yet</h3>
            <p>Add your first transaction to see it here.</p>
          </div>
        ) : (
          recentTransactions.map((item) => (
            <div
              className="transaction-row"
              key={item._id || item.id}
            >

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
                {formatCurrency(item.amount)}
              </strong>

            </div>
          ))
        )}

      </div>

    </div>
  );
}

export default Dashboard;

