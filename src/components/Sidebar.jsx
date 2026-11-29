import {
  LayoutDashboard,
  FileText,
  Search,
  Sparkles,
  MessageSquare,
  Mic,
  BriefcaseBusiness,
  UserRound,
} from 'lucide-react';

import { NavLink } from 'react-router-dom';
import './Sidebar.css';

function Sidebar() {
  const menuItems = [
    { icon: LayoutDashboard, name: 'Dashboard', path: '/' },
    { icon: FileText, name: 'Resume Analyzer', path: '/resume-analyzer' },
    { icon: Search, name: 'Job Matcher', path: '/job-matcher' },
    { icon: Sparkles, name: 'Skills Detector', path: '/skills-detector' },
    { icon: MessageSquare, name: 'Interview Preparation', path: '/interview-preparation' },
    { icon: Mic, name: 'Mock Interview', path: '/mock-interview' },
    { icon: BriefcaseBusiness, name: 'Career Suggestions', path: '/career-suggestions' },
  ];

  return (
    <aside className="sidebar">

      <div className="sidebar-logo">
        <h2>Career<span>AI</span></h2>
        <p>Your AI Career Companion</p>
      </div>

      <p className="menu-heading">MAIN MENU</p>

      <nav className="sidebar-menu">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `menu-item ${isActive ? 'active' : ''}`
              }
            >
              <Icon size={19} strokeWidth={1.8} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <NavLink
          to="/profile"
          className={({ isActive }) =>
            `menu-item ${isActive ? 'active' : ''}`
          }
        >
          <UserRound size={19} strokeWidth={1.8} />
          <span>My Profile</span>
        </NavLink>
      </div>

    </aside>
  );
}

export default Sidebar;