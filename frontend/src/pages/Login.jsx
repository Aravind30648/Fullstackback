import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { useToast } from '../hooks/useToast';
import { loginSchema } from '../utils/validators';
import ToastContainer from '../components/Toast';
import { Eye, EyeOff, AlertCircle, LogIn } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { RefreshCw } from 'lucide-react';
import '../styles/auth.css';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { toasts, removeToast, success, error: toastError } = useToast();
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState('');
  const [captchaText, setCaptchaText] = useState('');
  const canvasRef = useRef(null);

  const generateCaptcha = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
    let text = '';
    for (let i = 0; i < 6; i++) {
      text += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptchaText(text);
    drawCaptcha(text);
  };

  const drawCaptcha = (text) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Background with slight transparency
    ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Add noise lines
    for (let i = 0; i < 7; i++) {
      ctx.strokeStyle = `rgba(${Math.random()*100 + 100}, ${Math.random()*100 + 100}, ${Math.random()*100 + 100}, 0.5)`;
      ctx.beginPath();
      ctx.moveTo(Math.random() * canvas.width, Math.random() * canvas.height);
      ctx.lineTo(Math.random() * canvas.width, Math.random() * canvas.height);
      ctx.stroke();
    }

    // Draw characters
    for (let i = 0; i < text.length; i++) {
      ctx.font = `bold ${Math.floor(Math.random() * 8) + 22}px "Courier New", monospace`;
      ctx.fillStyle = `rgb(${Math.random()*50 + 200}, ${Math.random()*50 + 200}, ${Math.random()*50 + 200})`;
      ctx.save();
      ctx.translate(15 + i * 22, 28 + Math.random() * 5);
      ctx.rotate((Math.random() - 0.5) * 0.5);
      ctx.fillText(text[i], 0, 0);
      ctx.restore();
    }
  };

  useEffect(() => {
    generateCaptcha();
  }, []);

  const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(loginSchema),
    mode: 'onChange',
  });

  const onSubmit = async (data) => {
    setServerError('');
    
    // Manual validation for CAPTCHA because yupResolver ignores inline validate rules
    if (!data.captcha || data.captcha.toLowerCase() !== captchaText.toLowerCase()) {
      setError('captcha', { type: 'manual', message: 'Incorrect CAPTCHA code.' });
      generateCaptcha(); // Regenerate on failure
      return;
    }

    try {
      const user = await login(data);
      success('Welcome back!', `Logged in as ${user.name}`);
      const from = location.state?.from?.pathname;
      setTimeout(() => {
        navigate(from || (user.role === 'ADMIN' ? '/admin/dashboard' : '/student/dashboard'));
      }, 800);
    } catch (err) {
      setServerError(err.message || 'Invalid credentials');
      toastError('Login Failed', err.message);
      generateCaptcha();
    }
  };

  return (
    <div className="auth-page">
      <ToastContainer toasts={toasts} removeToast={removeToast} />
      <div className="auth-bg-orbs">
        <div className="orb orb-1" /><div className="orb orb-2" /><div className="orb orb-3" />
      </div>

      <div className="auth-container">
        {/* Logo */}
        <div className="auth-logo">
          <div className="auth-logo-icon">🎓</div>
          <div className="auth-logo-text">
            <div className="auth-university">KL University</div>
            <div className="auth-tagline">Project & Portfolio Hub</div>
          </div>
        </div>

        <h1 className="auth-title">Welcome <span>Back</span></h1>
        <p className="auth-subtitle">Sign in to access your dashboard</p>

        {serverError && (
          <div className="auth-error-box" style={{ marginBottom: '1rem' }}>
            <AlertCircle size={16} />{serverError}
          </div>
        )}

        <form className="auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
          {/* Email */}
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              {...register('email')}
              type="email"
              className={`form-input${errors.email ? ' error' : ''}`}
              placeholder="you@kluniversity.in"
              autoComplete="email"
            />
            {errors.email && (
              <span className="form-error"><AlertCircle size={12} />{errors.email.message}</span>
            )}
          </div>

          {/* Password */}
          <div className="form-group">
            <label className="form-label">Password</label>
            <div style={{ position: 'relative' }}>
              <input
                {...register('password')}
                type={showPassword ? 'text' : 'password'}
                className={`form-input${errors.password ? ' error' : ''}`}
                placeholder="Enter your password"
                autoComplete="current-password"
                style={{ paddingRight: '2.75rem' }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(v => !v)}
                style={{ position: 'absolute', right: '0.85rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {errors.password && (
              <span className="form-error"><AlertCircle size={12} />{errors.password.message}</span>
            )}
          </div>

          {/* CAPTCHA */}
          <div className="form-group">
            <label className="form-label">Security Check</label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.25rem' }}>
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <canvas 
                  ref={canvasRef} 
                  width="150" 
                  height="45" 
                  style={{ border: '1px solid var(--border)', borderRadius: '8px', background: 'var(--bg-card)' }}
                />
                <button 
                  type="button" 
                  onClick={generateCaptcha}
                  style={{ position: 'absolute', right: '-35px', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '5px' }}
                  title="Reload CAPTCHA"
                >
                  <RefreshCw size={18} />
                </button>
              </div>
              <input
                {...register('captcha', { 
                  required: 'Please enter the code',
                  validate: value => value.toLowerCase() === captchaText.toLowerCase() || 'Incorrect code.'
                })}
                type="text"
                className={`form-input${errors.captcha ? ' error' : ''}`}
                placeholder="Enter code"
                style={{ flex: 1, marginLeft: '35px' }}
              />
            </div>
            {errors.captcha && (
              <span className="form-error"><AlertCircle size={12} />{errors.captcha.message}</span>
            )}
          </div>

          <button type="submit" className="btn btn-primary auth-submit" disabled={isSubmitting}>
            {isSubmitting ? (
              <><div className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }} />Signing in...</>
            ) : (
              <><LogIn size={18} />Sign In</>
            )}
          </button>
        </form>

        <div className="auth-divider" style={{ marginTop: '1.5rem' }}>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', padding: '0.75rem', background: 'rgba(255,255,255,0.03)', borderRadius: 8, border: '1px solid var(--border)', marginBottom: '1rem', lineHeight: 1.8 }}>
            <strong style={{ color: 'var(--kl-gold)' }}>Demo credentials:</strong><br />
            Admin: admin@kluniversity.in / admin123<br />
            Student: student@kluniversity.in / student123
          </div>
          Don't have an account?{' '}
          <Link to="/register">Create one</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
