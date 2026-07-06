import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Calendar, User, HelpCircle } from 'lucide-react';
import { useAppState } from '../../app/providers';
import Badge from '../../components/common/Badge';
import EmptyState from '../../components/common/EmptyState';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import Input from '../../components/common/Input';

export const LostFoundDetailsPage = () => {
  const { id } = useParams();
  const { lostFoundItems, claimLostFoundItem } = useAppState();
  const navigate = useNavigate();

  const item = lostFoundItems.find(i => i.id === id);

  // Claim Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [claimVerification, setClaimVerification] = useState('');

  if (!item) {
    return (
      <div className="page-container">
        <EmptyState
          icon={HelpCircle}
          title="Item report not found"
          description="The lost & found listing you are trying to view does not exist or has been deleted."
          action={<Button onClick={() => navigate('/lost-found')}>Back to Lost & Found</Button>}
        />
      </div>
    );
  }

  const handleClaimSubmit = (e) => {
    e.preventDefault();
    if (!claimVerification.trim()) return;

    claimLostFoundItem(item.id);
    setIsModalOpen(false);
    setClaimVerification('');
    alert(`Claim details logged successfully for "${item.title}". The poster will contact you.`);
  };

  return (
    <div className="page-container animate-fade-in" style={{ flexDirection: 'column', maxWidth: '750px', margin: '0 auto' }}>
      {/* Back button header */}
      <div className="flex align-center gap-3" style={{ marginBottom: '1.5rem' }}>
        <button 
          onClick={() => navigate('/lost-found')}
          className="topbar-icon-button"
          style={{ width: '32px', height: '32px' }}
        >
          <ArrowLeft size={18} />
        </button>
        <span style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-secondary)' }}>
          Back to Lost & Found Log
        </span>
      </div>

      {/* Detail Card */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        {/* Banner Image */}
        {item.image && (
          <div style={{ height: '320px', overflow: 'hidden', borderBottom: '1px solid var(--border-light)' }}>
            <img src={item.image} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        )}

        <div style={{ padding: '1.75rem' }}>
          {/* Status Row */}
          <div className="flex justify-between align-center" style={{ marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
            <div className="flex align-center gap-2">
              <Badge label={item.status} type={`status-${item.status.toLowerCase()}`} />
              <Badge label={item.category} type="student" style={{ backgroundColor: 'var(--bg-input)' }} />
            </div>
            
            <div className="flex align-center gap-1" style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
              <Calendar size={14} />
              <span>Report Date: {item.date}</span>
            </div>
          </div>

          {/* Title */}
          <h1 style={{ fontSize: '1.45rem', fontWeight: '800', lineHeight: '1.3', marginBottom: '1rem', color: 'var(--text-primary)' }}>
            {item.title}
          </h1>

          {/* Info bar */}
          <div className="flex gap-4" style={{ marginBottom: '1.5rem', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
            <div className="flex align-center gap-1">
              <MapPin size={14} />
              <span>{item.location}</span>
            </div>
            <div className="flex align-center gap-1">
              <User size={14} />
              <span>Reported by: <strong>{item.postedBy}</strong></span>
            </div>
          </div>

          {/* Description */}
          <h3 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '0.5rem' }}>Item Description</h3>
          <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '1.5rem' }}>
            {item.description}
          </p>

          {/* Actions */}
          {item.status !== 'Claimed' && (
            <button 
              onClick={() => setIsModalOpen(true)}
              className="btn btn-primary"
              style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
            >
              <span>{item.type === 'Lost' ? 'I Found This Item' : 'Claim This Item'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Claim Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={`Claim / Respond to "${item.title}"`}
        footer={
          <>
            <Button onClick={() => setIsModalOpen(false)} variant="outline" size="sm">Cancel</Button>
            <Button onClick={handleClaimSubmit} size="sm">Confirm Claim</Button>
          </>
        }
      >
        <form onSubmit={handleClaimSubmit}>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem', lineHeight: '1.5' }}>
            A response notice will be logged. Please describe verifying parameters so the publisher <strong>{item.postedBy}</strong> can ensure authentication.
          </p>

          <Input
            label="Verification characteristics"
            type="textarea"
            placeholder="Unique scratch marks, case stickers, contents inside, password screens details..."
            value={claimVerification}
            onChange={(e) => setClaimVerification(e.target.value)}
            rows={3}
            required
          />
        </form>
      </Modal>
    </div>
  );
};

export default LostFoundDetailsPage;
