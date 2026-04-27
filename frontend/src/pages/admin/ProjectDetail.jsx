import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import projectService from '../../api/projectService';
import { useToast } from '../../hooks/useToast';
import { feedbackSchema } from '../../utils/validators';
import ToastContainer from '../../components/Toast';
import Loader from '../../components/Loader';
import { getStatusBadgeClass, getStatusLabel, formatDate, formatDateTime, parseMilestones } from '../../utils/helpers';
import { ArrowLeft, Github, ExternalLink, Send, AlertCircle, CheckCircle } from 'lucide-react';

const statusOptions = ['PENDING', 'IN_PROGRESS', 'UNDER_REVIEW', 'COMPLETED', 'REJECTED'];

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toasts, removeToast, success, error: toastError } = useToast();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [statusUpdating, setStatusUpdating] = useState(false);

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(feedbackSchema),
    mode: 'onChange',
  });

  const fetchProject = async () => {
    try {
      const p = await projectService.getAdminProjectById(id);
      setProject(p);
    } catch (e) {
      toastError('Error', e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProject(); }, [id]);

  const handleStatusChange = async (newStatus) => {
    setStatusUpdating(true);
    try {
      await projectService.updateStatus(id, newStatus);
      success('Status Updated', `Project marked as ${getStatusLabel(newStatus)}`);
      fetchProject();
    } catch (e) {
      toastError('Error', e.message);
    } finally {
      setStatusUpdating(false);
    }
  };

  const onFeedbackSubmit = async (data) => {
    try {
      await projectService.addFeedback(id, data);
      success('Feedback Sent!', 'Your feedback has been added to this project');
      reset();
      fetchProject();
    } catch (e) {
      toastError('Error', e.message);
    }
  };

  if (loading) return <Loader text="Loading project details..." />;
  if (!project) return <div className="empty-state"><div className="empty-state-title">Project not found</div></div>;

  const milestones = parseMilestones(project.milestones);
  const doneMilestones = milestones.filter(m => m.done).length;

  return (
    <div className="animate-fade-in" style={{ maxWidth: 900, margin: '0 auto' }}>
      <ToastContainer toasts={toasts} removeToast={removeToast} />

      {/* Back */}
      <button onClick={() => navigate(-1)} className="btn btn-secondary btn-sm" style={{ marginBottom: '1.5rem' }}>
        <ArrowLeft size={15} /> Back to Projects
      </button>

      {/* Header */}
      <div className="card" style={{ marginBottom: '1.25rem', background: 'linear-gradient(135deg, rgba(0,51,102,0.3), rgba(22,29,47,1))' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '0.5rem' }}>{project.title}</h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span className={`badge ${getStatusBadgeClass(project.status)}`}>{getStatusLabel(project.status)}</span>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>
                by <strong style={{ color: 'var(--text-primary)' }}>{project.student?.name}</strong>
                {project.student?.rollNumber && ` (${project.student.rollNumber})`}
              </span>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}> • {formatDate(project.createdAt)}</span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
                <Github size={14} /> GitHub
              </a>
            )}
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
                <ExternalLink size={14} /> Live Demo
              </a>
            )}
          </div>
        </div>

        <div style={{ marginTop: '1.25rem' }}>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '0.95rem' }}>{project.description}</p>
        </div>

        <div style={{ marginTop: '1rem', display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {project.techStack?.split(',').map(t => (
            <span key={t} className="tech-tag">{t.trim()}</span>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', marginBottom: '1.25rem' }}>
        {/* Milestones */}
        <div className="card">
          <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--kl-gold)', marginBottom: '1rem' }}>
            🎯 Milestones ({doneMilestones}/{milestones.length} done)
          </h3>
          {milestones.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>No milestones defined</p>
          ) : (
            <>
              <div style={{ height: 6, background: 'var(--border)', borderRadius: 3, marginBottom: '0.75rem' }}>
                <div style={{
                  height: '100%',
                  width: `${milestones.length ? Math.round((doneMilestones / milestones.length) * 100) : 0}%`,
                  background: 'linear-gradient(90deg, var(--kl-navy-light), var(--kl-gold))',
                  borderRadius: 3,
                }} />
              </div>
              <div className="milestone-list">
                {milestones.map((m, i) => (
                  <div key={i} className={`milestone-item${m.done ? ' done' : ''}`}>
                    <div className="milestone-dot" />
                    {m.done ? <CheckCircle size={14} /> : null}
                    <span>{m.title}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Status Control */}
        <div className="card">
          <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--kl-gold)', marginBottom: '1rem' }}>
            🔧 Update Status
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {statusOptions.map(s => (
              <button
                key={s}
                onClick={() => handleStatusChange(s)}
                disabled={statusUpdating || project.status === s}
                className={`btn btn-sm ${project.status === s ? 'btn-primary' : 'btn-secondary'}`}
                style={{ justifyContent: 'flex-start', textAlign: 'left' }}
              >
                {project.status === s && <CheckCircle size={14} />}
                {getStatusLabel(s)}
                {project.status === s && ' (Current)'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Feedback Form */}
      <div className="card" style={{ marginBottom: '1.25rem' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--kl-gold)', marginBottom: '1.25rem' }}>
          💬 Add Feedback
        </h3>
        <form onSubmit={handleSubmit(onFeedbackSubmit)} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="form-group">
            <label className="form-label">Feedback Comment *</label>
            <textarea
              {...register('comment')}
              className={`form-textarea${errors.comment ? ' error' : ''}`}
              rows={3}
              placeholder="Provide detailed feedback on this project..."
            />
            {errors.comment && <span className="form-error"><AlertCircle size={12} />{errors.comment.message}</span>}
          </div>
          <div className="form-group">
            <label className="form-label">Grade (Optional)</label>
            <input
              {...register('grade')}
              className="form-input"
              placeholder="e.g. A+, B, 85/100, Excellent"
              style={{ maxWidth: 200 }}
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
              {isSubmitting
                ? <><div className="spinner" style={{ width: 16, height: 16, borderWidth: 2 }} />Sending...</>
                : <><Send size={15} /> Send Feedback</>}
            </button>
          </div>
        </form>
      </div>

      {/* Existing Feedback */}
      {project.feedbacks?.length > 0 && (
        <div className="card">
          <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--kl-gold)', marginBottom: '1rem' }}>
            📋 Feedback History ({project.feedbacks.length})
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {project.feedbacks.map(f => (
              <div key={f.id} className="feedback-card">
                <div className="feedback-admin">
                  By {f.admin?.name} — {formatDateTime(f.createdAt)}
                </div>
                <div className="feedback-comment">{f.comment}</div>
                {f.grade && <div className="feedback-grade">⭐ Grade: {f.grade}</div>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectDetail;
