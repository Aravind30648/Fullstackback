import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import projectService from '../../api/projectService';
import { useToast } from '../../hooks/useToast';
import ToastContainer from '../../components/Toast';
import { getStatusBadgeClass, getStatusLabel, formatDate } from '../../utils/helpers';
import { Search, ArrowRight, Filter } from 'lucide-react';

const AllProjects = () => {
  const { toasts, removeToast } = useToast();
  const [projects, setProjects] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  useEffect(() => {
    projectService.getAllProjects()
      .then(data => { setProjects(data); setFiltered(data); })
      .catch(e => console.error(e))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    let res = projects;
    if (search) res = res.filter(p =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.student?.name.toLowerCase().includes(search.toLowerCase())
    );
    if (statusFilter !== 'ALL') res = res.filter(p => p.status === statusFilter);
    setFiltered(res);
  }, [search, statusFilter, projects]);

  const statuses = ['ALL', 'PENDING', 'IN_PROGRESS', 'UNDER_REVIEW', 'COMPLETED', 'REJECTED'];

  return (
    <div className="animate-fade-in">
      <ToastContainer toasts={toasts} removeToast={removeToast} />
      <div className="page-header">
        <div>
          <h1 className="page-title">All <span>Projects</span></h1>
          <p className="page-subtitle">{filtered.length} of {projects.length} projects</p>
        </div>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        <div className="search-bar" style={{ flex: 1, minWidth: 220 }}>
          <Search size={16} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by project name or student..." />
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {statuses.map(s => (
            <button
              key={s}
              className={`btn btn-sm ${statusFilter === s ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setStatusFilter(s)}
              style={{ fontSize: '0.75rem' }}
            >
              {s === 'ALL' ? 'All' : getStatusLabel(s)}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {[1,2,3,4,5].map(i => <div key={i} className="skeleton" style={{ height: 64, borderRadius: 12 }} />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📭</div>
          <div className="empty-state-title">No projects found</div>
          <div className="empty-state-text">Try adjusting your search or filter.</div>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Project Title</th>
                <th>Student</th>
                <th>Roll No.</th>
                <th>Tech Stack</th>
                <th>Status</th>
                <th>Submitted</th>
                <th>Feedback</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p, idx) => (
                <tr key={p.id}>
                  <td style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>{idx + 1}</td>
                  <td style={{ fontWeight: 600, maxWidth: 200 }}>
                    <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 180 }}>{p.title}</div>
                  </td>
                  <td style={{ color: 'var(--text-secondary)' }}>{p.student?.name}</td>
                  <td style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>{p.student?.rollNumber || '—'}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap' }}>
                      {p.techStack?.split(',').slice(0, 2).map(t => (
                        <span key={t} className="tech-tag">{t.trim()}</span>
                      ))}
                    </div>
                  </td>
                  <td><span className={`badge ${getStatusBadgeClass(p.status)}`}>{getStatusLabel(p.status)}</span></td>
                  <td style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>{formatDate(p.createdAt)}</td>
                  <td style={{ textAlign: 'center' }}>
                    <span style={{ fontSize: '0.82rem', color: p.feedbacks?.length ? 'var(--kl-gold)' : 'var(--text-muted)' }}>
                      {p.feedbacks?.length || 0}
                    </span>
                  </td>
                  <td>
                    <Link to={`/admin/projects/${p.id}`} className="btn btn-primary btn-sm">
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

export default AllProjects;
