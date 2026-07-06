import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Building2, User2, MessageCircle, Link as LinkIcon, CheckCircle } from 'lucide-react';
import { useAppState } from '../../app/providers';
import Badge from '../../components/common/Badge';
import EmptyState from '../../components/common/EmptyState';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import Input from '../../components/common/Input';

export const OpportunityDetailsPage = () => {
  const { id } = useParams();
  const { opportunities } = useAppState();
  const navigate = useNavigate();

  const opp = opportunities.find(o => o.id === id);

  // Request Referral Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [resumeLink, setResumeLink] = useState('');
  const [requestText, setRequestText] = useState('');
  const [referralSent, setReferralSent] = useState(false);

  if (!opp) {
    return (
      <div className="page-container">
        <EmptyState
          icon={Building2}
          title="Opportunity details not found"
          description="The placement referral or internship listing does not exist or has expired."
          action={<Button onClick={() => navigate('/opportunities')}>Back to Opportunities</Button>}
        />
      </div>
    );
  }

  const handleReferralRequestSubmit = (e) => {
    e.preventDefault();
    if (!resumeLink.trim() || !requestText.trim()) return;

    // Simulate sending referral request
    setReferralSent(true);
    setIsModalOpen(false);
    setResumeLink('');
    setRequestText('');
    setTimeout(() => setReferralSent(false), 5000);
  };

  return (
    <div className="page-container animate-fade-in" style={{ flexDirection: 'column', maxWidth: '750px', margin: '0 auto' }}>
      {/* Back button */}
      <div className="flex align-center gap-3" style={{ marginBottom: '1.5rem' }}>
        <button 
          onClick={() => navigate('/opportunities')}
          className="topbar-icon-button"
          style={{ width: '32px', height: '32px' }}
        >
          <ArrowLeft size={18} />
        </button>
        <span style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-secondary)' }}>
          Back to Opportunities Portal
        </span>
      </div>

      {referralSent && (
        <div 
          className="animate-fade-in"
          style={{ 
            backgroundColor: 'var(--success-light)', 
            color: 'var(--success)', 
            border: '1px solid var(--success)',
            padding: '1rem',
            borderRadius: 'var(--radius-lg)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            marginBottom: '1.5rem',
            fontWeight: '600',
            fontSize: '0.9rem'
          }}
        >
          <CheckCircle size={18} />
          <span>Your resume and cover message have been shared with the referrer successfully!</span>
        </div>
      )}

      {/* Main Details Card */}
      <div className="card">
        {/* Header meta */}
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
            <Badge label={opp.type} type="student" style={{ backgroundColor: 'var(--primary-light)', color: 'var(--primary)' }} />
            {opp.referralAvailable && <Badge label="Referral Active" type="alumni" />}
          </div>
          
          <div className="flex align-center gap-1" style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
            <Calendar size={14} />
            <span>Apply by: {opp.deadline}</span>
          </div>
        </div>

        {/* Job Title & Company */}
        <div style={{ marginBottom: '1.5rem' }}>
          <h1 style={{ fontSize: '1.5rem', fontWeight: '800', lineHeight: '1.2', color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
            {opp.title}
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.1rem', color: 'var(--primary)', fontWeight: '700' }}>
            <Building2 size={16} />
            <span>{opp.organization}</span>
          </div>
        </div>

        {/* Posted by summary card */}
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
          <User2 size={16} style={{ color: 'var(--text-secondary)' }} />
          <div style={{ fontSize: '0.8rem' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Listed by:</span>{' '}
            <strong style={{ color: 'var(--text-primary)' }}>{opp.postedBy}</strong>
          </div>
        </div>

        {/* Details Section */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <h3 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
              Description & Scope
            </h3>
            <p style={{ fontSize: '0.925rem', color: 'var(--text-secondary)', lineHeight: '1.6', whiteSpace: 'pre-wrap' }}>
              {opp.description}
            </p>
          </div>

          {opp.requirements && (
            <div>
              <h3 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
                Eligibility & Requirements
              </h3>
              <p style={{ fontSize: '0.925rem', color: 'var(--text-secondary)', lineHeight: '1.6', whiteSpace: 'pre-wrap' }}>
                {opp.requirements}
              </p>
            </div>
          )}
        </div>

        {/* Action button */}
        <div style={{ marginTop: '2rem', borderTop: '1px solid var(--border-light)', paddingTop: '1.5rem' }}>
          {opp.referralAvailable ? (
            <button 
              onClick={() => setIsModalOpen(true)}
              className="btn btn-primary"
              style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
            >
              <MessageCircle size={16} />
              <span>Ask for Referral</span>
            </button>
          ) : (
            <a 
              href="https://nsut.ac.in" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn btn-primary"
              style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', textDecoration: 'none' }}
            >
              <LinkIcon size={16} />
              <span>Visit External Application Link</span>
            </a>
          )}
        </div>
      </div>

      {/* Ask for Referral Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={`Request Referral: ${opp.title}`}
        footer={
          <>
            <Button onClick={() => setIsModalOpen(false)} variant="outline" size="sm">Cancel</Button>
            <Button onClick={handleReferralRequestSubmit} size="sm">Submit Referral Inquiry</Button>
          </>
        }
      >
        <form onSubmit={handleReferralRequestSubmit}>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.25rem', lineHeight: '1.5' }}>
            Write a professional referral request message to <strong>{opp.postedBy.split(' (')[0]}</strong>. Link your NSUT drive resume.
          </p>

          <Input
            label="Resume Drive URL (Google Drive / Dropbox)"
            placeholder="e.g., https://drive.google.com/file/d/.../view?usp=sharing"
            value={resumeLink}
            onChange={(e) => setResumeLink(e.target.value)}
            required
          />

          <Input
            label="Why are you a good fit for this role? (Cover Message)"
            type="textarea"
            placeholder="Write a brief summary of your tech stack, projects, coding accomplishments, and ask politely if they can refer you on their company portal."
            value={requestText}
            onChange={(e) => setRequestText(e.target.value)}
            rows={4}
            required
          />
        </form>
      </Modal>
    </div>
  );
};

export default OpportunityDetailsPage;
