import {
  Search,
  Bell,
  ChevronDown,
} from 'lucide-react';

import './Header.css';

function Header() {
  return (
    <header className="top-header">

      {/* Search Bar */}
      <div className="header-search">
        <Search size={19} />

        <input
          type="text"
          placeholder="Search anything..."
          aria-label="Search"
        />
      </div>

      {/* Header Actions */}
      <div className="header-actions">

        <button
          className="notification-btn"
          aria-label="Notifications"
        >
          <Bell size={19} />
          <span className="notification-dot"></span>
        </button>

        <div className="user-info">

          <div className="user-avatar">
            D
          </div>

          <div className="user-details">
            <h4>Devika</h4>
            <p>Career Explorer</p>
          </div>

          <ChevronDown size={16} className="profile-arrow" />

        </div>

      </div>

    </header>
  );
}

export default Header;