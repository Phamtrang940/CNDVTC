import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'sonner';

// Pages
import LandingPage from './pages/LandingPage';
import LoginSelection from './pages/auth/LoginSelection';
import StudentLogin from './pages/auth/StudentLogin';
import LecturerLogin from './pages/auth/LecturerLogin';
import BusinessLogin from './pages/auth/BusinessLogin';
import BusinessRegister from './pages/auth/BusinessRegister';
import SchoolRegister from './pages/auth/SchoolRegister';

// Dashboards
import StudentDashboard from './pages/student/StudentDashboard';
import LecturerDashboard from './pages/lecturer/LecturerDashboard';
import BusinessDashboard from './pages/business/BusinessDashboard';

export default function App() {
  return (
    <Router>
      <Toaster position="top-right" richColors />
      <Routes>
        {/* Landing Page */}
        <Route path="/" element={<LandingPage />} />
        
        {/* Auth Routes */}
        <Route path="/login" element={<LoginSelection />} />
        <Route path="/login/student" element={<StudentLogin />} />
        <Route path="/login/lecturer" element={<LecturerLogin />} />
        <Route path="/login/business" element={<BusinessLogin />} />
        <Route path="/register/business" element={<BusinessRegister />} />
        <Route path="/register/school" element={<SchoolRegister />} />
        
        {/* Dashboard Routes */}
        <Route path="/student/*" element={<StudentDashboard />} />
        <Route path="/lecturer/*" element={<LecturerDashboard />} />
        <Route path="/business/*" element={<BusinessDashboard />} />
      </Routes>
    </Router>
  );
}
