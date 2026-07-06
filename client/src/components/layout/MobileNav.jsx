import React from 'react';
import { NavLink } from 'react-router-dom';
import { Rss, Compass, GraduationCap, Megaphone, User } from 'lucide-react';

export const MobileNav = () => {
  const mobileItems = [
    { label: 'Feed', path: '/feed', icon: Rss },
    { label: 'Explore', path: '/explore', icon: Compass },
    { label: 'Mentors', path: '/mentorship', icon: GraduationCap },
    { label: 'Notices', path: '/notices', icon: Megaphone },
    { label: 'Profile', path: '/profile', icon: User }
  ];

  return (
    <nav className="mobile-nav">
      {mobileItems.map((item, idx) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={idx}
            to={item.path}
            className={({ isActive }) => 
              `mobile-nav-item ${isActive ? 'active' : ''}`
            }
            style={{ textDecoration: 'none' }}
          >
            <Icon size={20} strokeWidth={2} />
            <span>{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
};

export default MobileNav;
