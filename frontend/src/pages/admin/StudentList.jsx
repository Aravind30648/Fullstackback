import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import projectService from '../../api/projectService';
import { useToast } from '../../hooks/useToast';
import ToastContainer from '../../components/Toast';
import { Search, Eye, Mail, BookOpen } from 'lucide-react';
import { formatDate, getInitials } from '../../utils/helpers';

const StudentList = () => {
  const { toasts, removeToast } = useToast();
  const [students, setStudents] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    projectService.getAllStudents()
      .then(data => { setStudents(data); setFiltered(data); })
      .catch(e => console.error(e))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!search) { setFiltered(students); return; }
    setFiltered(students.filter(s =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase()) ||
      s.rollNumber?.toLowerCase().includes(search.toLowerCase())
    ));
  }, [search, students]);

  return (
    <div className="animate-fade-in">
      <ToastContainer toasts={toasts} removeToast={removeToast} />
      <div className="page-header">
        <div>
          <h1 className="page-title">Registered <span>Students</span></h1>
          <p className="page-subtitle">{filtered.length} of {students.length} students</p>
        </div>
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <div className="search-bar" style={{ maxWidth: 400 }}>
          <Search size={16} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name, email, or roll number..." />
        </div>
      </div>

      {loading ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.25rem' }}>
          {[1,2,3,4,5,6].map(i => <div key={i} className="skeleton" style={{ height: 140, borderRadius: 16 }} />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">👥</div>
          <div className="empty-state-title">No students found</div>
          <div className="empty-state-text">Try adjusting your search.</div>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.25rem' }}>
          {filtered.map(s => (
            <div key={s.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <div style={{
                  width: 48, height: 48, borderRadius: '50%', flexShrink: 0,
                  background: 'linear-gradient(135deg, var(--kl-navy), var(--kl-gold))',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: 800, fontSize: '0.9rem', color: '#fff',
                }}>
                  {getInitials(s.name)}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{s.name}</div>
                  {s.rollNumber && (
                    <div style={{ fontSize: '0.76rem', color: 'var(--kl-gold)', fontWeight: 600 }}>
                      Roll: {s.rollNumber}
                    </div>
                  )}
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  <Mail size={13} /> {s.email}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  <BookOpen size={13} /> Joined {formatDate(s.createdAt)}
                </div>
              </div>

              <Link to={`/admin/projects?student=${s.id}`} className="btn btn-secondary btn-sm" style={{ alignSelf: 'flex-start' }}>
                <Eye size={13} /> View Projects
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StudentList;
