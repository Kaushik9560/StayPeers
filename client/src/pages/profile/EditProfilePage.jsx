import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

export const EditProfilePage = () => {
  const { currentUser, updateProfile } = useAuth();
  const navigate = useNavigate();

  // Form states
  const [name, setName] = useState(currentUser.name);
  const [bio, setBio] = useState(currentUser.bio || '');
  const [skillsText, setSkillsText] = useState((currentUser.skills || []).join(', '));
  const [interestsText, setInterestsText] = useState((currentUser.interests || []).join(', '));
  const [mentorshipAvailability, setMentorshipAvailability] = useState(currentUser.mentorshipAvailability || false);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Parse comma-separated strings
    const skills = skillsText.split(',').map(s => s.trim()).filter(Boolean);
    const interests = interestsText.split(',').map(s => s.trim()).filter(Boolean);

    updateProfile({
      name,
      bio,
      skills,
      interests,
      mentorshipAvailability
    });

    navigate('/profile');
  };

  return (
    <div className="page-container animate-fade-in" style={{ maxWidth: '600px', margin: '0 auto', flexDirection: 'column' }}>
      <div className="card">
        <h2 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.75rem' }}>
          Edit Profile Information
        </h2>

        <form onSubmit={handleSubmit}>
          <Input
            label="Display Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <Input
            label="Professional Bio"
            type="textarea"
            placeholder="Share a bit about yourself, your goals, or your society coordinates..."
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            rows={4}
          />

          <Input
            label="Skills (comma separated)"
            placeholder="React, C++, Node, DSA, Machine Learning"
            value={skillsText}
            onChange={(e) => setSkillsText(e.target.value)}
          />

          <Input
            label="Interests (comma separated)"
            placeholder="Open Source, Quantitative Trading, Web Technologies"
            value={interestsText}
            onChange={(e) => setInterestsText(e.target.value)}
          />

          {/* Mentorship Availability Switch */}
          {currentUser.role === 'Alumni' || currentUser.batch <= 2025 ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', margin: '1.5rem 0' }}>
              <input
                type="checkbox"
                id="mentorship-checkbox"
                checked={mentorshipAvailability}
                onChange={(e) => setMentorshipAvailability(e.target.checked)}
                style={{
                  width: '18px',
                  height: '18px',
                  cursor: 'pointer',
                  accentColor: 'var(--primary)'
                }}
              />
              <label 
                htmlFor="mentorship-checkbox" 
                style={{ fontSize: '0.9rem', fontWeight: '600', color: 'var(--text-secondary)', cursor: 'pointer' }}
              >
                Available for 1-to-1 student mentorship requests
              </label>
            </div>
          ) : null}

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', borderTop: '1px solid var(--border-light)', paddingTop: '1.25rem', marginTop: '1.25rem' }}>
            <Button onClick={() => navigate('/profile')} variant="outline" size="sm">
              Cancel
            </Button>
            <Button type="submit" size="sm">
              Save Changes
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProfilePage;
