
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import SplashView from './views/SplashView';
import LoginView from './views/LoginView';
import AdminDashboard from './views/AdminDashboard';
import TeacherDashboard from './views/TeacherDashboard';
import StudentDirectory from './views/StudentDirectory';
import StudentProfile from './views/StudentProfile';
import AttendanceView from './views/AttendanceView';
import ResultsView from './views/ResultsView';
import InsightsView from './views/InsightsView';
import SettingsView from './views/SettingsView';
import AddStudentView from './views/AddStudentView';
import { User, UserRole } from './types';
import { DB } from './database';

const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 2500);
    const storedUser = DB.getCurrentUser();
    if (storedUser) setUser(storedUser);
    return () => clearTimeout(timer);
  }, []);

  if (showSplash) return <SplashView />;

  const handleLogout = () => {
    DB.logout();
    setUser(null);
  };

  const handleLoginSuccess = (user: User) => {
    setUser(user);
  };

  return (
    <HashRouter>
      <Routes>
        <Route path="/login" element={!user ? <LoginView onLogin={handleLoginSuccess} /> : <Navigate to="/" />} />
        
        <Route path="/" element={
          user ? (
            user.role === UserRole.ADMIN ? <AdminDashboard user={user} /> : <TeacherDashboard user={user} />
          ) : <Navigate to="/login" />
        } />

        <Route path="/students" element={user ? <StudentDirectory /> : <Navigate to="/login" />} />
        <Route path="/students/add" element={user ? <AddStudentView /> : <Navigate to="/login" />} />
        <Route path="/students/:id" element={user ? <StudentProfile /> : <Navigate to="/login" />} />
        <Route path="/attendance" element={user ? <AttendanceView /> : <Navigate to="/login" />} />
        <Route path="/results" element={user ? <ResultsView /> : <Navigate to="/login" />} />
        <Route path="/insights/:id" element={user ? <InsightsView /> : <Navigate to="/login" />} />
        <Route path="/settings" element={user ? <SettingsView user={user} onLogout={handleLogout} /> : <Navigate to="/login" />} />
        
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </HashRouter>
  );
};

export default App;
