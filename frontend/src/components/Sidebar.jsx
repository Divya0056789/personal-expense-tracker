
import { NavLink, useNavigate } from 'react-router-dom';

import {
  LayoutDashboard,
  Receipt,
  PlusCircle,
  Wallet,
  LogOut
} from 'lucide-react';

function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/login');
  };

  return (
    <aside className="sidebar">

      {/* Logo */}
      <div className="sidebar-logo">
        <Wallet size={30} />
        <h2>ExpenseTrack</h2>
      </div>

      {/* Menu Heading */}
      <p className="menu-heading">MENU</p>

      {/* Navigation Links */}
      <nav className="sidebar-menu">

        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            isActive ? 'sidebar-link active' : 'sidebar-link'
          }
        >
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink
          to="/expenses"
          className={({ isActive }) =>
            isActive ? 'sidebar-link active' : 'sidebar-link'
          }
        >
          <Receipt size={20} />
          <span>Transactions</span>
        </NavLink>

        <NavLink
          to="/add-expense"
          className={({ isActive }) =>
            isActive ? 'sidebar-link active' : 'sidebar-link'
          }
        >
          <PlusCircle size={20} />
          <span>Add Expense</span>
        </NavLink>

      </nav>

      {/* Logout */}
      <div className="sidebar-bottom">
        <button
          className="logout-button"
          onClick={handleLogout}
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>

    </aside>
  );
}

export default Sidebar;
