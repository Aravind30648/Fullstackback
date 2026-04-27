import { Link } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { ArrowRight, Shield, BookOpen, TrendingUp, Star, ChevronRight } from 'lucide-react';
import '../styles/auth.css';

const features = [
  { icon: '📁', title: 'Project Tracking', desc: 'Upload and manage your academic projects with milestone tracking and progress visualization.' },
  { icon: '🎨', title: 'Portfolio Builder', desc: 'Build a professional portfolio showcasing your skills, achievements, and best work.' },
  { icon: '📊', title: 'Progress Analytics', desc: 'Track your project completion rates and get insights on your academic journey.' },
  { icon: '💬', title: 'Expert Feedback', desc: 'Receive detailed feedback and grades from faculty on your submitted projects.' },
];

const stats = [
  { value: '500+', label: 'Students' },
  { value: '1200+', label: 'Projects' },
  { value: '50+', label: 'Faculty' },
  { value: '95%', label: 'Satisfaction' },
];

const Landing = () => {
  const { isAuthenticated, isAdmin } = useAuth();

  const dashboardLink = isAuthenticated()
    ? (isAdmin() ? '/admin/dashboard' : '/student/dashboard')
    : null;

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', overflowX: 'hidden' }}>
      {/* Hero Section */}
      <section style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center',
        justifyContent: 'center', position: 'relative', padding: '6rem 2rem 4rem',
        textAlign: 'center',
      }}>
        {/* Background orbs */}
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
          <div style={{ position: 'absolute', width: 600, height: 600, borderRadius: '50%', background: '#003366', filter: 'blur(120px)', opacity: 0.2, top: -200, right: -200, animation: 'float 8s ease-in-out infinite' }} />
          <div style={{ position: 'absolute', width: 400, height: 400, borderRadius: '50%', background: '#FFB800', filter: 'blur(100px)', opacity: 0.08, bottom: -100, left: -100, animation: 'float 10s ease-in-out infinite reverse' }} />
          <div style={{ position: 'absolute', width: 800, height: 1, background: 'linear-gradient(90deg, transparent, rgba(255,184,0,0.3), transparent)', top: '40%', left: 0, right: 0 }} />
        </div>

        <div style={{ maxWidth: 800, position: 'relative', animation: 'slideUp 0.8s ease' }}>
          {/* Badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            background: 'rgba(255,184,0,0.1)', border: '1px solid rgba(255,184,0,0.3)',
            borderRadius: 20, padding: '0.4rem 1rem', marginBottom: '2rem',
            fontSize: '0.82rem', color: '#FFB800', fontWeight: 600,
          }}>
            <Star size={14} fill="#FFB800" /> KL University Official Platform
          </div>

          <h1 style={{
            fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', fontWeight: 900,
            fontFamily: 'Outfit', lineHeight: 1.1, marginBottom: '1.5rem',
          }}>
            Showcase Your{' '}
            <span style={{
              background: 'linear-gradient(135deg, #FFB800, #ff8c00)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}>Academic Journey</span>
            <br />at KL University
          </h1>

          <p style={{ fontSize: '1.15rem', color: 'var(--text-secondary)', maxWidth: 600, margin: '0 auto 2.5rem', lineHeight: 1.7 }}>
            The official platform for students to track projects, build portfolios, and receive faculty feedback. 
            Turn your coursework into a professional showcase.
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            {dashboardLink ? (
              <Link to={dashboardLink} className="btn btn-primary btn-lg">
                Go to Dashboard <ArrowRight size={18} />
              </Link>
            ) : (
              <>
                <Link to="/register" className="btn btn-primary btn-lg">
                  Get Started <ArrowRight size={18} />
                </Link>
                <Link to="/login" className="btn btn-secondary btn-lg">
                  Sign In
                </Link>
              </>
            )}
          </div>

          {/* Stats Row */}
          <div style={{
            display: 'flex', gap: '2rem', justifyContent: 'center',
            marginTop: '4rem', flexWrap: 'wrap',
          }}>
            {stats.map(s => (
              <div key={s.label} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', fontWeight: 800, fontFamily: 'Outfit', color: '#FFB800' }}>{s.value}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: '5rem 2rem', background: 'rgba(255,255,255,0.02)', borderTop: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '2.2rem', fontWeight: 800, fontFamily: 'Outfit', marginBottom: '0.75rem' }}>
              Everything You <span style={{ color: '#FFB800' }}>Need</span>
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>
              A complete platform for academic project management and portfolio building.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
            {features.map(f => (
              <div key={f.title} className="card" style={{ padding: '2rem', cursor: 'default' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{f.icon}</div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.5rem' }}>{f.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.6 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '5rem 2rem', textAlign: 'center' }}>
        <div style={{
          maxWidth: 600, margin: '0 auto',
          background: 'linear-gradient(135deg, rgba(0,51,102,0.4), rgba(255,184,0,0.05))',
          border: '1px solid rgba(255,184,0,0.2)',
          borderRadius: 'var(--radius-xl)', padding: '3rem 2rem',
        }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, fontFamily: 'Outfit', marginBottom: '1rem' }}>
            Ready to <span style={{ color: '#FFB800' }}>Start?</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
            Join KL University's project management platform today.
          </p>
          {!isAuthenticated() && (
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/register" className="btn btn-primary">Register as Student <ChevronRight size={16} /></Link>
              <Link to="/login" className="btn btn-secondary">Admin Login</Link>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid var(--border)', padding: '2rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
        © 2024 KL University — Project & Portfolio Hub. All rights reserved.
      </footer>
    </div>
  );
};

export default Landing;
