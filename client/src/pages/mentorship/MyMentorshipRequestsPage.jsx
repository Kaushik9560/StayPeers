import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, MessageSquare, CheckCircle, HelpCircle } from 'lucide-react';
import { useAppState } from '../../app/providers';
import Avatar from '../../components/common/Avatar';
import Badge from '../../components/common/Badge';
import EmptyState from '../../components/common/EmptyState';
import Button from '../../components/common/Button';
import { MOCK_MENTORS } from '../../utils/mockData';

export const MyMentorshipRequestsPage = () => {
  const { mentorshipRequests } = useAppState();
  const navigate = useNavigate();

  // Helper to retrieve mentor user profile details based on request mentor id
  const getMentorDetails = (req) => {
    // If request has detailed nested mentor object
    if (req.mentor.user) return req.mentor;
    
    // Otherwise look up in mock mentors database
    const found = MOCK_MENTORS.find(m => m.id === req.mentor.id);
    return found || MOCK_MENTORS[0];
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Accepted':
        return <CheckCircle size={16} style={{ color: 'var(--success)' }} />;
      case 'Completed':
        return <CheckCircle size={16} style={{ color: 'var(--text-muted)' }} />;
      case 'Pending':
      default:
        return <Clock size={16} style={{ color: 'var(--warning)' }} />;
    }
  };

  return (
    <div className="page-container animate-fade-in" style={{ flexDirection: 'column', maxWidth: '800px' }}>
      {/* Header toolbar */}
      <div className="flex align-center gap-3" style={{ marginBottom: '2rem' }}>
        <button 
          onClick={() => navigate('/mentorship')}
          className="topbar-icon-button"
          style={{ width: '32px', height: '32px' }}
        >
          <ArrowLeft size={18} />
        </button>
        <h2 style={{ fontSize: '1.35rem', fontWeight: '800', letterSpacing: '-0.02em' }}>
          My Mentorship Requests
        </h2>
      </div>

      {/* Requests stream */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {mentorshipRequests.length === 0 ? (
          <EmptyState
            icon={HelpCircle}
            title="No mentorship applications logged"
            description="You haven't requested scheduling slots with any alumni. Head back to the discovery grid to submit your first inquiry!"
            action={<Button onClick={() => navigate('/mentorship')}>Browse Mentors</Button>}
          />
        ) : (
          mentorshipRequests.map((req) => {
            const mentor = getMentorDetails(req);
            return (
              <div key={req.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {/* Header row */}
                <div className="flex justify-between" style={{ alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                  <div className="flex gap-3" style={{ cursor: 'pointer' }} onClick={() => navigate(`/profile/${mentor.user.id}`)}>
                    <Avatar src={mentor.user.avatar} name={mentor.user.name} size="md" />
                    <div>
                      <div className="flex align-center gap-2">
                        <span style={{ fontWeight: '700', fontSize: '0.95rem' }}>{mentor.user.name}</span>
                        <Badge label={mentor.user.role} type={mentor.user.role} />
                      </div>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                        {mentor.user.designation} at {mentor.user.company}
                      </span>
                    </div>
                  </div>

                  <div className="flex align-center gap-2" style={{ backgroundColor: 'var(--bg-input)', padding: '0.4rem 0.8rem', borderRadius: 'var(--radius-md)' }}>
                    {getStatusIcon(req.status)}
                    <span style={{ fontSize: '0.8rem', fontWeight: '600', textTransform: 'capitalize' }}>
                      {req.status}
                    </span>
                  </div>
                </div>

                {/* Content details */}
                <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <div style={{ fontSize: '0.85rem' }}>
                    <span style={{ color: 'var(--text-secondary)', fontWeight: '600' }}>Topic:</span>{' '}
                    <span style={{ fontWeight: '700', color: 'var(--text-primary)' }}>{req.topic}</span>
                  </div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', whiteSpace: 'pre-wrap', lineHeight: '1.5', backgroundColor: 'var(--bg-app)', padding: '0.75rem', borderRadius: 'var(--radius-md)' }}>
                    {req.message}
                  </p>
                </div>

                {/* Footer details */}
                <div className="flex justify-between align-center" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  <span>Requested Slot on: {req.date}</span>
                  {req.status === 'Accepted' && (
                    <button 
                      onClick={() => navigate('/messages?chat=u_1')}
                      className="btn btn-outline btn-sm"
                      style={{ fontSize: '0.75rem', height: '28px', padding: '0 0.5rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}
                    >
                      <MessageSquare size={12} />
                      <span>Chat with Mentor</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default MyMentorshipRequestsPage;
