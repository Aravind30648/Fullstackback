import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider } from './auth/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

// Pages
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';

// Student Pages
import StudentDashboard from './pages/student/Dashboard';
import Projects from './pages/student/Projects';
import AddProject from './pages/student/AddProject';
import EditProject from './pages/student/EditProject';
import Portfolio from './pages/student/Portfolio';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';
import AllProjects from './pages/admin/AllProjects';
import ProjectDetail from './pages/admin/ProjectDetail';
import StudentList from './pages/admin/StudentList';

// Layout wrapper for authenticated pages (with sidebar)
const DashboardLayout = ({ role }) => (
  <ProtectedRoute role={role}>
    <div className="main-layout">
      <Sidebar />
      <main className="page-content">
        <Outlet />
      </main>
    </div>
  </ProtectedRoute>
);

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <div className="page-wrapper">
          <Navbar />
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Student Routes */}
            <Route element={<DashboardLayout role="STUDENT" />}>
              <Route path="/student/dashboard" element={<StudentDashboard />} />
              <Route path="/student/projects" element={<Projects />} />
              <Route path="/student/projects/add" element={<AddProject />} />
              <Route path="/student/projects/edit/:id" element={<EditProject />} />
              <Route path="/student/portfolio" element={<Portfolio />} />
            </Route>

            {/* Admin Routes */}
            <Route element={<DashboardLayout role="ADMIN" />}>
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/projects" element={<AllProjects />} />
              <Route path="/admin/projects/:id" element={<ProjectDetail />} />
              <Route path="/admin/students" element={<StudentList />} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
