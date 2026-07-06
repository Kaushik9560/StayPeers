import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Search, Users as UsersIcon, Rss, Megaphone, Briefcase, Compass } from 'lucide-react';
import { useAppState } from '../../app/providers';
import Avatar from '../../components/common/Avatar';
import Badge from '../../components/common/Badge';
import EmptyState from '../../components/common/EmptyState';
import PostCard from '../../components/feed/PostCard';

export const ExplorePage = () => {
  const { posts, notices, opportunities, currentUser } = useAppState();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const queryParam = searchParams.get('q') || '';
  const [searchQuery, setSearchQuery] = useState(queryParam);
  const [activeTab, setActiveTab] = useState('All'); // 'All' | 'People' | 'Posts' | 'Notices' | 'Opportunities'

  // Hardcode users list for exploration (excluding current user)
  const allUsers = [
    {
      id: "u_1",
      name: "Aarav Mehta",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
      role: "Alumni",
      branch: "Information Technology (IT)",
      batch: "2024",
      bio: "Software Engineer III at Google. NSUT '24 Alumni.",
    },
    {
      id: "u_2",
      name: "Riya Sen",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
      role: "Student",
      branch: "Computer Engineering (COE)",
      batch: "2025",
      bio: "Final year COE student. SWE Intern at Microsoft.",
    },
    {
      id: "u_3",
      name: "Devanshu Verma",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
      role: "Alumni",
      branch: "Electronics & Communication (ECE)",
      batch: "2023",
      bio: "Hardware Engineer at Qualcomm on embedded designs.",
    },
    {
      id: "u_4",
      name: "Ishita Gupta",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200",
      role: "Student",
      branch: "Mathematics and Computing (MAC)",
      batch: "2026",
      bio: "Mathematics, coding, and optimization algorithms enthusiast.",
    }
  ];

  // Synchronize input box with searchParams q changes
  useEffect(() => {
    setSearchQuery(queryParam);
  }, [queryParam]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearchParams({ q: searchQuery });
  };

  const handleChipClick = (tab) => {
    setActiveTab(tab);
  };

  // Filter Logic
  const matchesQuery = (text) => {
    if (!queryParam) return true; // Show everything if query is empty
    return text.toLowerCase().includes(queryParam.toLowerCase());
  };

  const filteredPeople = allUsers.filter(u => 
    matchesQuery(u.name) || matchesQuery(u.bio) || matchesQuery(u.branch)
  );

  const filteredPosts = posts.filter(p => 
    matchesQuery(p.content) || matchesQuery(p.category) || matchesQuery(p.author.name)
  );

  const filteredNotices = notices.filter(n => 
    matchesQuery(n.title) || matchesQuery(n.content) || matchesQuery(n.category)
  );

  const filteredOpportunities = opportunities.filter(o => 
    matchesQuery(o.title) || matchesQuery(o.organization) || matchesQuery(o.description)
  );

  const hasResults = 
    filteredPeople.length > 0 || 
    filteredPosts.length > 0 || 
    filteredNotices.length > 0 || 
    filteredOpportunities.length > 0;

  return (
    <div className="page-container animate-fade-in" style={{ flexDirection: 'column' }}>
      {/* Search Bar Block */}
      <form onSubmit={handleSearchSubmit} style={{ maxWidth: '600px', width: '100%', margin: '0 auto 1.5rem auto' }}>
        <div style={{ position: 'relative' }}>
          <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input
            type="text"
            className="input-field"
            style={{ paddingLeft: '3rem', fontSize: '1rem', height: '48px', borderRadius: 'var(--radius-lg)' }}
            placeholder="Search across all students, posts, exam datesheets, and job referrals..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </form>

      {/* Tabs / Filter Chips */}
      <div 
        style={{ 
          display: 'flex', 
          gap: '0.5rem', 
          justifyContent: 'center', 
          marginBottom: '2rem',
          flexWrap: 'wrap'
        }}
      >
        {[
          { id: 'All', label: 'All Results', icon: Compass },
          { id: 'People', label: 'Peers & Mentors', icon: UsersIcon },
          { id: 'Posts', label: 'Feeds & Posts', icon: Rss },
          { id: 'Notices', label: 'Notices', icon: Megaphone },
          { id: 'Opportunities', label: 'Opportunities', icon: Briefcase }
        ].map((chip) => {
          const Icon = chip.icon;
          return (
            <button
              key={chip.id}
              onClick={() => handleChipClick(chip.id)}
              className={`btn ${activeTab === chip.id ? 'btn-primary' : 'btn-outline'} btn-sm`}
              style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', borderRadius: 'var(--radius-round)' }}
            >
              <Icon size={14} />
              <span>{chip.label}</span>
            </button>
          );
        })}
      </div>

      {/* Results grid */}
      <div style={{ maxWidth: '800px', width: '100%', margin: '0 auto' }}>
        {!hasResults ? (
          <EmptyState
            icon={Search}
            title="No matching results found"
            description={`We couldn't find anything matching "${queryParam}". Try checking spelling or using more generic keywords.`}
          />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* Section: People */}
            {(activeTab === 'All' || activeTab === 'People') && filteredPeople.length > 0 && (
              <div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: '800', marginBottom: '1rem', color: 'var(--text-secondary)' }}>
                  Peers & Alumni ({filteredPeople.length})
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }} className="grid-2">
                  {filteredPeople.map((user) => (
                    <div 
                      key={user.id} 
                      className="card card-hover" 
                      style={{ display: 'flex', gap: '1rem', cursor: 'pointer', padding: '1rem' }}
                      onClick={() => navigate(`/profile/${user.id}`)}
                    >
                      <Avatar src={user.avatar} name={user.name} size="md" />
                      <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
                        <div className="flex align-center gap-2">
                          <span style={{ fontWeight: '700', fontSize: '0.9rem' }}>{user.name}</span>
                          <Badge label={user.role} type={user.role} />
                        </div>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>
                          {user.branch} • Batch of {user.batch}
                        </span>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {user.bio}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Section: Posts */}
            {(activeTab === 'All' || activeTab === 'Posts') && filteredPosts.length > 0 && (
              <div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: '800', marginBottom: '1rem', color: 'var(--text-secondary)' }}>
                  Social Posts ({filteredPosts.length})
                </h3>
                {filteredPosts.map(post => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            )}

            {/* Section: Notices */}
            {(activeTab === 'All' || activeTab === 'Notices') && filteredNotices.length > 0 && (
              <div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: '800', marginBottom: '1rem', color: 'var(--text-secondary)' }}>
                  Important Notices ({filteredNotices.length})
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {filteredNotices.map((notice) => (
                    <div 
                      key={notice.id} 
                      className="card card-hover" 
                      style={{ cursor: 'pointer', padding: '1.25rem' }}
                      onClick={() => navigate(`/notices/${notice.id}`)}
                    >
                      <div className="flex justify-between align-center" style={{ marginBottom: '0.5rem' }}>
                        <span style={{ fontSize: '0.95rem', fontWeight: '700', color: 'var(--primary)' }}>
                          {notice.title}
                        </span>
                        <Badge label={notice.category} type="society" />
                      </div>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: '-webkit-box', WebkitLineClamp: '2', WebkitBoxOrient: 'vertical', overflow: 'hidden', marginBottom: '0.5rem' }}>
                        {notice.content}
                      </p>
                      <div className="flex align-center gap-3" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        <span>Posted by: {notice.postedBy}</span>
                        <span>•</span>
                        <span>{notice.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Section: Opportunities */}
            {(activeTab === 'All' || activeTab === 'Opportunities') && filteredOpportunities.length > 0 && (
              <div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: '800', marginBottom: '1rem', color: 'var(--text-secondary)' }}>
                  Career Opportunities ({filteredOpportunities.length})
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }} className="grid-2">
                  {filteredOpportunities.map((opp) => (
                    <div 
                      key={opp.id} 
                      className="card card-hover" 
                      style={{ cursor: 'pointer', padding: '1.25rem' }}
                      onClick={() => navigate(`/opportunities/${opp.id}`)}
                    >
                      <div className="flex justify-between" style={{ alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                        <div>
                          <span style={{ fontSize: '0.95rem', fontWeight: '700' }}>{opp.title}</span>
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{opp.organization}</div>
                        </div>
                        <Badge label={opp.type} type="student" />
                      </div>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: '-webkit-box', WebkitLineClamp: '2', WebkitBoxOrient: 'vertical', overflow: 'hidden', marginBottom: '0.75rem' }}>
                        {opp.description}
                      </p>
                      <div className="flex justify-between align-center" style={{ fontSize: '0.75rem', borderTop: '1px solid var(--border-light)', paddingTop: '0.5rem', marginTop: '0.5rem' }}>
                        <span style={{ color: 'var(--text-secondary)' }}>Deadline: {opp.deadline}</span>
                        {opp.referralAvailable && <span style={{ color: 'var(--success)', fontWeight: '600' }}>Referral Available</span>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ExplorePage;
