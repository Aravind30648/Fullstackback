import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { useToast } from '../hooks/useToast';
import { registerSchema } from '../utils/validators';
import ToastContainer from '../components/Toast';
import { Eye, EyeOff, AlertCircle, UserPlus } from 'lucide-react';
import { useState } from 'react';
import '../styles/auth.css';

const Register = () => {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const { toasts, removeToast, success, error: toastError } = useToast();
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState('');
  const [selectedRole, setSelectedRole] = useState('STUDENT');

  const { register, handleSubmit, setValue, watch, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(registerSchema),
    mode: 'onChange',
    defaultValues: { role: 'STUDENT' },
  });

  const watchRole = watch('role');

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
    setValue('role', role, { shouldValidate: true });
  };

  const onSubmit = async (data) => {
    setServerError('');
    const { confirmPassword, ...payload } = data;
    try {
      const user = await registerUser(payload);
      success('Registration Successful!', `Welcome, ${user.name}!`);
      setTimeout(() => {
        navigate(user.role === 'ADMIN' ? '/admin/dashboard' : '/student/dashboard');
      }, 800);
    } catch (err) {
      setServerError(err.message || 'Registration failed');
      toastError('Registration Failed', err.message);
    }
  };

  return (
    <div className="auth-page">
      <ToastContainer toasts={toasts} removeToast={removeToast} />
      <div className="auth-bg-orbs">
        <div className="orb orb-1" /><div className="orb orb-2" /><div className="orb orb-3" />
      </div>

      <div className="auth-container" style={{ maxWidth: 500 }}>
        <div className="auth-logo">
          <div className="auth-logo-icon">🎓</div>
          <div className="auth-logo-text">
            <div className="auth-university">KL University</div>
            <div className="auth-tagline">Project & Portfolio Hub</div>
          </div>
        </div>

        <h1 className="auth-title">Create <span>Account</span></h1>
        <p className="auth-subtitle">Join the KL University platform</p>

        {serverError && (
          <div className="auth-error-box" style={{ marginBottom: '1rem' }}>
            <AlertCircle size={16} />{serverError}
          </div>
        )}

        <form className="auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
          {/* Role */}
          <div className="form-group">
            <label className="form-label">I am a</label>
            <div className="role-selector">
              {[{ value: 'STUDENT', icon: '🎓', label: 'Student' }, { value: 'ADMIN', icon: '👨‍🏫', label: 'Faculty' }].map(r => (
                <label key={r.value} className={`role-option${selectedRole === r.value ? ' selected' : ''}`} onClick={() => handleRoleSelect(r.value)}>
                  <input type="radio" {...register('role')} value={r.value} />
                  <span className="role-option-icon">{r.icon}</span>
                  <span className="role-option-label">{r.label}</span>
                </label>
              ))}
            </div>
            {errors.role && <span className="form-error"><AlertCircle size={12} />{errors.role.message}</span>}
          </div>

          {/* Full Name */}
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input {...register('name')} type="text" className={`form-input${errors.name ? ' error' : ''}`} placeholder="Enter your full name" />
            {errors.name && <span className="form-error"><AlertCircle size={12} />{errors.name.message}</span>}
          </div>

          {/* Email */}
          <div className="form-group">
            <label className="form-label">KL Email Address</label>
            <input {...register('email')} type="email" className={`form-input${errors.email ? ' error' : ''}`} placeholder="you@kluniversity.in" />
            {errors.email && <span className="form-error"><AlertCircle size={12} />{errors.email.message}</span>}
          </div>

          {/* Roll Number - only for students */}
          {watchRole === 'STUDENT' && (
            <div className="form-group">
              <label className="form-label">Roll Number</label>
              <input {...register('rollNumber')} type="text" className={`form-input${errors.rollNumber ? ' error' : ''}`} placeholder="e.g. 2100030001" />
              {errors.rollNumber && <span className="form-error"><AlertCircle size={12} />{errors.rollNumber.message}</span>}
            </div>
          )}

          {/* Password */}
          <div className="form-group">
            <label className="form-label">Password</label>
            <div style={{ position: 'relative' }}>
              <input
                {...register('password')} type={showPassword ? 'text' : 'password'}
                className={`form-input${errors.password ? ' error' : ''}`}
                placeholder="At least 6 characters" style={{ paddingRight: '2.75rem' }}
              />
              <button type="button" onClick={() => setShowPassword(v => !v)}
                style={{ position: 'absolute', right: '0.85rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {errors.password && <span className="form-error"><AlertCircle size={12} />{errors.password.message}</span>}
          </div>

          {/* Confirm Password */}
          <div className="form-group">
            <label className="form-label">Confirm Password</label>
            <input {...register('confirmPassword')} type="password" className={`form-input${errors.confirmPassword ? ' error' : ''}`} placeholder="Re-enter your password" />
            {errors.confirmPassword && <span className="form-error"><AlertCircle size={12} />{errors.confirmPassword.message}</span>}
          </div>

          <button type="submit" className="btn btn-primary auth-submit" disabled={isSubmitting}>
            {isSubmitting
              ? <><div className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }} />Creating account...</>
              : <><UserPlus size={18} />Create Account</>}
          </button>
        </form>

        <div className="auth-divider">
          Already have an account? <Link to="/login">Sign in</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
