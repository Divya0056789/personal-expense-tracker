
import { createContext, useContext, useEffect, useState } from 'react';

const ExpenseContext = createContext();

const API_URL = 'http://localhost:5000/api/expenses';

const LEGACY_KEY = 'expenses';
const MIGRATED_KEY = 'expenseTrackMigratedIds';

export function ExpenseProvider({ children }) {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const getToken = () => localStorage.getItem('token');

  // Migrate old localStorage transactions into MongoDB
  const migrateOldExpenses = async () => {
    const oldData = localStorage.getItem(LEGACY_KEY);

    if (!oldData) {
      return;
    }

    const token = getToken();

    if (!token) {
      throw new Error('Please log in before migrating transactions.');
    }

    const oldExpenses = JSON.parse(oldData);

    if (!Array.isArray(oldExpenses)) {
      throw new Error('Old transaction data is not in the expected format.');
    }

    const migratedIds = JSON.parse(
      localStorage.getItem(MIGRATED_KEY) || '[]'
    );

    for (const item of oldExpenses) {
      // Skip transactions already confirmed as migrated
      if (migratedIds.includes(item.id)) {
        continue;
      }

      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          title: item.title,
          amount: Number(item.amount),
          type: item.type,
          category: item.category,
          date: item.date
        })
      });

      const data = await response.json();

      if (!response.ok || !data.expense) {
        throw new Error(
          data.message || `Failed to migrate ${item.title}`
        );
      }

      // Record each successful migration immediately
      migratedIds.push(item.id);

      localStorage.setItem(
        MIGRATED_KEY,
        JSON.stringify(migratedIds)
      );
    }

    // Remove old data only after every transaction is migrated
    localStorage.removeItem(LEGACY_KEY);
    localStorage.removeItem(MIGRATED_KEY);

    console.log('Old transactions migrated successfully!');
  };

  // Fetch expenses from MongoDB
  const fetchExpenses = async () => {
    try {
      const token = getToken();

      if (!token) {
        setExpenses([]);
        setError('Please log in first.');
        return;
      }

      const response = await fetch(API_URL, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch expenses');
      }

      setExpenses(data.expenses || []);
      setError('');

    } catch (err) {
      setError(err.message);
      console.error('Fetch expenses error:', err);
    } finally {
      setLoading(false);
    }
  };

  // Migrate old data first, then fetch MongoDB expenses
  useEffect(() => {
    const initializeExpenses = async () => {
      try {
        await migrateOldExpenses();
      } catch (err) {
        setError(err.message);
        console.error('Migration error:', err);
      }

      await fetchExpenses();
    };

    initializeExpenses();
  }, []);

  // Add expense
  const addExpense = async (expense) => {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify(expense)
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Failed to add expense');
    }

    setExpenses((prev) => [data.expense, ...prev]);

    return data.expense;
  };

  // Update expense
  const updateExpense = async (id, updatedDetails) => {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify(updatedDetails)
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Failed to update expense');
    }

    setExpenses((prev) =>
      prev.map((item) =>
        item._id === id ? data.expense : item
      )
    );

    return data.expense;
  };

  // Delete expense
  const deleteExpense = async (id) => {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Failed to delete expense');
    }

    setExpenses((prev) =>
      prev.filter((item) => item._id !== id)
    );

    return data;
  };

  return (
    <ExpenseContext.Provider
      value={{
        expenses,
        addExpense,
        updateExpense,
        deleteExpense,
        loading,
        error,
        fetchExpenses
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
}

export function useExpenses() {
  return useContext(ExpenseContext);
}
