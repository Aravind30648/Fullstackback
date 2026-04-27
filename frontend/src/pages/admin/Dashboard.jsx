import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import projectService from '../../api/projectService';
import { useToast } from '../../hooks/useToast';
import ToastContainer from '../../components/Toast';
import { SkeletonCard } from '../../components/Loader';
import { Users, FolderOpen, Clock, CheckCircle, TrendingUp, ArrowRight } from 'lucide-react';
import { getStatusBadgeClass, getStatusLabel, formatDate } from '../../utils/helpers';

const AdminDashboard = () => {
  const { toasts, removeToast } = useToast();
  const [stats, setStats] = useState({ totalStudents: 0, totalProjects: 0, underReview: 0 });
  const [recentProjects, setRecentProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [s, projects] = await Promise.all([
          projectService.getAdminStats(),
          projectService.getAllProjects(),
        ]);
        setStats(s);
        setRecentProjects(projects.slice(0, 5));
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const statCards = [
    { icon: '👥', label: 'Total Students', value: stats.totalStudents, color: '#3b82f6' },
    { icon: '📁', label: 'Total Projects', value: stats.totalProjects, color: '#FFB800' },
    { icon: '🔍', label: 'Under Review', value: stats.underReview, color: '#8b5cf6' },
    { icon: '✅', label: 'Review Rate', value: stats.totalProjects > 0 ? `${Math.round((stats.underReview / stats.totalProjects) * 100)}%` : '0%', color: '#10b981' },
  ];

  return (
    <div className="animate-fade-in">
      <ToastContainer toasts={toasts} removeToast={removeToast} />
      <div className="page-header">
        <div>
          <h1 className="page-title">Admin <span>Dashboard</span></h1>
          <p className="page-subtitle">Overview of all student projects and submissions</p>
        </div>
        <Link to="/admin/projects" className="btn btn-primary">
          <FolderOpen size={16} /> View All Projects
        </Link>
      </div>

      {/* Stats */}
      {loading ? (
        <div className="stats-grid">{[1,2,3,4].map(i => <div key={i} className="skeleton" style={{ height: 120, borderRadius: 16 }} />)}</div>
      ) : (
        <div className="stats-grid">
          {statCards.map(s => (
            <div key={s.label} className="stat-card">
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: s.color, borderRadius: '16px 16px 0 0' }} />
              <div className="stat-card-icon">{s.icon}</div>
              <div className="stat-card-value" style={{ color: s.color }}>{s.value}</div>
              <div className="stat-card-label">{s.label}</div>
            </div>
          ))}
        </div>
      )}

      {/* Recent Submissions */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Recent Submissions</h2>
        <Link to="/admin/projects" style={{ color: 'var(--kl-gold)', fontSize: '0.85rem', fontWeight: 600 }}>View All →</Link>
      </div>

      {loading ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {[1,2,3].map(i => <div key={i} className="skeleton" style={{ height: 72, borderRadius: 12 }} />)}
        </div>
      ) : recentProjects.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📭</div>
          <div className="empty-state-title">No Projects Yet</div>
          <div className="empty-state-text">Student submissions will appear here.</div>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Project</th>
                <th>Student</th>
                <th>Tech Stack</th>
                <th>Status</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {recentProjects.map(p => (
                <tr key={p.id}>
                  <td style={{ fontWeight: 600, maxWidth: 200 }}>{p.title}</td>
                  <td style={{ color: 'var(--text-secondary)' }}>{p.student?.name}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap' }}>
                      {p.techStack?.split(',').slice(0, 2).map(t => (
                        <span key={t} className="tech-tag">{t.trim()}</span>
                      ))}
                    </div>
                  </td>
                  <td><span className={`badge ${getStatusBadgeClass(p.status)}`}>{getStatusLabel(p.status)}</span></td>
                  <td style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>{formatDate(p.createdAt)}</td>
                  <td>
                    <Link to={`/admin/projects/${p.id}`} className="btn btn-secondary btn-sm">
                      Review <ArrowRight size={13} />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
