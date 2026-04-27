import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useNavigate, useParams } from 'react-router-dom';
import projectService from '../../api/projectService';
import { useToast } from '../../hooks/useToast';
import { projectSchema } from '../../utils/validators';
import ToastContainer from '../../components/Toast';
import Loader from '../../components/Loader';
import { AlertCircle, Save, ArrowLeft, Plus, Trash2, MessageSquare } from 'lucide-react';
import { formatDateTime, parseMilestones } from '../../utils/helpers';

const EditProject = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toasts, removeToast, success, error: toastError } = useToast();
  const [loading, setLoading] = useState(true);
  const [milestones, setMilestones] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);
  const [serverError, setServerError] = useState('');

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(projectSchema),
    mode: 'onChange',
  });

  useEffect(() => {
    const fetch = async () => {
      try {
        const p = await projectService.getProjectById(id);
        reset({
          title: p.title, description: p.description, techStack: p.techStack,
          githubUrl: p.githubUrl || '', liveUrl: p.liveUrl || '', status: p.status,
        });
        setMilestones(parseMilestones(p.milestones).length ? parseMilestones(p.milestones) : [{ title: '', done: false }]);
        setFeedbacks(p.feedbacks || []);
      } catch (e) {
        toastError('Error', e.message);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id]);

  const addMilestone = () => setMilestones(prev => [...prev, { title: '', done: false }]);
  const removeMilestone = (i) => setMilestones(prev => prev.filter((_, idx) => idx !== i));
  const updateMilestone = (i, field, value) =>
    setMilestones(prev => prev.map((m, idx) => idx === i ? { ...m, [field]: value } : m));

  const onSubmit = async (data) => {
    setServerError('');
    const validMilestones = milestones.filter(m => m.title.trim());
    const payload = { ...data, milestones: validMilestones.length ? JSON.stringify(validMilestones) : '' };
    try {
      await projectService.updateProject(id, payload);
      success('Updated!', `"${data.title}" has been updated`);
      setTimeout(() => navigate('/student/projects'), 800);
    } catch (e) {
      setServerError(e.message);
      toastError('Error', e.message);
    }
  };

  if (loading) return <Loader text="Loading project..." />;

  return (
    <div className="animate-fade-in" style={{ maxWidth: 780, margin: '0 auto' }}>
      <ToastContainer toasts={toasts} removeToast={removeToast} />
      <div className="page-header">
        <div>
          <button onClick={() => navigate(-1)} className="btn btn-secondary btn-sm" style={{ marginBottom: '0.75rem' }}>
            <ArrowLeft size={15} /> Back
          </button>
          <h1 className="page-title">Edit <span>Project</span></h1>
        </div>
      </div>

      {serverError && (
        <div className="auth-error-box" style={{ marginBottom: '1.5rem' }}>
          <AlertCircle size={16} />{serverError}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '1.25rem' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--kl-gold)', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border)' }}>
            Project Details
          </h3>
          <div className="form-group">
            <label className="form-label">Project Title *</label>
            <input {...register('title')} className={`form-input${errors.title ? ' error' : ''}`} />
            {errors.title && <span className="form-error"><AlertCircle size={12} />{errors.title.message}</span>}
          </div>
          <div className="form-group">
            <label className="form-label">Description *</label>
            <textarea {...register('description')} className={`form-textarea${errors.description ? ' error' : ''}`} rows={4} />
            {errors.description && <span className="form-error"><AlertCircle size={12} />{errors.description.message}</span>}
          </div>
          <div className="form-group">
            <label className="form-label">Tech Stack *</label>
            <input {...register('techStack')} className={`form-input${errors.techStack ? ' error' : ''}`} />
            {errors.techStack && <span className="form-error"><AlertCircle size={12} />{errors.techStack.message}</span>}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">GitHub URL</label>
              <input {...register('githubUrl')} className={`form-input${errors.githubUrl ? ' error' : ''}`} />
              {errors.githubUrl && <span className="form-error"><AlertCircle size={12} />{errors.githubUrl.message}</span>}
            </div>
            <div className="form-group">
              <label className="form-label">Live Demo URL</label>
              <input {...register('liveUrl')} className={`form-input${errors.liveUrl ? ' error' : ''}`} />
              {errors.liveUrl && <span className="form-error"><AlertCircle size={12} />{errors.liveUrl.message}</span>}
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Status</label>
            <select {...register('status')} className="form-select">
              <option value="PENDING">Pending</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="UNDER_REVIEW">Under Review (submit for review)</option>
              <option value="COMPLETED">Completed</option>
            </select>
          </div>
        </div>

        {/* Milestones */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border)' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--kl-gold)' }}>Milestones</h3>
            <button type="button" onClick={addMilestone} className="btn btn-secondary btn-sm"><Plus size={14} />Add</button>
          </div>
          {milestones.map((m, i) => (
            <div key={i} style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
              <input type="checkbox" checked={m.done} onChange={e => updateMilestone(i, 'done', e.target.checked)}
                style={{ width: 16, height: 16, cursor: 'pointer', accentColor: 'var(--kl-gold)' }} />
              <input type="text" className="form-input" value={m.title}
                onChange={e => updateMilestone(i, 'title', e.target.value)} style={{ flex: 1 }} />
              {milestones.length > 1 && (
                <button type="button" onClick={() => removeMilestone(i)} className="btn btn-danger btn-sm"><Trash2 size={13} /></button>
              )}
            </div>
          ))}
        </div>

        {/* Feedbacks */}
        {feedbacks.length > 0 && (
          <div className="card" style={{ marginBottom: '1.25rem' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--kl-gold)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <MessageSquare size={16} /> Faculty Feedback ({feedbacks.length})
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {feedbacks.map(f => (
                <div key={f.id} className="feedback-card">
                  <div className="feedback-admin">By {f.admin?.name} — {formatDateTime(f.createdAt)}</div>
                  <div className="feedback-comment">{f.comment}</div>
                  {f.grade && <div className="feedback-grade">⭐ Grade: {f.grade}</div>}
                </div>
              ))}
            </div>
          </div>
        )}

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
          <button type="button" onClick={() => navigate(-1)} className="btn btn-secondary">Cancel</button>
          <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
            {isSubmitting
              ? <><div className="spinner" style={{ width: 16, height: 16, borderWidth: 2 }} />Saving...</>
              : <><Save size={16} />Save Changes</>}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditProject;
