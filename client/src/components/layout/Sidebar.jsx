import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  Rss,
  Compass,
  GraduationCap,
  Megaphone,
  Search,
  Briefcase,
  MessageSquare,
  Bell,
  Settings,
  LogOut
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import Avatar from '../common/Avatar';

const navItems = [
  { label: 'Home Feed',      path: '/feed',          icon: Rss          },
  { label: 'Explore',        path: '/explore',        icon: Compass      },
  { label: 'Mentorship',     path: '/mentorship',     icon: GraduationCap },
  { label: 'Notices',        path: '/notices',        icon: Megaphone    },
  { label: 'Lost & Found',   path: '/lost-found',     icon: Search       },
  { label: 'Opportunities',  path: '/opportunities',  icon: Briefcase    },
  { label: 'Messages',       path: '/messages',       icon: MessageSquare },
  { label: 'Notifications',  path: '/notifications',  icon: Bell         },
  { label: 'Settings',       path: '/settings',       icon: Settings     },
];

export const Sidebar = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="sidebar">
      {/* Brand */}
      <NavLink to="/feed" className="sidebar-brand">
        <div className="sidebar-brand-icon">S</div>
        <span className="sidebar-brand-name">StayPeers</span>
      </NavLink>

      {/* Nav Links */}
      <nav className="sidebar-nav">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `sidebar-link${isActive ? ' active' : ''}`
              }
            >
              <Icon size={18} strokeWidth={2} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Footer — user card + logout */}
      <div className="sidebar-footer">
        {currentUser && (
          <NavLink to="/profile" className="sidebar-user-card">
            <Avatar src={currentUser.avatar} name={currentUser.name} size="sm" />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="sidebar-user-name">{currentUser.name}</div>
              <div className="sidebar-user-role">{currentUser.role}</div>
            </div>
          </NavLink>
        )}
        <button
          onClick={handleLogout}
          className="sidebar-link"
          style={{ width: '100%', marginTop: '4px' }}
        >
          <LogOut size={18} strokeWidth={2} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
