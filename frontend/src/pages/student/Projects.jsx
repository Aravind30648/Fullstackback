import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import projectService from '../../api/projectService';
import { useToast } from '../../hooks/useToast';
import ToastContainer from '../../components/Toast';
import Modal from '../../components/Modal';
import { SkeletonCard } from '../../components/Loader';
import { getStatusBadgeClass, getStatusLabel, formatDate, parseMilestones, truncate } from '../../utils/helpers';
import { PlusCircle, Search, Edit2, Trash2, Github, ExternalLink, MessageSquare } from 'lucide-react';

const Projects = () => {
  const navigate = useNavigate();
  const { toasts, removeToast, success, error: toastError } = useToast();
  const [projects, setProjects] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [deleteModal, setDeleteModal] = useState({ open: false, id: null, title: '' });
  const [deleting, setDeleting] = useState(false);

  const fetchProjects = async () => {
    try {
      const data = await projectService.getMyProjects();
      setProjects(data);
      setFiltered(data);
    } catch (e) {
      toastError('Error', e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProjects(); }, []);

  useEffect(() => {
    let result = projects;
    if (search) result = result.filter(p => p.title.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase()));
    if (statusFilter !== 'ALL') result = result.filter(p => p.status === statusFilter);
    setFiltered(result);
  }, [search, statusFilter, projects]);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await projectService.deleteProject(deleteModal.id);
      success('Deleted', `"${deleteModal.title}" has been deleted`);
      setDeleteModal({ open: false, id: null, title: '' });
      fetchProjects();
    } catch (e) {
      toastError('Error', e.message);
    } finally {
      setDeleting(false);
    }
  };

  const statuses = ['ALL', 'PENDING', 'IN_PROGRESS', 'UNDER_REVIEW', 'COMPLETED', 'REJECTED'];

  return (
    <div className="animate-fade-in">
      <ToastContainer toasts={toasts} removeToast={removeToast} />
      <Modal isOpen={deleteModal.open} onClose={() => setDeleteModal({ open: false, id: null, title: '' })} title="Delete Project"
        footer={<><button className="btn btn-secondary" onClick={() => setDeleteModal({ open: false, id: null, title: '' })}>Cancel</button><button className="btn btn-danger" onClick={handleDelete} disabled={deleting}>{deleting ? 'Deleting...' : 'Delete'}</button></>}>
        <p style={{ color: 'var(--text-secondary)' }}>Are you sure you want to delete <strong style={{ color: 'var(--text-primary)' }}>"{deleteModal.title}"</strong>? This action cannot be undone.</p>
      </Modal>

      <div className="page-header">
        <div>
          <h1 className="page-title">My <span>Projects</span></h1>
          <p className="page-subtitle">{projects.length} project{projects.length !== 1 ? 's' : ''} total</p>
        </div>
        <Link to="/student/projects/add" className="btn btn-primary"><PlusCircle size={16} />Add Project</Link>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
        <div className="search-bar" style={{ flex: 1, minWidth: 220 }}>
          <Search size={16} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search projects..." />
        </div>
        <select className="form-select" style={{ width: 'auto' }} value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
          {statuses.map(s => <option key={s} value={s}>{s === 'ALL' ? 'All Status' : getStatusLabel(s)}</option>)}
        </select>
      </div>

      {loading ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.25rem' }}>
          {[1,2,3,4].map(i => <SkeletonCard key={i} />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🔍</div>
          <div className="empty-state-title">{search || statusFilter !== 'ALL' ? 'No results found' : 'No Projects Yet'}</div>
          <div className="empty-state-text">{search || statusFilter !== 'ALL' ? 'Try adjusting your filters.' : 'Add your first project to get started!'}</div>
          {!search && statusFilter === 'ALL' && <Link to="/student/projects/add" className="btn btn-primary"><PlusCircle size={16} />Add Project</Link>}
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.25rem' }}>
          {filtered.map(p => {
            const milestones = parseMilestones(p.milestones);
            const done = milestones.filter(m => m.done).length;
            const pct = milestones.length ? Math.round((done / milestones.length) * 100) : 0;
            return (
              <div key={p.id} className="project-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem' }}>
                  <h3 className="project-card-title">{p.title}</h3>
                  <span className={`badge ${getStatusBadgeClass(p.status)}`}>{getStatusLabel(p.status)}</span>
                </div>
                <p className="project-card-desc">{truncate(p.description)}</p>
                <div className="project-card-tech">
                  {p.techStack?.split(',').slice(0, 4).map(t => <span key={t} className="tech-tag">{t.trim()}</span>)}
                </div>
                {milestones.length > 0 && (
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.3rem' }}>
                      <span>Milestones</span><span>{done}/{milestones.length} done</span>
                    </div>
                    <div style={{ height: 5, background: 'var(--border)', borderRadius: 3 }}>
                      <div style={{ height: '100%', width: `${pct}%`, background: 'linear-gradient(90deg, var(--kl-navy-light), var(--kl-gold))', borderRadius: 3 }} />
                    </div>
                  </div>
                )}
                {p.feedbacks?.length > 0 && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', color: 'var(--kl-gold)' }}>
                    <MessageSquare size={13} />{p.feedbacks.length} feedback{p.feedbacks.length > 1 ? 's' : ''} received
                  </div>
                )}
                <div className="project-card-footer">
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{formatDate(p.createdAt)}</span>
                  <div style={{ display: 'flex', gap: '0.4rem' }}>
                    {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm"><Github size={13} /></a>}
                    <button className="btn btn-secondary btn-sm" onClick={() => navigate(`/student/projects/edit/${p.id}`)}><Edit2 size={13} /></button>
                    <button className="btn btn-danger btn-sm" onClick={() => setDeleteModal({ open: true, id: p.id, title: p.title })}><Trash2 size={13} /></button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Projects;
