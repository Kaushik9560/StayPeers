import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, GraduationCap, ArrowRight, BookOpen, Clock, HelpCircle, CheckCircle2 } from 'lucide-react';
import { useAppState } from '../../app/providers';
import Avatar from '../../components/common/Avatar';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { MOCK_MENTORS } from '../../utils/mockData';

export const MentorshipPage = () => {
  const { addMentorshipRequest, mentorshipRequests } = useAppState();
  const navigate = useNavigate();

  // Search & Filter state
  const [selectedDomain, setSelectedDomain] = useState('All');

  // Request Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedMentor, setSelectedMentor] = useState(null);
  const [topic, setTopic] = useState('');
  const [message, setMessage] = useState('');
  const [successToast, setSuccessToast] = useState(false);

  const domains = ['All', 'Software Development (DSA / System Design)', 'Web Dev & UI/UX Design', 'Core Electronics & Embedded Systems'];

  const filteredMentors = selectedDomain === 'All'
    ? MOCK_MENTORS
    : MOCK_MENTORS.filter(m => m.domain === selectedDomain);

  const handleOpenModal = (mentor) => {
    setSelectedMentor(mentor);
    setIsModalOpen(true);
  };

  const handleModalSubmit = (e) => {
    e.preventDefault();
    if (!topic || !message || !selectedMentor) return;

    addMentorshipRequest(selectedMentor.id, topic, message);
    setIsModalOpen(false);
    setTopic('');
    setMessage('');
    
    // Show quick success notice
    setSuccessToast(true);
    setTimeout(() => setSuccessToast(false), 4000);
  };

  return (
    <div className="page-container animate-fade-in" style={{ flexDirection: 'column' }}>
      {/* Header Banner */}
      <div 
        className="card" 
        style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          background: 'linear-gradient(135deg, #e0e7ff, #e0e7ff 40%, #eef2ff)',
          borderColor: 'var(--primary-light)',
          padding: '2rem',
          flexWrap: 'wrap',
          gap: '1.5rem'
        }}
      >
        <div style={{ flex: 1, minWidth: '300px' }}>
          <h2 style={{ color: 'var(--primary)', fontWeight: '800', letterSpacing: '-0.02em', marginBottom: '0.5rem' }}>
            NSUT Alumni Mentorship Circle
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6', maxWidth: '600px' }}>
            Book 1-on-1 calls with verified seniors and graduates. Get advice on FAANG interviews, research opportunities, resume updates, and placements strategies.
          </p>
        </div>
        
        <button 
          onClick={() => navigate('/mentorship/requests')} 
          className="btn btn-primary"
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
        >
          <span>View My Requests ({mentorshipRequests.length})</span>
          <ArrowRight size={16} />
        </button>
      </div>

      {/* Success alert message */}
      {successToast && (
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
            marginTop: '1.5rem',
            fontWeight: '600',
            fontSize: '0.9rem'
          }}
        >
          <CheckCircle2 size={18} />
          <span>Your mentorship application has been sent successfully! The mentor will review your profile.</span>
        </div>
      )}

      {/* Domain selection list */}
      <div style={{ margin: '2rem 0 1.5rem 0' }}>
        <h3 style={{ fontSize: '1.05rem', fontWeight: '700', marginBottom: '1rem' }}>Filter by Domain</h3>
        <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
          {domains.map((dom, i) => (
            <button
              key={i}
              onClick={() => setSelectedDomain(dom)}
              className={`btn ${selectedDomain === dom ? 'btn-primary' : 'btn-outline'} btn-sm`}
              style={{ whiteSpace: 'nowrap', borderRadius: 'var(--radius-round)' }}
            >
              {dom === 'All' ? 'All Domains' : dom.split(' (')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Mentor Discovery Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '1.5rem' }} className="grid-2">
        {filteredMentors.map((mentor) => (
          <div key={mentor.id} className="card card-hover" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            
            {/* Header info */}
            <div className="flex gap-3" style={{ alignItems: 'flex-start' }}>
              <Avatar src={mentor.user.avatar} name={mentor.user.name} size="lg" />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="flex align-center gap-2">
                  <span style={{ fontWeight: '700', fontSize: '1rem' }}>{mentor.user.name}</span>
                  <Badge label={mentor.user.role} type={mentor.user.role} />
                </div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', fontWeight: '600' }}>
                  {mentor.user.designation} at {mentor.user.company}
                </span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  NSUT {mentor.user.branch} • Batch of {mentor.user.batch}
                </span>
              </div>
              <div className="flex align-center gap-1" style={{ color: 'var(--warning)', fontWeight: '700', fontSize: '0.9rem' }}>
                <Star size={16} fill="var(--warning)" />
                <span>{mentor.rating}</span>
              </div>
            </div>

            {/* Specialties & domains */}
            <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '0.75rem' }}>
              <div className="flex align-center gap-1" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                <BookOpen size={14} />
                <span style={{ fontWeight: '600' }}>{mentor.domain}</span>
              </div>
              <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                {mentor.topics.map((t, idx) => (
                  <span key={idx} style={{ fontSize: '0.75rem', backgroundColor: 'var(--bg-input)', padding: '0.2rem 0.5rem', borderRadius: 'var(--radius-sm)' }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Time / Availability */}
            <div className="flex align-center gap-1" style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
              <Clock size={14} />
              <span>Availability: <strong>{mentor.availability}</strong></span>
            </div>

            {/* CTA action */}
            <button 
              onClick={() => handleOpenModal(mentor)} 
              className="btn btn-secondary btn-sm"
              style={{ marginTop: 'auto', width: '100%' }}
            >
              <GraduationCap size={16} />
              <span>Request Guidance Slot</span>
            </button>
          </div>
        ))}
      </div>

      {/* Mentorship Request Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedMentor ? `Request Guidance from ${selectedMentor.user.name}` : ''}
        footer={
          <>
            <Button onClick={() => setIsModalOpen(false)} variant="outline" size="sm">Cancel</Button>
            <Button onClick={handleModalSubmit} size="sm">Submit Request</Button>
          </>
        }
      >
        {selectedMentor && (
          <form onSubmit={handleModalSubmit}>
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', marginBottom: '1.25rem', backgroundColor: 'var(--bg-input)', padding: '0.75rem', borderRadius: 'var(--radius-md)' }}>
              <Avatar src={selectedMentor.user.avatar} name={selectedMentor.user.name} size="sm" />
              <div style={{ fontSize: '0.8rem' }}>
                <div style={{ fontWeight: '700' }}>{selectedMentor.user.name}</div>
                <div style={{ color: 'var(--text-secondary)' }}>{selectedMentor.user.designation} at {selectedMentor.user.company}</div>
              </div>
            </div>

            <Input
              label="Mentorship Topic"
              placeholder="e.g., FAANG coding review / Embedded design guidance / Resume critique"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              required
            />

            <Input
              label="Personalized Message"
              type="textarea"
              placeholder="Introduce yourself, describe what struggles/questions you have, and ask if their available slots work."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
              required
            />
          </form>
        )}
      </Modal>
    </div>
  );
};

export default MentorshipPage;
