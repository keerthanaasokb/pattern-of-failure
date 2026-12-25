import { Routes, Route, Navigate, useParams } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import RecordFailure from './pages/RecordFailure';
import Journal from './pages/Journal';
import PatternAnalysis from './pages/PatternAnalysis';
import RootCauseExplorer from './pages/RootCauseExplorer';
import ImprovementLab from './pages/ImprovementLab';
import Reports from './pages/Reports';
import Settings from './pages/Settings';

function Record() {
  const { id } = useParams();
  return <RecordFailure key={id || 'new'} />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/app" element={<AppLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="record" element={<Record />} />
        <Route path="record/:id" element={<Record />} />
        <Route path="journal" element={<Journal />} />
        <Route path="patterns" element={<PatternAnalysis />} />
        <Route path="causes" element={<RootCauseExplorer />} />
        <Route path="lab" element={<ImprovementLab />} />
        <Route path="reports" element={<Reports />} />
        <Route path="settings" element={<Settings />} />
      </Route>
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}