import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import {
  LayoutDashboard, FolderOpen, PlusCircle, User,
  BookOpen, Users, ListChecks, LogOut,
} from 'lucide-react';

const studentLinks = [
  { to: '/student/dashboard', icon: <LayoutDashboard size={18} />, label: 'Dashboard' },
  { to: '/student/projects', icon: <FolderOpen size={18} />, label: 'My Projects' },
  { to: '/student/projects/add', icon: <PlusCircle size={18} />, label: 'Add Project' },
  { to: '/student/portfolio', icon: <User size={18} />, label: 'Portfolio' },
];

const adminLinks = [
  { to: '/admin/dashboard', icon: <LayoutDashboard size={18} />, label: 'Dashboard' },
  { to: '/admin/projects', icon: <ListChecks size={18} />, label: 'All Projects' },
  { to: '/admin/students', icon: <Users size={18} />, label: 'Students' },
];

const Sidebar = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const links = isAdmin() ? adminLinks : studentLinks;

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <aside className="sidebar">
      {/* User Profile */}
      <div style={{ padding: '0 1rem 1.5rem', borderBottom: '1px solid var(--border)', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: 44, height: 44, borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--kl-navy), var(--kl-gold))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: 800, fontSize: '0.9rem', color: '#fff', flexShrink: 0,
          }}>
            {user?.name?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
          </div>
          <div style={{ overflow: 'hidden' }}>
            <div style={{ fontSize: '0.9rem', fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {user?.name}
            </div>
            <div style={{ fontSize: '0.72rem', color: 'var(--kl-gold)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              {user?.role}
            </div>
            {user?.rollNumber && (
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{user.rollNumber}</div>
            )}
          </div>
        </div>
      </div>

      {/* Nav Links */}
      <nav className="sidebar-nav">
        <div className="sidebar-section-title">Navigation</div>
        {links.map(link => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => `sidebar-link${isActive ? ' active' : ''}`}
          >
            {link.icon}
            {link.label}
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <div style={{ position: 'absolute', bottom: '1.5rem', left: 0, right: 0, padding: '0 1rem' }}>
        <button
          onClick={handleLogout}
          className="sidebar-link"
          style={{ width: '100%', background: 'rgba(239,68,68,0.08)', color: '#ef4444', border: '1px solid rgba(239,68,68,0.2)' }}
        >
          <LogOut size={18} />
          Sign Out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
