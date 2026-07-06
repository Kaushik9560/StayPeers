import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Trophy, Star, ArrowRight, BellRing } from 'lucide-react';
import { useAppState } from '../../app/providers';
import Avatar from '../common/Avatar';
import Badge from '../common/Badge';

export const RightPanel = () => {
  const { notices, opportunities } = useAppState();
  const navigate = useNavigate();

  const trendingNotices = notices.slice(0, 2);
  const featuredOpportunities = opportunities.slice(0, 2);

  const suggestedMentors = [
    {
      id: 'u_1',
      name: 'Aarav Mehta',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
      company: 'Google',
      role: 'Alumni',
    },
    {
      id: 'u_2',
      name: 'Riya Sen',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
      company: 'Microsoft',
      role: 'Student',
    },
  ];

  return (
    <aside className="right-panel">
      {/* Suggested Mentors */}
      <div className="right-panel-card">
        <div className="right-panel-title">
          <span>Suggested Mentors</span>
          <Star size={14} style={{ color: 'var(--warning)' }} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
          {suggestedMentors.map((mentor) => (
            <div
              key={mentor.id}
              className="rp-item"
              onClick={() => navigate(`/profile/${mentor.id}`)}
            >
              <Avatar src={mentor.avatar} name={mentor.name} size="sm" />
              <div className="rp-item-info">
                <div className="rp-item-title">{mentor.name}</div>
                <div className="rp-item-sub">{mentor.company} · {mentor.role}</div>
              </div>
            </div>
          ))}
        </div>
        <button
          onClick={() => navigate('/mentorship')}
          className="btn btn-secondary btn-sm btn-full"
          style={{ marginTop: '12px' }}
        >
          <span>Find more mentors</span>
          <ArrowRight size={12} />
        </button>
      </div>

      {/* Important Notices */}
      <div className="right-panel-card">
        <div className="right-panel-title">
          <span>Important Notices</span>
          <BellRing size={14} style={{ color: 'var(--primary)' }} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
          {trendingNotices.map((notice) => (
            <div
              key={notice.id}
              className="rp-item"
              onClick={() => navigate(`/notices/${notice.id}`)}
              style={{ flexDirection: 'column', alignItems: 'flex-start' }}
            >
              <div className="rp-item-title">{notice.title}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '3px' }}>
                <Badge label={notice.category} type="neutral" />
                <span className="rp-item-sub">{notice.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Opportunities */}
      <div className="right-panel-card">
        <div className="right-panel-title">
          <span>Referrals & Events</span>
          <Trophy size={14} style={{ color: 'var(--success)' }} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
          {featuredOpportunities.map((opp) => (
            <div
              key={opp.id}
              className="rp-item"
              onClick={() => navigate(`/opportunities/${opp.id}`)}
              style={{ flexDirection: 'column', alignItems: 'flex-start' }}
            >
              <div className="rp-item-title">{opp.title}</div>
              <div className="rp-item-sub">{opp.organization}</div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default RightPanel;
