import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { NSUT_BRANCHES, USER_ROLES } from '../../utils/constants';

export const RegisterPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [branch, setBranch] = useState('');
  const [batch, setBatch] = useState('');
  const [role, setRole] = useState('Student');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!name || !email || !branch || !batch || !password) {
      setError('Please fill in all required fields.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (!email.endsWith('@nsut.ac.in') && role === 'Student') {
      setError('Students must register with their official @nsut.ac.in email.');
      return;
    }

    // Register user mock action
    register({
      name,
      email,
      branch,
      batch,
      role,
      bio: `NSUT ${branch} ${role === 'Student' ? 'Student' : 'Alumni'}, Batch of ${batch}.`
    });

    navigate('/feed');
  };

  return (
    <div className="card animate-fade-in" style={{ maxWidth: '500px', width: '100%', padding: '2.5rem 2rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
        <div className="sidebar-logo-icon" style={{ width: '40px', height: '40px', fontSize: '1.25rem', margin: '0 auto 0.75rem auto' }}>
          S
        </div>
        <h2 style={{ fontSize: '1.35rem', fontWeight: '800', letterSpacing: '-0.025em', marginBottom: '0.25rem' }}>
          Create your account
        </h2>
        <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary)' }}>
          Join StayPeers to connect with your NSUT colleagues
        </p>
      </div>

      {error && (
        <div style={{ backgroundColor: 'var(--danger-light)', color: 'var(--danger)', padding: '0.75rem', borderRadius: 'var(--radius-md)', fontSize: '0.8rem', fontWeight: '500', marginBottom: '1rem' }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }} className="grid-2">
          <Input
            label="Full Name"
            placeholder="Kaushal Sharma"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <Input
            label="Role"
            type="select"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            options={USER_ROLES}
            required
          />
        </div>

        <Input
          label={role === 'Student' ? "NSUT Email (Official)" : "Email Address"}
          type="email"
          placeholder={role === 'Student' ? "yourname.branch22@nsut.ac.in" : "email@domain.com"}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }} className="grid-2">
          <Input
            label="Branch"
            type="select"
            placeholder="Select Branch"
            value={branch}
            onChange={(e) => setBranch(e.target.value)}
            options={NSUT_BRANCHES}
            required
          />
          <Input
            label={role === 'Student' ? "Graduation Year" : "Graduation Batch"}
            type="select"
            placeholder="Select Batch"
            value={batch}
            onChange={(e) => setBatch(e.target.value)}
            options={["2023", "2024", "2025", "2026", "2027", "2028"]}
            required
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }} className="grid-2">
          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <Input
            label="Confirm Password"
            type="password"
            placeholder="••••••••"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
        </div>

        <Button type="submit" full size="md" style={{ marginTop: '0.75rem' }}>
          Register Now
        </Button>
      </form>

      <p style={{ textAlign: 'center', fontSize: '0.825rem', marginTop: '1.25rem', color: 'var(--text-secondary)' }}>
        Already have an account?{' '}
        <Link to="/login" style={{ color: 'var(--primary)', fontWeight: '700' }}>
          Sign In
        </Link>
      </p>
    </div>
  );
};

export default RegisterPage;
