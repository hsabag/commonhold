import { Route, Routes } from 'react-router-dom';
import { AuthProvider } from './hooks/useAuth';
import { LoginPage } from './features/auth/LoginPage';
import { RegisterPage } from './features/auth/RegisterPage';
import { LandingPage } from './features/public/LandingPage';
import { PublicProjectDetail } from './features/public/PublicProjectDetail';
import { GroupManagement } from './features/broker/GroupManagement';
import { BrokerGroupManagement } from './features/broker/BrokerGroupManagement';
import { BrokerLandingPage } from './features/broker/BrokerLandingPage';
import { BrokerProjectList } from './features/broker/BrokerProjectList';
import { BrokerProjectDetail } from './features/broker/BrokerProjectDetail';
import { BrokerPurchaseGroupList } from './features/broker/BrokerPurchaseGroupList';
import { BrokerPurchaseGroupDetail } from './features/broker/BrokerPurchaseGroupDetail';
import { NewProjectForm } from './features/broker/NewProjectForm';

import { BuyerBrowsePage } from './features/buyer/BuyerBrowsePage';
import { ProjectDetail } from './features/buyer/ProjectDetail';
import { JoinGroupForm } from './features/buyer/JoinGroupForm';
import { JoinPurchaseGroup } from './features/buyer/JoinPurchaseGroup';
import { NewProjectSubmission } from './features/developer/NewProjectSubmission';
import { ProjectStatusUpdate } from './features/developer/ProjectStatusUpdate';
import { DeveloperPage } from './pages/DeveloperPage';
import { AccessDenied } from './pages/AccessDenied';

function AppContent() {
  return (
    <div className="min-h-screen">
      <main>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/" element={<LandingPage />} />
          <Route path="/project/:id" element={<PublicProjectDetail />} />
          <Route path="/broker" element={<BrokerLandingPage />} />
          <Route path="/broker/projects/list" element={<BrokerProjectList />} />
          <Route path="/broker/projects/new" element={<NewProjectForm />} />
          <Route path="/broker/projects/:id" element={<BrokerProjectDetail />} />
          <Route path="/broker/purchase-groups/list" element={<BrokerPurchaseGroupList />} />
          <Route path="/broker/purchase-groups/new" element={<BrokerGroupManagement />} />
          <Route path="/broker/purchase-groups/:id" element={<BrokerPurchaseGroupDetail />} />
          <Route path="/broker/groups" element={<BrokerGroupManagement />} />
          <Route path="/broker/groups-old" element={<GroupManagement groups={[]} />} />
          <Route path="/buyer/browse" element={<BuyerBrowsePage />} />
          <Route path="/buyer/project/:id" element={<ProjectDetail />} />
          <Route path="/buyer/join-group/:projectId" element={<JoinPurchaseGroup />} />
          <Route path="/buyer/join" element={<JoinGroupForm groups={[]} />} />
          <Route path="/developer" element={<DeveloperPage />} />
          <Route path="/developer/submit" element={<NewProjectSubmission />} />
          <Route path="/developer/status" element={<ProjectStatusUpdate />} />
          <Route path="/access-denied" element={<AccessDenied />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="bg-[var(--background-color)] p-4 text-center">
        <p className="text-[var(--placeholder-color)]">&copy; 2025 Commonhold Platform. All rights reserved.</p>
      </footer>
    </div>
  );
}

export function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
