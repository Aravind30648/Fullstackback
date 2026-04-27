const Loader = ({ text = 'Loading...' }) => (
  <div className="loader-wrapper">
    <div style={{ textAlign: 'center' }}>
      <div className="spinner" style={{ margin: '0 auto 1rem' }} />
      <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{text}</p>
    </div>
  </div>
);

export const SkeletonCard = () => (
  <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
    <div className="skeleton" style={{ height: '20px', width: '60%' }} />
    <div className="skeleton" style={{ height: '14px', width: '100%' }} />
    <div className="skeleton" style={{ height: '14px', width: '80%' }} />
    <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
      <div className="skeleton" style={{ height: '24px', width: '70px', borderRadius: '20px' }} />
      <div className="skeleton" style={{ height: '24px', width: '70px', borderRadius: '20px' }} />
    </div>
  </div>
);

export default Loader;
