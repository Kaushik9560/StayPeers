import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, Mail, Lock } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

export const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError('Please fill in all fields');
      return;
    }
    
    // Perform mock login
    login(email, password);
    navigate('/feed');
  };

  return (
    <div className="card animate-fade-in" style={{ maxWidth: '400px', width: '100%', padding: '2.5rem 2rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <div 
          className="sidebar-logo-icon" 
          style={{ width: '44px', height: '44px', fontSize: '1.4rem', margin: '0 auto 1rem auto' }}
        >
          S
        </div>
        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', letterSpacing: '-0.02em', marginBottom: '0.25rem' }}>
          Welcome back
        </h2>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
          Log in with your verified NSUT credentials
        </p>
      </div>

      {error && (
        <div 
          style={{ 
            backgroundColor: 'var(--danger-light)', 
            color: 'var(--danger)', 
            padding: '0.75rem', 
            borderRadius: 'var(--radius-md)', 
            fontSize: '0.8rem', 
            fontWeight: '500', 
            marginBottom: '1rem' 
          }}
        >
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <Input
          label="NSUT Webmail / Email"
          type="email"
          placeholder="yourname.branch22@nsut.ac.in"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <Input
          label="Password"
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1.25rem' }}>
          <a href="#" style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: '600' }}>
            Forgot password?
          </a>
        </div>

        <Button type="submit" full size="md">
          Sign In
        </Button>
      </form>

      <div style={{ position: 'relative', textAlign: 'center', margin: '1.5rem 0' }}>
        <hr style={{ border: 'none', borderTop: '1px solid var(--border-light)' }} />
        <span 
          style={{ 
            position: 'absolute', 
            top: '50%', 
            left: '50%', 
            transform: 'translate(-50%, -50%)', 
            backgroundColor: 'white', 
            padding: '0 0.5rem', 
            fontSize: '0.75rem', 
            color: 'var(--text-muted)' 
          }}
        >
          Or continue with
        </span>
      </div>

      <button 
        type="button" 
        onClick={handleSubmit} // Dummy action
        className="btn btn-outline btn-full"
        style={{ fontSize: '0.85rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
      >
        <svg style={{ width: '16px', height: '16px' }} viewBox="0 0 24 24">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z"/>
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
        </svg>
        <span>NSUT Google Workspace</span>
      </button>

      <p style={{ textAlign: 'center', fontSize: '0.825rem', marginTop: '1.5rem', color: 'var(--text-secondary)' }}>
        New to StayPeers?{' '}
        <Link to="/register" style={{ color: 'var(--primary)', fontWeight: '700' }}>
          Create an account
        </Link>
      </p>
    </div>
  );
};

export default LoginPage;
