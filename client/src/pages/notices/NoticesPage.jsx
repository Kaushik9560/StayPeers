import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Megaphone, Plus, BellRing, Pin, ArrowRight, HelpCircle } from 'lucide-react';
import { useAppState } from '../../app/providers';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import EmptyState from '../../components/common/EmptyState';
import { NOTICE_CATEGORIES } from '../../utils/constants';

export const NoticesPage = () => {
  const { notices, addNotice, currentUser } = useAppState();
  const navigate = useNavigate();

  // Filter tab state
  const [activeTab, setActiveTab] = useState('All');

  // Upload notice form modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Academic');
  const [content, setContent] = useState('');
  const [priority, setPriority] = useState('Medium');

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleModalSubmit = (e) => {
    e.preventDefault();
    if (!title || !content) return;

    addNotice(title, category, content, priority);
    setIsModalOpen(false);
    setTitle('');
    setContent('');
    setPriority('Medium');
  };

  // Group notices
  const pinnedNotices = notices.filter(n => n.isPinned);
  const regularNotices = notices.filter(n => !n.isPinned);

  const filterNotices = (list) => {
    if (activeTab === 'All') return list;
    return list.filter(n => n.category === activeTab);
  };

  const displayedPinned = filterNotices(pinnedNotices);
  const displayedRegular = filterNotices(regularNotices);

  const hasNotices = displayedPinned.length > 0 || displayedRegular.length > 0;

  return (
    <div className="page-container animate-fade-in">
      <div className="main-feed-area">
        
        {/* Banner with notice actions */}
        <div 
          className="card" 
          style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            marginBottom: '1.5rem',
            padding: '1.25rem'
          }}
        >
          <div style={{ display: 'flex', alignContent: 'center', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ backgroundColor: 'var(--primary-light)', color: 'var(--primary)', width: '38px', height: '38px', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Megaphone size={18} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: '800' }}>StayPeers Notice Board</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Urgent exam notifications, society updates & placement files</p>
            </div>
          </div>

          {/* Show Add Button for verified/representatives */}
          <button 
            onClick={handleOpenModal}
            className="btn btn-primary btn-sm"
            style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}
          >
            <Plus size={14} />
            <span>Upload Notice</span>
          </button>
        </div>

        {/* Categories Tab Bar */}
        <div className="tabs-nav" style={{ marginBottom: '1.5rem' }}>
          {['All', ...NOTICE_CATEGORIES].map((cat) => (
            <button
              key={cat}
              className={`tab-nav-item ${activeTab === cat ? 'active' : ''}`}
              onClick={() => setActiveTab(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Notice Board List */}
        {!hasNotices ? (
          <EmptyState
            icon={Megaphone}
            title="Notice board is empty"
            description={`No notifications listed in the "${activeTab}" category currently.`}
          />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {/* Pinned Announcements */}
            {displayedPinned.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '0.5rem' }}>
                <h4 style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: '700', letterSpacing: '0.05em', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <Pin size={12} style={{ transform: 'rotate(45deg)' }} />
                  <span>Pinned Announcements</span>
                </h4>
                
                {displayedPinned.map((notice) => (
                  <div 
                    key={notice.id} 
                    className="card card-hover" 
                    style={{ borderLeft: '4px solid var(--primary)', cursor: 'pointer', padding: '1.25rem' }}
                    onClick={() => navigate(`/notices/${notice.id}`)}
                  >
                    <div className="flex justify-between" style={{ alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                      <div className="flex align-center gap-2">
                        <Pin size={14} style={{ color: 'var(--primary)', transform: 'rotate(45deg)' }} />
                        <span style={{ fontSize: '1rem', fontWeight: '700', color: 'var(--primary)' }}>
                          {notice.title}
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <Badge label={notice.priority} type={`priority-${notice.priority}`} />
                        <Badge label={notice.category} type="student" style={{ backgroundColor: 'var(--bg-input)' }} />
                      </div>
                    </div>
                    
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', display: '-webkit-box', WebkitLineClamp: '2', WebkitBoxOrient: 'vertical', overflow: 'hidden', marginBottom: '0.75rem', lineHeight: '1.6' }}>
                      {notice.content}
                    </p>
                    
                    <div className="flex justify-between align-center" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      <span>Posted by: {notice.postedBy}</span>
                      <span>{notice.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Regular Notices */}
            {displayedRegular.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {displayedPinned.length > 0 && (
                  <h4 style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: '700', letterSpacing: '0.05em', marginTop: '0.5rem' }}>
                    Recent Updates
                  </h4>
                )}

                {displayedRegular.map((notice) => (
                  <div 
                    key={notice.id} 
                    className="card card-hover" 
                    style={{ cursor: 'pointer', padding: '1.25rem' }}
                    onClick={() => navigate(`/notices/${notice.id}`)}
                  >
                    <div className="flex justify-between" style={{ alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                      <span style={{ fontSize: '0.975rem', fontWeight: '700', color: 'var(--text-primary)' }}>
                        {notice.title}
                      </span>
                      <div className="flex gap-2">
                        <Badge label={notice.priority} type={`priority-${notice.priority}`} />
                        <Badge label={notice.category} type="student" style={{ backgroundColor: 'var(--bg-input)' }} />
                      </div>
                    </div>
                    
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', display: '-webkit-box', WebkitLineClamp: '2', WebkitBoxOrient: 'vertical', overflow: 'hidden', marginBottom: '0.75rem', lineHeight: '1.6' }}>
                      {notice.content}
                    </p>
                    
                    <div className="flex justify-between align-center" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      <span>Posted by: {notice.postedBy}</span>
                      <span>{notice.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Upload notice popup modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Upload Circular / Notice"
        footer={
          <>
            <Button onClick={() => setIsModalOpen(false)} variant="outline" size="sm">Cancel</Button>
            <Button onClick={handleModalSubmit} size="sm">Publish Notice</Button>
          </>
        }
      >
        <form onSubmit={handleModalSubmit}>
          <Input
            label="Notice Title"
            placeholder="e.g., COE Midterm seating arrangements room allotments"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <Input
              label="Category"
              type="select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              options={NOTICE_CATEGORIES}
              required
            />
            <Input
              label="Urgency Priority"
              type="select"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              options={["Low", "Medium", "High"]}
              required
            />
          </div>

          <Input
            label="Details & Notice Content"
            type="textarea"
            placeholder="Type official notifications dates, rules, cutoffs, syllabus, or society coordinators contact information..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={5}
            required
          />
        </form>
      </Modal>
    </div>
  );
};

export default NoticesPage;
