import { Navigate, Route, Routes } from 'react-router-dom';
import AppShell from './layout/AppShell';
import PublicLandingPage from './pages/PublicLandingPage';
import DashboardPage from './pages/DashboardPage';
import UploadDatasetPage from './pages/UploadDatasetPage';
import AuditWorkflowPage from './pages/AuditWorkflowPage';
import AnalyticsDashboardPage from './pages/AnalyticsDashboardPage';
import DatasetExplorerPage from './pages/DatasetExplorerPage';
import AugmentationResultsPage from './pages/AugmentationResultsPage';
import FairnessReportPage from './pages/FairnessReportPage';
import SettingsPage from './pages/SettingsPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<PublicLandingPage />} />

      <Route element={<AppShell />}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/upload" element={<UploadDatasetPage />} />
        <Route path="/workflow" element={<AuditWorkflowPage />} />
        <Route path="/analytics" element={<AnalyticsDashboardPage />} />
        <Route path="/explorer" element={<DatasetExplorerPage />} />
        <Route path="/augmentation" element={<AugmentationResultsPage />} />
        <Route path="/report" element={<FairnessReportPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
