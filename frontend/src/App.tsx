import { Routes, Route, Navigate } from 'react-router';
import { RegisterPage } from './auth/register-page';
import { ProtectedRoute } from './auth/protected-route';
import { DashboardPage } from './dashboard/dashboard-page';
import './App.css';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/login" element={<div>Coming soon</div>} />
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<DashboardPage />} />
      </Route>
    </Routes>
  );
}

export default App;
