import { Navigate, Route, Routes } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import AppLayout from '../layouts/AppLayout';
import { ForgotPasswordPage, LoginPage, RegisterPage, ResetPasswordPage } from '../pages/AuthPages';
import DashboardPage from '../pages/DashboardPage';
import PropertiesPage, { PropertyDetailsPage } from '../pages/PropertiesPage';
import { AgentsPage, DocumentsPage, MaintenancePage, PaymentsPage, TenantsPage } from '../pages/ManagementPages';
import { NotificationsPage, ReportsPage, SettingsPage } from '../pages/InsightPages';

function Protected() {
  const { user } = useApp();
  return user ? <AppLayout /> : <Navigate to="/login" replace />;
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />
      <Route element={<Protected />}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/properties" element={<PropertiesPage />} />
        <Route path="/properties/:id" element={<PropertyDetailsPage />} />
        <Route path="/tenants" element={<TenantsPage />} />
        <Route path="/agents" element={<AgentsPage />} />
        <Route path="/payments" element={<PaymentsPage />} />
        <Route path="/maintenance" element={<MaintenancePage />} />
        <Route path="/documents" element={<DocumentsPage />} />
        <Route path="/reports" element={<ReportsPage />} />
        <Route path="/notifications" element={<NotificationsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/profile" element={<SettingsPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
