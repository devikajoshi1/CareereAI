import "./Sidebar.css";
import {NavLink} from 'react-router-dom';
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

function Sidebar() {
  const menuItems = [
    { icon: LayoutDashboard, name: 'Dashboard' },
    { icon: FileText, name: 'Resume Analyzer' },
    { icon: Search, name: 'Job Matcher' },
    { icon: Sparkles, name: 'Skills Detector' },
    { icon: MessageSquare, name: 'Interview Preparation' },
    { icon: Mic, name: 'Mock Interview' },
    { icon: BriefcaseBusiness, name: 'Career Suggestions' },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <h2>Career<span>AI</span></h2>
      </div>

      <p className="menu-heading">MAIN MENU</p>

      <nav className="sidebar-menu">
        {menuItems.map((item, index) => {
          const Icon = item.icon;

          return (
           <NavLink
            key={item.name}
            to={
                item.name === 'Dashboard' ? '/' : `${item.name
                                                        .toLocaleLowerCase().replaceAll(' ','-')}`
            }
           >
            <Icon size={20} strokeWidth={1.8}/>
            {item.name}
           </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <button className="menu-item">
          <UserRound size={20} strokeWidth={1.8} />
          My Profile
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;