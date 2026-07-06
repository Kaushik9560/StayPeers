import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Edit3, MapPin, Calendar, Award, Compass, MessageSquare } from 'lucide-react';
import { useAppState } from '../../app/providers';
import Avatar from '../../components/common/Avatar';
import Badge from '../../components/common/Badge';
import PostCard from '../../components/feed/PostCard';
import EmptyState from '../../components/common/EmptyState';

export const MyProfilePage = () => {
  const { currentUser, posts } = useAppState();
  const [activeTab, setActiveTab] = useState('About'); // 'About' | 'Activity'
  const navigate = useNavigate();

  // Find posts authored by the current user
  const myPosts = posts.filter(post => post.author.id === currentUser.id);

  return (
    <div className="page-container animate-fade-in" style={{ flexDirection: 'column', maxWidth: '850px' }}>
      {/* Header Card Wrapper */}
      <div className="card" style={{ padding: 0, overflow: 'hidden', position: 'relative', marginBottom: '1.5rem' }}>
        {/* Cover Background */}
        <div 
          style={{ 
            height: '180px', 
            background: currentUser.coverImage
              ? `url(${currentUser.coverImage}) center/cover no-repeat`
              : `linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #a855f7 100%)`,
          }} 
        />
        
        {/* Profile Card Body */}
        <div style={{ padding: '0 2rem 2rem 2rem', position: 'relative' }}>
          {/* Avatar Position */}
          <div style={{ marginTop: '-50px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '1rem' }}>
            <Avatar 
              src={currentUser.avatar} 
              name={currentUser.name} 
              size="xl" 
              style={{ border: '4px solid white', boxShadow: 'var(--shadow-md)' }} 
            />
            
            <button 
              onClick={() => navigate('/profile/edit')} 
              className="btn btn-outline btn-sm"
              style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}
            >
              <Edit3 size={14} />
              <span>Edit Profile</span>
            </button>
          </div>

          {/* User Bio Details */}
          <div>
            <div className="flex align-center gap-2" style={{ marginBottom: '0.25rem' }}>
              <h2 style={{ fontSize: '1.4rem', fontWeight: '800', letterSpacing: '-0.02em' }}>{currentUser.name}</h2>
              <Badge label={currentUser.role} type={currentUser.role} />
            </div>
            
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.75rem', fontWeight: '500' }}>
              {currentUser.branch} • Batch of {currentUser.batch}
            </p>
            
            <p style={{ fontSize: '0.9rem', color: 'var(--text-primary)', lineHeight: '1.5', marginBottom: '1.25rem', maxWidth: '650px' }}>
              {currentUser.bio}
            </p>

            {/* Micro Details (Location/Joined) */}
            <div className="flex gap-4" style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
              <div className="flex align-center gap-1">
                <MapPin size={14} />
                <span>NSUT Main Campus, Delhi</span>
              </div>
              <div className="flex align-center gap-1">
                <Calendar size={14} />
                <span>Joined July 2026</span>
              </div>
            </div>
          </div>
          
          {/* Stats Segment */}
          <div 
            className="flex gap-6" 
            style={{ 
              marginTop: '1.5rem', 
              paddingTop: '1.25rem', 
              borderTop: '1px solid var(--border-light)' 
            }}
          >
            <div style={{ textAlign: 'center' }}>
              <span style={{ display: 'block', fontSize: '1.25rem', fontWeight: '800', color: 'var(--primary)' }}>
                {myPosts.length}
              </span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: '600' }}>Posts</span>
            </div>
            <div style={{ textAlign: 'center' }}>
              <span style={{ display: 'block', fontSize: '1.25rem', fontWeight: '800', color: 'var(--primary)' }}>
                {currentUser.stats.peers}
              </span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: '600' }}>Peers</span>
            </div>
            <div style={{ textAlign: 'center' }}>
              <span style={{ display: 'block', fontSize: '1.25rem', fontWeight: '800', color: 'var(--primary)' }}>
                {currentUser.stats.mentorshipSessions}
              </span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: '600' }}>Sessions</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="tabs-nav">
        {['About', 'Activity'].map((tab) => (
          <button
            key={tab}
            className={`tab-nav-item ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Panels */}
      {activeTab === 'About' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Skills Card */}
          <div className="card">
            <h3 style={{ fontSize: '1.05rem', fontWeight: '700', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Award size={18} style={{ color: 'var(--primary)' }} />
              <span>Skills & Expertise</span>
            </h3>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {currentUser.skills && currentUser.skills.map((skill, idx) => (
                <span 
                  key={idx} 
                  style={{ 
                    backgroundColor: 'var(--bg-input)', 
                    color: 'var(--text-primary)', 
                    fontSize: '0.8rem', 
                    padding: '0.4rem 0.8rem', 
                    borderRadius: 'var(--radius-md)',
                    fontWeight: '500'
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Interests Card */}
          <div className="card">
            <h3 style={{ fontSize: '1.05rem', fontWeight: '700', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Compass size={18} style={{ color: 'var(--primary)' }} />
              <span>Interests</span>
            </h3>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {currentUser.interests && currentUser.interests.map((interest, idx) => (
                <span 
                  key={idx} 
                  style={{ 
                    backgroundColor: 'var(--primary-light)', 
                    color: 'var(--primary)', 
                    fontSize: '0.8rem', 
                    padding: '0.4rem 0.8rem', 
                    borderRadius: 'var(--radius-md)',
                    fontWeight: '500'
                  }}
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {myPosts.length === 0 ? (
            <EmptyState
              icon={MessageSquare}
              title="No posts published yet"
              description="You haven't posted any status updates on StayPeers. Create your first post in the Home Social Feed!"
            />
          ) : (
            myPosts.map(post => (
              <PostCard key={post.id} post={post} />
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default MyProfilePage;
