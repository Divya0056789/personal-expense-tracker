
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';

import { ExpenseProvider } from './context/ExpenseContext';

import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Expenses from './pages/Expenses';
import AddExpense from './pages/AddExpense';

import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';

// Main Layout
function MainLayout() {
  return (
    <div className="main-layout">
      <Sidebar />

      <div className="main-content">
        <Navbar />
        <Outlet />
      </div>
    </div>
  );
}

// App Component
function App() {
  return (
    <ExpenseProvider>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />

          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route element={<MainLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/expenses" element={<Expenses />} />
            <Route path="/add-expense" element={<AddExpense />} />
          </Route>

          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
    </ExpenseProvider>
  );
}

export default App;
