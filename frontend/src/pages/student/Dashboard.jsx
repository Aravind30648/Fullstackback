import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';
import projectService from '../../api/projectService';
import { useToast } from '../../hooks/useToast';
import ToastContainer from '../../components/Toast';
import Loader, { SkeletonCard } from '../../components/Loader';
import { getStatusBadgeClass, getStatusLabel, formatDate, parseMilestones, truncate } from '../../utils/helpers';
import { PlusCircle, FolderOpen, CheckCircle, Clock, TrendingUp, ExternalLink } from 'lucide-react';

const StudentDashboard = () => {
  const { user } = useAuth();
  const { toasts, removeToast } = useToast();
  const [projects, setProjects] = useState([]);
  const [stats, setStats] = useState({ total: 0, completed: 0, inProgress: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [projs, st] = await Promise.all([
          projectService.getMyProjects(),
          projectService.getMyStats(),
        ]);
        setProjects(projs);
        setStats(st);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const recent = projects.slice(0, 3);

  return (
    <div className="animate-fade-in">
      <ToastContainer toasts={toasts} removeToast={removeToast} />

      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">
            Welcome, <span>{user?.name?.split(' ')[0]}</span> 👋
          </h1>
          <p className="page-subtitle">Here's an overview of your academic projects</p>
        </div>
        <Link to="/student/projects/add" className="btn btn-primary">
          <PlusCircle size={16} /> New Project
        </Link>
      </div>

      {/* Stats */}
      {loading ? (
        <div className="stats-grid">
          {[1,2,3].map(i => <div key={i} className="skeleton" style={{ height: 120, borderRadius: 16 }} />)}
        </div>
      ) : (
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-card-icon">📁</div>
            <div className="stat-card-value">{stats.total}</div>
            <div className="stat-card-label">Total Projects</div>
          </div>
          <div className="stat-card">
            <div className="stat-card-icon">✅</div>
            <div className="stat-card-value">{stats.completed}</div>
            <div className="stat-card-label">Completed</div>
          </div>
          <div className="stat-card">
            <div className="stat-card-icon">🔄</div>
            <div className="stat-card-value">{stats.inProgress}</div>
            <div className="stat-card-label">In Progress</div>
          </div>
        </div>
      )}

      {/* Recent Projects */}
      <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Recent Projects</h2>
        <Link to="/student/projects" style={{ color: 'var(--kl-gold)', fontSize: '0.85rem', fontWeight: 600 }}>View All →</Link>
      </div>

      {loading ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.25rem' }}>
          {[1,2,3].map(i => <SkeletonCard key={i} />)}
        </div>
      ) : recent.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📂</div>
          <div className="empty-state-title">No Projects Yet</div>
          <div className="empty-state-text">Start by adding your first academic project!</div>
          <Link to="/student/projects/add" className="btn btn-primary">
            <PlusCircle size={16} /> Add First Project
          </Link>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.25rem' }}>
          {recent.map(p => {
            const milestones = parseMilestones(p.milestones);
            const doneMilestones = milestones.filter(m => m.done).length;
            const progress = milestones.length ? Math.round((doneMilestones / milestones.length) * 100) : 0;
            return (
              <div key={p.id} className="project-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem' }}>
                  <h3 className="project-card-title">{p.title}</h3>
                  <span className={`badge ${getStatusBadgeClass(p.status)}`}>{getStatusLabel(p.status)}</span>
                </div>
                <p className="project-card-desc">{truncate(p.description)}</p>
                <div className="project-card-tech">
                  {p.techStack?.split(',').slice(0, 3).map(t => (
                    <span key={t} className="tech-tag">{t.trim()}</span>
                  ))}
                </div>
                {milestones.length > 0 && (
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                      <span>Progress</span><span>{progress}% ({doneMilestones}/{milestones.length})</span>
                    </div>
                    <div style={{ height: 6, background: 'var(--border)', borderRadius: 3 }}>
                      <div style={{ height: '100%', width: `${progress}%`, background: 'linear-gradient(90deg, var(--kl-navy-light), var(--kl-gold))', borderRadius: 3, transition: 'width 0.5s ease' }} />
                    </div>
                  </div>
                )}
                <div className="project-card-footer">
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{formatDate(p.createdAt)}</span>
                  <Link to={`/student/projects`} className="btn btn-secondary btn-sm">
                    <ExternalLink size={14} /> Details
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default StudentDashboard;
