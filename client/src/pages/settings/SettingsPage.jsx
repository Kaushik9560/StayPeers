import React, { useState } from 'react';
import { Settings, Shield, BellRing, Eye, LogOut } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

export const SettingsPage = () => {
  const { currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState('Account'); // 'Account' | 'Privacy' | 'Notifications'

  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [profileVisible, setProfileVisible] = useState(true);

  const handleSave = (e) => {
    e.preventDefault();
    alert('Settings configurations updated successfully (mocked)!');
  };

  return (
    <div className="page-container animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', gap: '2rem' }}>
      
      {/* Left tabs selector */}
      <div 
        style={{ 
          width: '220px', 
          display: 'flex', 
          flexDirection: 'column', 
          gap: '0.25rem',
          flexShrink: 0
        }}
        className="chat-sidebar"
      >
        <h3 style={{ fontSize: '1.1rem', fontWeight: '800', margin: '0.5rem 0.5rem 1rem 0.5rem' }}>Settings</h3>
        
        {[
          { id: 'Account', label: 'Account Details', icon: Settings },
          { id: 'Privacy', label: 'Privacy & Visibility', icon: Shield },
          { id: 'Notifications', label: 'Notifications', icon: BellRing }
        ].map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`sidebar-nav-item ${activeTab === tab.id ? 'active' : ''}`}
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', width: '100%', border: 'none', textAlign: 'left' }}
            >
              <Icon size={16} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Right settings content pane */}
      <div style={{ flex: 1 }}>
        <div className="card">
          {activeTab === 'Account' && (
            <form onSubmit={handleSave}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: '700', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem' }}>
                Account Settings
              </h3>
              
              <Input
                label="Registered NSUT Email"
                value={currentUser.email}
                disabled
                required
              />

              <Input
                label="Community User Role"
                value={`${currentUser.role} (${currentUser.branch})`}
                disabled
                required
              />

              <Input
                label="Current Password"
                type="password"
                placeholder="••••••••"
              />

              <Input
                label="New Password"
                type="password"
                placeholder="Leave blank to keep current password"
              />

              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
                <Button type="submit" size="sm">Save General Details</Button>
              </div>
            </form>
          )}

          {activeTab === 'Privacy' && (
            <form onSubmit={handleSave}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: '700', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem' }}>
                Privacy & Visibility
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <input
                    type="checkbox"
                    id="visible-check"
                    checked={profileVisible}
                    onChange={(e) => setProfileVisible(e.target.checked)}
                    style={{ width: '18px', height: '18px', cursor: 'pointer', accentColor: 'var(--primary)' }}
                  />
                  <div>
                    <label htmlFor="visible-check" style={{ fontSize: '0.9rem', fontWeight: '600', color: 'var(--text-primary)', cursor: 'pointer' }}>
                      Show profile in directories search
                    </label>
                    <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      Allows juniors or classmates to discover your profile card in the directory listing.
                    </span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <input
                    type="checkbox"
                    id="search-index-check"
                    defaultChecked
                    style={{ width: '18px', height: '18px', cursor: 'pointer', accentColor: 'var(--primary)' }}
                  />
                  <div>
                    <label htmlFor="search-index-check" style={{ fontSize: '0.9rem', fontWeight: '600', color: 'var(--text-primary)', cursor: 'pointer' }}>
                      Allow anonymous users to view profile
                    </label>
                    <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      Restricts non-logged or unverified campus members from viewing your mentorship details.
                    </span>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
                <Button type="submit" size="sm">Save Privacy Configurations</Button>
              </div>
            </form>
          )}

          {activeTab === 'Notifications' && (
            <form onSubmit={handleSave}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: '700', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem' }}>
                Notification Preferences
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <input
                    type="checkbox"
                    id="email-notif-check"
                    checked={emailNotifications}
                    onChange={(e) => setEmailNotifications(e.target.checked)}
                    style={{ width: '18px', height: '18px', cursor: 'pointer', accentColor: 'var(--primary)' }}
                  />
                  <div>
                    <label htmlFor="email-notif-check" style={{ fontSize: '0.9rem', fontWeight: '600', color: 'var(--text-primary)', cursor: 'pointer' }}>
                      Receive email updates
                    </label>
                    <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      We will forward slot request notices and job listings details to your registered webmail address.
                    </span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <input
                    type="checkbox"
                    id="push-notif-check"
                    checked={pushNotifications}
                    onChange={(e) => setPushNotifications(e.target.checked)}
                    style={{ width: '18px', height: '18px', cursor: 'pointer', accentColor: 'var(--primary)' }}
                  />
                  <div>
                    <label htmlFor="push-notif-check" style={{ fontSize: '0.9rem', fontWeight: '600', color: 'var(--text-primary)', cursor: 'pointer' }}>
                      Show browser push notifications
                    </label>
                    <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      Alert immediately when a peer messages you or accepts your mentorship application.
                    </span>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
                <Button type="submit" size="sm">Save Alert Settings</Button>
              </div>
            </form>
          )}
        </div>
      </div>
      
      <style>{`
        @media (max-width: 768px) {
          .chat-sidebar {
            width: 100% !important;
            flex-direction: row !important;
            overflow-x: auto !important;
            margin-bottom: 1rem !important;
          }
          .page-container {
            flex-direction: column !important;
          }
        }
      `}</style>
    </div>
  );
};

export default SettingsPage;
