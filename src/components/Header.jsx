import { useState } from 'react';
import {
  Search,
  ChevronDown,
} from 'lucide-react';

import { Link } from 'react-router-dom';

import './Header.css';

const searchItems = [
  { name: 'Dashboard', path: '/' },
  { name: 'Resume Analyzer', path: '/resume-analyzer' },
  { name: 'Job Matcher', path: '/job-matcher' },
  { name: 'Skills Detector', path: '/skills-detector' },
  {
    name: 'Interview Preparation',
    path: '/interview-preparation',
  },
  { name: 'Mock Interview', path: '/mock-interview' },
  {
    name: 'Career Suggestions',
    path: '/career-suggestions',
  },
  { name: 'My Profile', path: '/profile' },
];

function Header() {
  const [searchText, setSearchText] = useState('');

  const filteredItems = searchItems.filter((item) =>
    item.name.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <header className="top-header">

      {/* Search Bar */}
      <div className="header-search">
        <Search size={19} />

        <input
          type="text"
          placeholder="Search anything..."
          aria-label="Search CareerAI pages"
          value={searchText}
          onChange={(event) =>
            setSearchText(event.target.value)
          }
        />

        {searchText.trim() !== '' && (
          <div className="search-results">

            {filteredItems.length > 0 ? (
              filteredItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="search-result-item"
                  onClick={() => setSearchText('')}
                >
                  {item.name}
                </Link>
              ))
            ) : (
              <p className="no-search-results">
                No pages found
              </p>
            )}

          </div>
        )}
      </div>

      {/* Header Actions */}
      <div className="header-actions">

        <Link
          to="/profile"
          className="user-info"
          aria-label="Open My Profile"
        >
          <div className="user-avatar">
            D
          </div>

          <div className="user-details">
            <h4>Devika</h4>
            <p>Career Explorer</p>
          </div>

          <ChevronDown
            size={16}
            className="profile-arrow"
          />
        </Link>

      </div>

    </header>
  );
}

export default Header;