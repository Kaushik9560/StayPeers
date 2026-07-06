import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Search, Bell, MessageSquare, User, LogOut, Settings as SettingsIcon } from 'lucide-react';
import { useAppState } from '../../app/providers';
import Avatar from '../common/Avatar';
import Dropdown from '../common/Dropdown';

export const Topbar = () => {
  const { currentUser, notifications, logout } = useAppState();
  const navigate = useNavigate();

  const unreadNotifs = notifications.filter(n => n.unread).length;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const profileMenuItems = [
    { label: 'My Profile', icon: User,         onClick: () => navigate('/profile')  },
    { label: 'Settings',   icon: SettingsIcon, onClick: () => navigate('/settings') },
    { label: 'Logout',     icon: LogOut,        onClick: handleLogout                },
  ];

  return (
    <header className="topbar">
      {/* Search */}
      <div className="topbar-search-wrap">
        <Search className="topbar-search-icon" size={15} />
        <input
          type="text"
          placeholder="Search campus peers, posts..."
          className="topbar-search-input"
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              navigate(`/explore?q=${encodeURIComponent(e.target.value)}`);
            }
          }}
        />
      </div>

      {/* Right actions */}
      <div className="topbar-actions">
        <button
          onClick={() => navigate('/messages')}
          className="topbar-icon-btn"
          title="Messages"
        >
          <MessageSquare size={18} strokeWidth={2} />
        </button>

        <button
          onClick={() => navigate('/notifications')}
          className="topbar-icon-btn"
          title="Notifications"
          style={{ position: 'relative' }}
        >
          <Bell size={18} strokeWidth={2} />
          {unreadNotifs > 0 && (
            <span className="topbar-badge">{unreadNotifs}</span>
          )}
        </button>

        {currentUser && (
          <Dropdown
            trigger={
              <button style={{ border: 'none', background: 'none', display: 'flex', padding: 0, cursor: 'pointer' }}>
                <Avatar src={currentUser.avatar} name={currentUser.name} size="sm" />
              </button>
            }
            items={profileMenuItems}
          />
        )}
      </div>
    </header>
  );
};

export default Topbar;
