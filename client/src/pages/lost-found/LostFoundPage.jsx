import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, MapPin, Calendar, HelpCircle, CheckCircle } from 'lucide-react';
import { useAppState } from '../../app/providers';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import EmptyState from '../../components/common/EmptyState';
import { LOST_FOUND_CATEGORIES } from '../../utils/constants';

export const LostFoundPage = () => {
  const { lostFoundItems, addLostFoundItem, claimLostFoundItem } = useAppState();
  const navigate = useNavigate();

  // Active navigation tab (Lost vs Found)
  const [activeTypeTab, setActiveTypeTab] = useState('Lost'); // 'Lost' | 'Found'
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Report Modal State
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [type, setType] = useState('Lost');
  const [category, setCategory] = useState('Electronics');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');

  // Claim Modal State
  const [isClaimModalOpen, setIsClaimModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [claimVerification, setClaimVerification] = useState('');

  const handleOpenReportModal = () => {
    setIsReportModalOpen(true);
  };

  const handleReportSubmit = (e) => {
    e.preventDefault();
    if (!title || !location || !description) return;

    addLostFoundItem(title, type, category, location, description, image || null);
    setIsReportModalOpen(false);
    setTitle('');
    setLocation('');
    setDescription('');
    setImage('');
  };

  const handleOpenClaimModal = (item, e) => {
    e.stopPropagation(); // Avoid navigating to details page
    setSelectedItem(item);
    setIsClaimModalOpen(true);
  };

  const handleClaimSubmit = (e) => {
    e.preventDefault();
    if (!selectedItem || !claimVerification.trim()) return;

    claimLostFoundItem(selectedItem.id);
    setIsClaimModalOpen(false);
    setClaimVerification('');
    alert(`Claim details logged successfully for "${selectedItem.title}". The poster will contact you.`);
  };

  // Filter items
  const filteredItems = lostFoundItems.filter(item => {
    const matchesType = item.type === activeTypeTab || item.status === 'Claimed'; // Keep claimed items in search results or history
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    
    // Sort claimed items into respective initial types
    const initialMatch = item.type === activeTypeTab;
    return initialMatch && matchesCategory;
  });

  return (
    <div className="page-container animate-fade-in">
      <div className="main-feed-area">
        
        {/* Banner */}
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
              <HelpCircle size={18} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: '800' }}>Lost & Found Directory</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Report lost valuables or return items found on campus premises</p>
            </div>
          </div>

          <button 
            onClick={handleOpenReportModal}
            className="btn btn-primary btn-sm"
            style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}
          >
            <Plus size={14} />
            <span>Report Item</span>
          </button>
        </div>

        {/* Primary Type Tabs */}
        <div className="tabs-nav" style={{ marginBottom: '1.5rem' }}>
          {['Lost', 'Found'].map((tab) => (
            <button
              key={tab}
              className={`tab-nav-item ${activeTypeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTypeTab(tab)}
            >
              {tab} Items
            </button>
          ))}
        </div>

        {/* Category Filters */}
        <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '0.5rem', marginBottom: '1.5rem' }}>
          <button
            onClick={() => setSelectedCategory('All')}
            className={`btn ${selectedCategory === 'All' ? 'btn-primary' : 'btn-outline'} btn-sm`}
            style={{ borderRadius: 'var(--radius-round)' }}
          >
            All Categories
          </button>
          {LOST_FOUND_CATEGORIES.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedCategory(cat)}
              className={`btn ${selectedCategory === cat ? 'btn-primary' : 'btn-outline'} btn-sm`}
              style={{ whiteSpace: 'nowrap', borderRadius: 'var(--radius-round)' }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Listings Grid */}
        {filteredItems.length === 0 ? (
          <EmptyState
            icon={Search}
            title={`No ${activeTypeTab.toLowerCase()} items found`}
            description="Try changing category filters or check back later."
          />
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }} className="grid-2">
            {filteredItems.map((item) => (
              <div 
                key={item.id} 
                className="card card-hover" 
                style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', cursor: 'pointer', overflow: 'hidden', padding: 0 }}
                onClick={() => navigate(`/lost-found/${item.id}`)}
              >
                {/* Image panel */}
                {item.image && (
                  <div style={{ height: '140px', overflow: 'hidden', borderBottom: '1px solid var(--border-light)' }}>
                    <img src={item.image} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                )}

                {/* Content Block */}
                <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', flex: 1, gap: '0.5rem' }}>
                  <div className="flex justify-between align-center">
                    <Badge label={item.status} type={`status-${item.status.toLowerCase()}`} />
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.date}</span>
                  </div>

                  <h4 style={{ fontSize: '1rem', fontWeight: '700', color: 'var(--text-primary)' }}>
                    {item.title}
                  </h4>

                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: '-webkit-box', WebkitLineClamp: '2', WebkitBoxOrient: 'vertical', overflow: 'hidden', lineHeight: '1.4' }}>
                    {item.description}
                  </p>

                  <div className="flex align-center gap-1 mt-auto" style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', paddingTop: '0.5rem', borderTop: '1px solid var(--border-light)' }}>
                    <MapPin size={12} />
                    <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.location}</span>
                  </div>

                  {item.status !== 'Claimed' && (
                    <button 
                      onClick={(e) => handleOpenClaimModal(item, e)}
                      className="btn btn-secondary btn-sm"
                      style={{ marginTop: '0.5rem', width: '100%' }}
                    >
                      {item.type === 'Lost' ? 'I Found This' : 'Claim Item'}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Report Modal */}
      <Modal
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
        title="Report Lost/Found Property"
        footer={
          <>
            <Button onClick={() => setIsReportModalOpen(false)} variant="outline" size="sm">Cancel</Button>
            <Button onClick={handleReportSubmit} size="sm">Publish Report</Button>
          </>
        }
      >
        <form onSubmit={handleReportSubmit}>
          <Input
            label="Item Title"
            placeholder="e.g., Keys with Red keychain / Dell Charger"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <Input
              label="Report Type"
              type="select"
              value={type}
              onChange={(e) => setType(e.target.value)}
              options={["Lost", "Found"]}
              required
            />
            <Input
              label="Category"
              type="select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              options={LOST_FOUND_CATEGORIES}
              required
            />
          </div>

          <Input
            label="Location (Where last seen or found)"
            placeholder="e.g., Admin parking block lawn / SAC study room table"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            required
          />

          <Input
            label="Image URL (optional)"
            placeholder="Paste a direct image link of the item"
            value={image}
            onChange={(e) => setImage(e.target.value)}
          />

          <Input
            label="Detailed Description"
            type="textarea"
            placeholder="Describe unique identifiers, colors, brand names, or coordinates where it was deposited..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            required
          />
        </form>
      </Modal>

      {/* Claim Modal */}
      <Modal
        isOpen={isClaimModalOpen}
        onClose={() => setIsClaimModalOpen(false)}
        title={selectedItem ? `Claim / Respond to "${selectedItem.title}"` : ''}
        footer={
          <>
            <Button onClick={() => setIsClaimModalOpen(false)} variant="outline" size="sm">Cancel</Button>
            <Button onClick={handleClaimSubmit} size="sm">Confirm Claim</Button>
          </>
        }
      >
        {selectedItem && (
          <form onSubmit={handleClaimSubmit}>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem', lineHeight: '1.5' }}>
              You are logging a claim response to <strong>{selectedItem.postedBy}</strong> regarding this item. Please provide validation inputs:
            </p>

            <Input
              label="Verification details (e.g., key count, serial number, brand details)"
              type="textarea"
              placeholder="e.g., The charger has my name written on a sticker / The key chain has 3 key rings with a black tag."
              value={claimVerification}
              onChange={(e) => setClaimVerification(e.target.value)}
              rows={3}
              required
            />
          </form>
        )}
      </Modal>
    </div>
  );
};

export default LostFoundPage;
