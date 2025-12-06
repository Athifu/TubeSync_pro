import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { Dashboard } from './pages/Dashboard';
import { VideoDetails } from './pages/VideoDetails';
import { HistoryPage } from './pages/History';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Navigate to="/" replace />} />
          <Route path="video/:videoId" element={<VideoDetails />} />
          <Route path="history" element={<HistoryPage />} />
          <Route path="*" element={<div className="text-center py-20">Page not found</div>} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
