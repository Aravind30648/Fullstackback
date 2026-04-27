import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { LogOut, GraduationCap, Menu, X, Bell } from 'lucide-react';
import { useState } from 'react';
import { getInitials } from '../utils/helpers';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, height: '70px', zIndex: 200,
      background: 'rgba(10,14,26,0.95)', backdropFilter: 'blur(20px)',
      borderBottom: '1px solid rgba(255,255,255,0.08)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 1.5rem', gap: '1rem',
    }}>
      {/* Logo */}
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
        <div style={{
          width: 40, height: 40, borderRadius: 10,
          background: 'linear-gradient(135deg, #003366, #004d99)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          border: '2px solid rgba(255,184,0,0.4)', fontSize: '1.2rem',
        }}>🎓</div>
        <div>
          <div style={{ fontFamily: 'Outfit', fontWeight: 800, fontSize: '1rem', color: '#f0f4ff' }}>
            KL <span style={{ color: '#FFB800' }}>University</span>
          </div>
          <div style={{ fontSize: '0.62rem', color: '#5a6478', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            Project Hub
          </div>
        </div>
      </Link>

      {/* Right section */}
      {isAuthenticated() ? (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '0.5rem',
            padding: '0.4rem 0.9rem', borderRadius: 20,
            background: 'rgba(255,184,0,0.08)', border: '1px solid rgba(255,184,0,0.2)',
          }}>
            <div style={{
              width: 30, height: 30, borderRadius: '50%',
              background: 'linear-gradient(135deg, #003366, #FFB800)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '0.7rem', fontWeight: 700, color: '#fff',
            }}>
              {getInitials(user?.name)}
            </div>
            <div style={{ display: 'none' }} className="nav-user-info">
              <div style={{ fontSize: '0.82rem', fontWeight: 600, color: '#f0f4ff' }}>{user?.name}</div>
              <div style={{ fontSize: '0.7rem', color: '#FFB800', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {user?.role}
              </div>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="btn btn-secondary btn-sm"
            style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}
          >
            <LogOut size={15} />
            <span>Logout</span>
          </button>
        </div>
      ) : (
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <Link to="/login" className="btn btn-secondary btn-sm">Login</Link>
          <Link to="/register" className="btn btn-primary btn-sm">Register</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
