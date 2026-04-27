import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useAuth } from '../../auth/AuthContext';
import portfolioService from '../../api/portfolioService';
import projectService from '../../api/projectService';
import { useToast } from '../../hooks/useToast';
import { portfolioSchema } from '../../utils/validators';
import ToastContainer from '../../components/Toast';
import Loader from '../../components/Loader';
import { LinkedinIcon, Github, Globe, Award, AlertCircle, Save, Edit2, FolderOpen } from 'lucide-react';
import { getInitials, getStatusBadgeClass, getStatusLabel } from '../../utils/helpers';

const Portfolio = () => {
  const { user } = useAuth();
  const { toasts, removeToast, success, error: toastError } = useToast();
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [projects, setProjects] = useState([]);

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(portfolioSchema),
    mode: 'onChange',
  });

  useEffect(() => {
    const fetch = async () => {
      try {
        const [p, projs] = await Promise.all([
          portfolioService.getMyPortfolio(),
          projectService.getMyProjects(),
        ]);
        reset({
          bio: p.bio || '',
          skills: p.skills || '',
          linkedinUrl: p.linkedinUrl || '',
          githubUrl: p.githubUrl || '',
          websiteUrl: p.websiteUrl || '',
          achievements: p.achievements || '',
        });
        setProjects(projs);
      } catch (e) {
        toastError('Error', e.message);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  const onSubmit = async (data) => {
    try {
      await portfolioService.savePortfolio(data);
      success('Portfolio Saved!', 'Your portfolio has been updated');
      setEditMode(false);
    } catch (e) {
      toastError('Error', e.message);
    }
  };

  if (loading) return <Loader text="Loading portfolio..." />;

  return (
    <div className="animate-fade-in">
      <ToastContainer toasts={toasts} removeToast={removeToast} />
      <div className="page-header">
        <div>
          <h1 className="page-title">My <span>Portfolio</span></h1>
          <p className="page-subtitle">Build and manage your professional profile</p>
        </div>
        <button className="btn btn-primary" onClick={() => setEditMode(v => !v)}>
          {editMode ? 'Cancel' : <><Edit2 size={16} />Edit Portfolio</>}
        </button>
      </div>

      {/* Portfolio Header Card */}
      <div className="card" style={{ marginBottom: '1.5rem', background: 'linear-gradient(135deg, rgba(0,51,102,0.4), rgba(255,184,0,0.05))', borderColor: 'rgba(255,184,0,0.2)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
          <div style={{
            width: 80, height: 80, borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--kl-navy), var(--kl-gold))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.8rem', fontWeight: 800, color: '#fff', flexShrink: 0,
            border: '3px solid rgba(255,184,0,0.4)',
          }}>
            {getInitials(user?.name)}
          </div>
          <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>{user?.name}</h2>
            <div style={{ color: 'var(--kl-gold)', fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Student — KL University
            </div>
            {user?.rollNumber && <div style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>Roll No: {user.rollNumber}</div>}
            <div style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>{user?.email}</div>
          </div>
          <div style={{ marginLeft: 'auto', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            {[
              { icon: <Github size={16}/>, label: 'GitHub', key: 'githubUrl' },
              { icon: <LinkedinIcon size={16}/>, label: 'LinkedIn', key: 'linkedinUrl' },
              { icon: <Globe size={16}/>, label: 'Website', key: 'websiteUrl' },
            ].map(({ icon, label, key }) => (
              <span key={key} className="btn btn-secondary btn-sm" style={{ cursor: 'default', opacity: 0.8 }}>
                {icon} {label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {editMode ? (
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '1.25rem' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--kl-gold)', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border)' }}>Edit Profile</h3>
            <div className="form-group">
              <label className="form-label">Bio</label>
              <textarea {...register('bio')} className={`form-textarea${errors.bio ? ' error' : ''}`} rows={3} placeholder="Tell us about yourself..." />
              {errors.bio && <span className="form-error"><AlertCircle size={12} />{errors.bio.message}</span>}
            </div>
            <div className="form-group">
              <label className="form-label">Skills (comma separated)</label>
              <input {...register('skills')} className="form-input" placeholder="React, Java, Python, ML..." />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">LinkedIn URL</label>
                <input {...register('linkedinUrl')} className={`form-input${errors.linkedinUrl ? ' error' : ''}`} placeholder="https://linkedin.com/in/..." />
                {errors.linkedinUrl && <span className="form-error"><AlertCircle size={12} />{errors.linkedinUrl.message}</span>}
              </div>
              <div className="form-group">
                <label className="form-label">GitHub URL</label>
                <input {...register('githubUrl')} className={`form-input${errors.githubUrl ? ' error' : ''}`} placeholder="https://github.com/..." />
                {errors.githubUrl && <span className="form-error"><AlertCircle size={12} />{errors.githubUrl.message}</span>}
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Website / Portfolio URL</label>
              <input {...register('websiteUrl')} className={`form-input${errors.websiteUrl ? ' error' : ''}`} placeholder="https://yoursite.com" />
              {errors.websiteUrl && <span className="form-error"><AlertCircle size={12} />{errors.websiteUrl.message}</span>}
            </div>
            <div className="form-group">
              <label className="form-label">Achievements</label>
              <textarea {...register('achievements')} className="form-textarea" rows={3} placeholder="- Hackathon Winner&#10;- Publications..." />
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
              <button type="button" onClick={() => setEditMode(false)} className="btn btn-secondary">Cancel</button>
              <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                {isSubmitting ? <><div className="spinner" style={{ width: 16, height: 16, borderWidth: 2 }} />Saving...</> : <><Save size={16} />Save Portfolio</>}
              </button>
            </div>
          </div>
        </form>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
          {[
            { icon: '💬', title: 'Bio', content: user?.bio || 'No bio added yet.' },
          ].map(_ => null)}
          <div className="card">
            <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--kl-gold)', marginBottom: '0.75rem' }}>📊 Stats</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Total Projects</span>
                <strong>{projects.length}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Completed</span>
                <strong>{projects.filter(p => p.status === 'COMPLETED').length}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Under Review</span>
                <strong>{projects.filter(p => p.status === 'UNDER_REVIEW').length}</strong>
              </div>
            </div>
          </div>
          <div className="card">
            <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--kl-gold)', marginBottom: '0.75rem' }}>🚀 Projects</h3>
            {projects.slice(0, 3).map(p => (
              <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.5rem 0', borderBottom: '1px solid var(--border)' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 500 }}>{p.title}</span>
                <span className={`badge ${getStatusBadgeClass(p.status)}`}>{getStatusLabel(p.status)}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Portfolio;
