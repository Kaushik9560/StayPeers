import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, User, ShieldAlert } from 'lucide-react';
import { useAppState } from '../../app/providers';
import Badge from '../../components/common/Badge';
import EmptyState from '../../components/common/EmptyState';
import Button from '../../components/common/Button';

export const NoticeDetailsPage = () => {
  const { id } = useParams();
  const { notices } = useAppState();
  const navigate = useNavigate();

  const notice = notices.find(n => n.id === id);

  if (!notice) {
    return (
      <div className="page-container">
        <EmptyState
          icon={ShieldAlert}
          title="Notice not found"
          description="The announcement circular you are trying to read does not exist or has been deleted from the server."
          action={<Button onClick={() => navigate('/notices')}>Back to Notices</Button>}
        />
      </div>
    );
  }

  return (
    <div className="page-container animate-fade-in" style={{ flexDirection: 'column', maxWidth: '750px', margin: '0 auto' }}>
      {/* Back button */}
      <div className="flex align-center gap-3" style={{ marginBottom: '1.5rem' }}>
        <button 
          onClick={() => navigate('/notices')}
          className="topbar-icon-button"
          style={{ width: '32px', height: '32px' }}
        >
          <ArrowLeft size={18} />
        </button>
        <span style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-secondary)' }}>
          Back to Notice Board
        </span>
      </div>

      {/* Main Notice details Card */}
      <div className="card">
        {/* Notice Meta header */}
        <div 
          className="flex justify-between align-center" 
          style={{ 
            paddingBottom: '1rem', 
            borderBottom: '1px solid var(--border-light)',
            marginBottom: '1.25rem',
            flexWrap: 'wrap',
            gap: '0.5rem'
          }}
        >
          <div className="flex align-center gap-2">
            <Badge label={notice.category} type="student" style={{ backgroundColor: 'var(--primary-light)', color: 'var(--primary)' }} />
            <Badge label={notice.priority} type={`priority-${notice.priority}`} />
          </div>
          
          <div className="flex align-center gap-1" style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
            <Calendar size={14} />
            <span>Published: {notice.date}</span>
          </div>
        </div>

        {/* Title */}
        <h1 style={{ fontSize: '1.45rem', fontWeight: '800', lineHeight: '1.3', marginBottom: '1.25rem', color: 'var(--text-primary)' }}>
          {notice.title}
        </h1>

        {/* Publisher info card */}
        <div 
          className="flex align-center gap-2" 
          style={{ 
            backgroundColor: 'var(--bg-app)', 
            padding: '0.75rem 1rem', 
            borderRadius: 'var(--radius-md)',
            marginBottom: '1.5rem',
            border: '1px solid var(--border-light)'
          }}
        >
          <User size={16} style={{ color: 'var(--text-secondary)' }} />
          <div style={{ fontSize: '0.8rem' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Circular issued by:</span>{' '}
            <strong style={{ color: 'var(--text-primary)' }}>{notice.postedBy}</strong>
          </div>
        </div>

        {/* Notice description body */}
        <div style={{ fontSize: '0.95rem', color: 'var(--text-primary)', lineHeight: '1.7', whiteSpace: 'pre-wrap' }}>
          {notice.content}
        </div>
      </div>
    </div>
  );
};

export default NoticeDetailsPage;
