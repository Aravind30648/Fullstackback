import { CheckCircle, XCircle, AlertTriangle, Info, X } from 'lucide-react';

const icons = {
  success: <CheckCircle size={18} color="#10b981" />,
  error: <XCircle size={18} color="#ef4444" />,
  warning: <AlertTriangle size={18} color="#f59e0b" />,
  info: <Info size={18} color="#3b82f6" />,
};

const ToastContainer = ({ toasts, removeToast }) => (
  <div className="toast-container">
    {toasts.map((toast) => (
      <div key={toast.id} className={`toast toast-${toast.type}`}>
        <span className="toast-icon">{icons[toast.type]}</span>
        <div className="toast-content">
          {toast.title && <div className="toast-title">{toast.title}</div>}
          {toast.message && <div className="toast-message">{toast.message}</div>}
        </div>
        <button className="toast-close" onClick={() => removeToast(toast.id)}>
          <X size={16} />
        </button>
      </div>
    ))}
  </div>
);

export default ToastContainer;
