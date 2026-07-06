import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, Calendar, Briefcase, Award, ArrowRight, User } from 'lucide-react';
import { useAppState } from '../../app/providers';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import EmptyState from '../../components/common/EmptyState';
import { OPPORTUNITY_TYPES } from '../../utils/constants';

export const OpportunitiesPage = () => {
  const { opportunities, addOpportunity } = useAppState();
  const navigate = useNavigate();

  // Search & Filter States
  const [selectedType, setSelectedType] = useState('All');

  // Share Opportunity Form Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [organization, setOrganization] = useState('');
  const [type, setType] = useState('Internship');
  const [domain, setDomain] = useState('');
  const [deadline, setDeadline] = useState('');
  const [description, setDescription] = useState('');
  const [requirements, setRequirements] = useState('');
  const [referralAvailable, setReferralAvailable] = useState(false);

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleModalSubmit = (e) => {
    e.preventDefault();
    if (!title || !organization || !deadline || !description) return;

    addOpportunity(
      title,
      organization,
      type,
      domain,
      deadline,
      description,
      requirements,
      referralAvailable
    );
    
    setIsModalOpen(false);
    
    // Clear forms
    setTitle('');
    setOrganization('');
    setDomain('');
    setDeadline('');
    setDescription('');
    setRequirements('');
    setReferralAvailable(false);
  };

  const filteredOpportunities = selectedType === 'All'
    ? opportunities
    : opportunities.filter(opp => opp.type === selectedType);

  return (
    <div className="page-container animate-fade-in">
      <div className="main-feed-area">
        
        {/* Header Widget Banner */}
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
              <Briefcase size={18} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: '800' }}>Opportunities Portal</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Off-campus job opportunities, campus referrals & hackathons boards</p>
            </div>
          </div>

          <button 
            onClick={handleOpenModal}
            className="btn btn-primary btn-sm"
            style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}
          >
            <Plus size={14} />
            <span>Share Opportunity</span>
          </button>
        </div>

        {/* Categories Type tab selection */}
        <div className="tabs-nav" style={{ marginBottom: '1.5rem' }}>
          {['All', ...OPPORTUNITY_TYPES].map((t) => (
            <button
              key={t}
              className={`tab-nav-item ${selectedType === t ? 'active' : ''}`}
              onClick={() => setSelectedType(t)}
            >
              {t}s
            </button>
          ))}
        </div>

        {/* Grid List */}
        {filteredOpportunities.length === 0 ? (
          <EmptyState
            icon={Briefcase}
            title={`No ${selectedType.toLowerCase()} opportunities listed`}
            description="Be the first to share an active internship, hackathon group matching, or job referral detail!"
          />
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }} className="grid-2">
            {filteredOpportunities.map((opp) => (
              <div 
                key={opp.id} 
                className="card card-hover" 
                style={{ display: 'flex', flexDirection: 'column', gap: '1rem', cursor: 'pointer' }}
                onClick={() => navigate(`/opportunities/${opp.id}`)}
              >
                {/* Header row */}
                <div className="flex justify-between" style={{ alignItems: 'flex-start' }}>
                  <div style={{ minWidth: 0 }}>
                    <span style={{ fontSize: '1rem', fontWeight: '800', color: 'var(--text-primary)', display: 'block', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {opp.title}
                    </span>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: '600' }}>
                      {opp.organization}
                    </span>
                  </div>
                  <Badge label={opp.type} type="student" style={{ backgroundColor: 'var(--primary-light)', color: 'var(--primary)' }} />
                </div>

                {/* Subinfo */}
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  <span>Domain: <strong>{opp.domain}</strong></span>
                </div>

                {/* Description snippet */}
                <p style={{ fontSize: '0.825rem', color: 'var(--text-muted)', display: '-webkit-box', WebkitLineClamp: '2', WebkitBoxOrient: 'vertical', overflow: 'hidden', lineHeight: '1.5' }}>
                  {opp.description}
                </p>

                {/* Details Footer */}
                <div 
                  className="flex justify-between align-center" 
                  style={{ 
                    marginTop: 'auto', 
                    paddingTop: '0.75rem', 
                    borderTop: '1px solid var(--border-light)',
                    fontSize: '0.75rem',
                    color: 'var(--text-secondary)'
                  }}
                >
                  <div className="flex align-center gap-1">
                    <Calendar size={12} />
                    <span>Apply by: {opp.deadline}</span>
                  </div>
                  {opp.referralAvailable ? (
                    <Badge label="Referral Available" type="alumni" style={{ fontSize: '0.7rem', padding: '0.1rem 0.4rem' }} />
                  ) : (
                    <span style={{ color: 'var(--primary)', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '2px' }}>
                      <span>Details</span>
                      <ArrowRight size={10} />
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Share Opportunity modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Share Opportunity / Hackathon Referral"
        footer={
          <>
            <Button onClick={() => setIsModalOpen(false)} variant="outline" size="sm">Cancel</Button>
            <Button onClick={handleModalSubmit} size="sm">Submit Listing</Button>
          </>
        }
      >
        <form onSubmit={handleModalSubmit}>
          <Input
            label="Opportunity Title"
            placeholder="e.g., Software Dev Intern / Quantitative Analyst Referral"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <Input
              label="Organization / Company"
              placeholder="e.g., Adobe / Google / Razorpay"
              value={organization}
              onChange={(e) => setOrganization(e.target.value)}
              required
            />
            <Input
              label="Opportunity Type"
              type="select"
              value={type}
              onChange={(e) => setType(e.target.value)}
              options={OPPORTUNITY_TYPES}
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <Input
              label="Focus Domain"
              placeholder="e.g., Frontend / C++ Hardware / PM"
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              required
            />
            <Input
              label="Application Deadline"
              placeholder="e.g., July 20, 2026"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              required
            />
          </div>

          <Input
            label="Description & Roles"
            type="textarea"
            placeholder="Type details of the openings, job portals codes, referral parameters, or society registration details..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            required
          />

          <Input
            label="Requirements (CGPA/Branches)"
            type="textarea"
            placeholder="e.g., COE/IT/ECE only. Min CGPA 8.0. 2027 batch grads."
            value={requirements}
            onChange={(e) => setRequirements(e.target.value)}
            rows={2}
          />

          {/* Switch box for referral details */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '1rem' }}>
            <input
              type="checkbox"
              id="ref-available-checkbox"
              checked={referralAvailable}
              onChange={(e) => setReferralAvailable(e.target.checked)}
              style={{ width: '16px', height: '16px', cursor: 'pointer', accentColor: 'var(--primary)' }}
            />
            <label htmlFor="ref-available-checkbox" style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-secondary)', cursor: 'pointer' }}>
              I can offer a referral / reference slot to NSUT juniors
            </label>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default OpportunitiesPage;
