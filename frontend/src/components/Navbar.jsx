
import { Bell, UserCircle } from 'lucide-react';

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-welcome">
        <h2>Welcome Back!</h2>
        <p>Here's your financial overview.</p>
      </div>

      <div className="navbar-actions">
        <button
          className="notification-button"
          aria-label="Notifications"
        >
          <Bell size={22} />
        </button>

        <div className="profile-info">
          <UserCircle size={35} />
          <div>
            <h4>User</h4>
            <p>Personal Account</p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
