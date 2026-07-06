import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Heart, MessageCircle, GraduationCap, HelpCircle, Briefcase, Trash2, Check } from 'lucide-react';
import { useAppState } from '../../app/providers';
import Avatar from '../../components/common/Avatar';
import EmptyState from '../../components/common/EmptyState';
import Button from '../../components/common/Button';

export const NotificationsPage = () => {
  const { notifications, markNotificationRead, clearAllNotifications } = useAppState();
  const navigate = useNavigate();

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'Like':
        return (
          <div style={{ backgroundColor: 'var(--danger-light)', color: 'var(--danger)', width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Heart size={14} fill="var(--danger)" />
          </div>
        );
      case 'Comment':
        return (
          <div style={{ backgroundColor: 'var(--info-light)', color: 'var(--info)', width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <MessageCircle size={14} />
          </div>
        );
      case 'Mentorship':
        return (
          <div style={{ backgroundColor: 'var(--primary-light)', color: 'var(--primary)', width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <GraduationCap size={14} />
          </div>
        );
      case 'LostFound':
        return (
          <div style={{ backgroundColor: 'var(--warning-light)', color: 'var(--warning)', width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <HelpCircle size={14} />
          </div>
        );
      case 'Opportunity':
      default:
        return (
          <div style={{ backgroundColor: 'var(--success-light)', color: 'var(--success)', width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Briefcase size={14} />
          </div>
        );
    }
  };

  const handleNotificationClick = (notif) => {
    markNotificationRead(notif.id);

    // Route dynamically based on category
    if (notif.type === 'Like' || notif.type === 'Comment') {
      navigate('/feed');
    } else if (notif.type === 'Mentorship') {
      navigate('/mentorship/requests');
    } else if (notif.type === 'LostFound') {
      navigate('/lost-found');
    } else {
      navigate('/feed');
    }
  };

  return (
    <div className="page-container animate-fade-in" style={{ flexDirection: 'column', maxWidth: '750px', margin: '0 auto' }}>
      
      {/* Header bar */}
      <div className="flex justify-between align-center" style={{ marginBottom: '2rem' }}>
        <div className="flex align-center gap-2">
          <Bell size={20} style={{ color: 'var(--primary)' }} />
          <h2 style={{ fontSize: '1.35rem', fontWeight: '800', letterSpacing: '-0.02em' }}>Notifications</h2>
        </div>
        
        {notifications.length > 0 && (
          <button 
            onClick={clearAllNotifications}
            className="btn btn-outline btn-sm"
            style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--danger)', borderColor: 'var(--danger-light)' }}
          >
            <Trash2 size={14} />
            <span>Clear All</span>
          </button>
        )}
      </div>

      {/* Notifications list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {notifications.length === 0 ? (
          <EmptyState
            icon={Bell}
            title="Inbox is clean"
            description="You don't have any notifications right now. Activity reports regarding your posts, claims, or slot accepts will display here."
          />
        ) : (
          notifications.map((notif) => (
            <div
              key={notif.id}
              onClick={() => handleNotificationClick(notif)}
              className="card card-hover"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                cursor: 'pointer',
                padding: '1rem 1.25rem',
                backgroundColor: notif.unread ? 'rgba(79, 70, 229, 0.02)' : 'white',
                borderLeft: notif.unread ? '3px solid var(--primary)' : '1px solid var(--border-light)'
              }}
            >
              {/* Type Icon */}
              {getNotificationIcon(notif.type)}

              {/* Sender profile */}
              {notif.user.avatar ? (
                <Avatar src={notif.user.avatar} name={notif.user.name} size="sm" />
              ) : null}

              {/* Notification body details */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <span style={{ fontSize: '0.875rem', color: 'var(--text-primary)' }}>
                  <strong>{notif.user.name}</strong> {notif.text}
                </span>
                <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                  {notif.time}
                </span>
              </div>

              {/* Action checklist icon */}
              {notif.unread && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    markNotificationRead(notif.id);
                  }}
                  className="topbar-icon-button"
                  style={{ width: '28px', height: '28px' }}
                  title="Mark read"
                >
                  <Check size={14} />
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default NotificationsPage;
