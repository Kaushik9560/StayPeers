import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  GraduationCap, 
  Megaphone, 
  Sparkles, 
  Briefcase, 
  ShieldCheck, 
  ArrowRight,
  CheckCircle2,
  Users
} from 'lucide-react';
import Button from '../../components/common/Button';

export const LandingPage = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: GraduationCap,
      title: "Verified Mentorship",
      desc: "Connect 1-on-1 with seniors and alumni working at Google, Microsoft, Qualcomm, and more for career guidance."
    },
    {
      icon: Megaphone,
      title: "Official & Club Notices",
      desc: "Get exams schedules, placement drives, and official circulars sorted by urgency and categories instantly."
    },
    {
      icon: Sparkles,
      title: "Lost & Found Log",
      desc: "Quickly report lost valuables or search items deposited at campus gates with verified claim validation."
    },
    {
      icon: Briefcase,
      title: "Referral & Opportunities Hub",
      desc: "Access exclusive off-campus referrals, hackathons coordination boards, and society project invites."
    }
  ];

  return (
    <div style={{ backgroundColor: 'var(--bg-app)', width: '100%', minHeight: '100vh', display: 'flex', flexDirection: 'column' }} className="animate-fade-in">
      {/* Header navbar */}
      <header style={{ position: 'sticky', top: 0, left: 0, right: 0, height: '70px', backgroundColor: 'rgba(255, 255, 255, 0.8)', backdropFilter: 'blur(8px)', borderBottom: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 2rem', zIndex: 100 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div className="sidebar-logo-icon" style={{ width: '32px', height: '32px', fontSize: '1.1rem' }}>S</div>
          <span style={{ fontWeight: '800', fontSize: '1.2rem', letterSpacing: '-0.02em' }}>StayPeers</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Button onClick={() => navigate('/login')} variant="outline" size="sm">Login</Button>
          <Button onClick={() => navigate('/register')} size="sm">Join Community</Button>
        </div>
      </header>

      {/* Hero Section */}
      <section style={{ padding: '6rem 2rem 5rem 2rem', textAlign: 'center', maxWidth: '850px', margin: '0 auto' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'var(--primary-light)', color: 'var(--primary)', padding: '0.4rem 1rem', borderRadius: 'var(--radius-round)', fontSize: '0.8rem', fontWeight: '600', marginBottom: '1.5rem' }}>
          <ShieldCheck size={14} />
          <span>Exclusive for NSUT Students & Alumni</span>
        </div>
        <h1 style={{ fontSize: '3rem', fontWeight: '800', letterSpacing: '-0.03em', lineHeight: '1.15', color: 'var(--text-primary)', marginBottom: '1.25rem' }}>
          Your trusted <span style={{ color: 'var(--primary)' }}>NSUT peer network</span> for guidance, growth, and community.
        </h1>
        <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '2.5rem' }}>
          StayPeers connects juniors, seniors, and alumni under a verified campus directory. Simplify mentorship requests, track official notices, report lost items, and source job referrals.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
          <Button onClick={() => navigate('/register')} size="lg" icon={ArrowRight}>Get Started</Button>
          <Button onClick={() => navigate('/login')} variant="outline" size="lg">Explore Feed</Button>
        </div>
      </section>

      {/* Feature grid */}
      <section style={{ backgroundColor: 'white', padding: '5rem 2rem', borderTop: '1px solid var(--border-light)', borderBottom: '1px solid var(--border-light)' }}>
        <div style={{ maxWidth: 'var(--max-content-width)', margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '3rem', fontWeight: '800', letterSpacing: '-0.02em' }}>
            Built around real campus utility
          </h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            {features.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <div key={idx} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ width: '42px', height: '42px', backgroundColor: 'var(--primary-light)', color: 'var(--primary)', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', alignSelf: 'flex-start', justifyContent: 'center', flexShrink: 0 }}>
                    <Icon size={20} />
                  </div>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: '700' }}>{feat.title}</h3>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>{feat.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works & Trust */}
      <section style={{ padding: '5rem 2rem', maxWidth: 'var(--max-content-width)', margin: '0 auto', width: '100%' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontWeight: '800', letterSpacing: '-0.02em', marginBottom: '1.5rem', lineHeight: '1.2' }}>
              Only verified members. No spammers.
            </h2>
            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '2rem' }}>
              We keep the platform safe and professional by enforcing campus authentication. Learn how we verify every user:
            </p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                "NSUT domain email verification (@nsut.ac.in)",
                "Alumni validation through graduation year checks",
                "Strict community guidelines with peer reporting"
              ].map((step, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <CheckCircle2 size={18} style={{ color: 'var(--success)' }} />
                  <span style={{ fontSize: '0.9rem', fontWeight: '500' }}>{step}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card" style={{ backgroundColor: 'var(--primary-light)', borderColor: 'var(--primary-light-hover)', display: 'flex', flexDirection: 'column', gap: '1.5rem', padding: '2rem' }}>
            <h3 style={{ color: 'var(--primary)', fontWeight: '800' }}>Join 1,200+ Peers</h3>
            <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
              "StayPeers helped me secure a mock interview with an alum working at Microsoft, which eventually helped me clear my actual technical loops. It's the best thing to happen to NSUT juniors!"
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '600' }}>RS</div>
              <div>
                <div style={{ fontSize: '0.85rem', fontWeight: '700' }}>Riya Sen</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>COE Student, Batch of 2025</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ marginTop: 'auto', borderTop: '1px solid var(--border-light)', padding: '2rem', backgroundColor: 'white', textAlign: 'center' }}>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          © {new Date().getFullYear()} StayPeers. Designed for Netaji Subhas University of Technology (NSUT), Delhi.
        </p>
      </footer>
    </div>
  );
};

export default LandingPage;
