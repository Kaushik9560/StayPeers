import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MapPin, Calendar, Award, Compass, MessageSquare, GraduationCap } from 'lucide-react';
import { useAppState } from '../../app/providers';
import Avatar from '../../components/common/Avatar';
import Badge from '../../components/common/Badge';
import PostCard from '../../components/feed/PostCard';
import EmptyState from '../../components/common/EmptyState';
import Loader from '../../components/common/Loader';
import Button from '../../components/common/Button';

export const UserProfilePage = () => {
  const { id } = useParams();
  const { posts } = useAppState();
  const [activeTab, setActiveTab] = useState('About'); // 'About' | 'Activity'
  const navigate = useNavigate();

  // Find user by ID in Mock Data
  const MOCK_USERS_LIST = [
    {
      id: "u_1",
      name: "Aarav Mehta",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
      coverImage: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&q=80&w=800",
      branch: "Information Technology (IT)",
      batch: "2024",
      role: "Alumni",
      company: "Google",
      designation: "Software Engineer III",
      bio: "NSUT '24 IT Alumni. Currently working at Google. Happy to help juniors with placement prep, resume reviews, and DSA roadmap guidance.",
      skills: ["C++", "DSA", "System Design", "Cloud Computing"],
      interests: ["Tech Mentorship", "Career Coaching", "Machine Learning"],
      mentorshipAvailability: true,
      stats: { posts: 24, peers: 520, mentorshipSessions: 42 }
    },
    {
      id: "u_2",
      name: "Riya Sen",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
      coverImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800",
      branch: "Computer Engineering (COE)",
      batch: "2025",
      role: "Student",
      company: "Microsoft",
      designation: "SWE Intern",
      bio: "Final year COE student. Incoming SWE at Microsoft. Passionate about Web Dev and UI/UX design. Founder of CodePeers Club.",
      skills: ["Javascript", "React", "CSS Grid", "UI Design", "Figma"],
      interests: ["Web Technologies", "Hackathons", "Design Systems"],
      mentorshipAvailability: true,
      stats: { posts: 18, peers: 320, mentorshipSessions: 19 }
    },
    {
      id: "u_3",
      name: "Devanshu Verma",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
      branch: "Electronics & Communication (ECE)",
      batch: "2023",
      role: "Alumni",
      company: "Qualcomm",
      designation: "Hardware Engineer",
      bio: "ECE '23 Alumni. Working at Qualcomm on embedded systems. Ask me anything about core electronics prep, gate, and VLSI designs.",
      skills: ["Verilog", "Embedded C", "Microcontrollers", "VLSI"],
      interests: ["Core Electronics", "Robotics", "IoT"],
      mentorshipAvailability: true,
      stats: { posts: 9, peers: 280, mentorshipSessions: 15 }
    },
    {
      id: "u_4",
      name: "Ishita Gupta",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200",
      branch: "Mathematics and Computing (MAC)",
      batch: "2026",
      role: "Student",
      bio: "Pre-final year MAC student. Love mathematics, coding, and optimization algorithms. Active member of Ashwamedh Theatre Society.",
      skills: ["Python", "Machine Learning", "Probability", "Algorithms"],
      interests: ["Data Science", "Quantitative Finance", "Theatre"],
      mentorshipAvailability: false,
      stats: { posts: 5, peers: 110, mentorshipSessions: 0 }
    }
  ];

  const user = MOCK_USERS_LIST.find(u => u.id === id);

  if (!user) {
    return (
      <div className="page-container">
        <EmptyState
          icon={Compass}
          title="Profile not found"
          description="The user profile you are trying to visit does not exist or has been deactivated."
          action={<Button onClick={() => navigate('/feed')}>Back to Feed</Button>}
        />
      </div>
    );
  }

  // Filter posts written by this specific user
  const userPosts = posts.filter(post => post.author.id === user.id);

  return (
    <div className="page-container animate-fade-in" style={{ flexDirection: 'column', maxWidth: '850px' }}>
      {/* Cover / Header card */}
      <div className="card" style={{ padding: 0, overflow: 'hidden', relative: 'relative', marginBottom: '1.5rem' }}>
        <div 
          style={{ 
            height: '180px', 
            background: `linear-gradient(to right, var(--primary), var(--accent))`,
            backgroundImage: user.coverImage ? `url(${user.coverImage})` : 'none',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }} 
        />
        
        <div style={{ padding: '0 2rem 2rem 2rem' }}>
          {/* Avatar & CTAs */}
          <div style={{ marginTop: '-50px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '1rem' }}>
            <Avatar 
              src={user.avatar} 
              name={user.name} 
              size="xl" 
              style={{ border: '4px solid white', boxShadow: 'var(--shadow-md)' }} 
            />
            
            <div className="flex gap-2">
              <button 
                onClick={() => navigate(`/messages?chat=${user.id}`)} 
                className="btn btn-outline btn-sm"
                style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}
              >
                <MessageSquare size={14} />
                <span>Message</span>
              </button>
              
              {user.mentorshipAvailability && (
                <button 
                  onClick={() => navigate('/mentorship')} 
                  className="btn btn-primary btn-sm"
                  style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}
                >
                  <GraduationCap size={14} />
                  <span>Request Guidance</span>
                </button>
              )}
            </div>
          </div>

          {/* Bio block */}
          <div>
            <div className="flex align-center gap-2" style={{ marginBottom: '0.25rem' }}>
              <h2 style={{ fontSize: '1.4rem', fontWeight: '800', letterSpacing: '-0.02em' }}>{user.name}</h2>
              <Badge label={user.role} type={user.role} />
            </div>
            
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.75rem', fontWeight: '500' }}>
              {user.branch} • Batch of {user.batch} {user.company ? `• ${user.designation} at ${user.company}` : ''}
            </p>
            
            <p style={{ fontSize: '0.9rem', color: 'var(--text-primary)', lineHeight: '1.5', marginBottom: '1.25rem', maxWidth: '650px' }}>
              {user.bio}
            </p>

            <div className="flex gap-4" style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
              <div className="flex align-center gap-1">
                <MapPin size={14} />
                <span>NSUT Main Campus, Delhi</span>
              </div>
              <div className="flex align-center gap-1">
                <Calendar size={14} />
                <span>Joined {user.role === 'Alumni' ? 'Alumni Network' : 'Student Circle'}</span>
              </div>
            </div>
          </div>
          
          {/* Stats block */}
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
                {userPosts.length}
              </span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: '600' }}>Posts</span>
            </div>
            <div style={{ textAlign: 'center' }}>
              <span style={{ display: 'block', fontSize: '1.25rem', fontWeight: '800', color: 'var(--primary)' }}>
                {user.stats.peers}
              </span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: '600' }}>Peers</span>
            </div>
            <div style={{ textAlign: 'center' }}>
              <span style={{ display: 'block', fontSize: '1.25rem', fontWeight: '800', color: 'var(--primary)' }}>
                {user.stats.mentorshipSessions}
              </span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: '600' }}>Sessions</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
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

      {/* Panel panels */}
      {activeTab === 'About' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Skills */}
          <div className="card">
            <h3 style={{ fontSize: '1.05rem', fontWeight: '700', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Award size={18} style={{ color: 'var(--primary)' }} />
              <span>Skills & Expertise</span>
            </h3>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {user.skills && user.skills.map((skill, idx) => (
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

          {/* Interests */}
          <div className="card">
            <h3 style={{ fontSize: '1.05rem', fontWeight: '700', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Compass size={18} style={{ color: 'var(--primary)' }} />
              <span>Interests</span>
            </h3>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {user.interests && user.interests.map((interest, idx) => (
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
          {userPosts.length === 0 ? (
            <EmptyState
              icon={MessageSquare}
              title="No posts published yet"
              description={`${user.name} hasn't posted any updates yet.`}
            />
          ) : (
            userPosts.map(post => (
              <PostCard key={post.id} post={post} />
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default UserProfilePage;
