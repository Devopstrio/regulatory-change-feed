import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout';
import RegulatoryDashboard from './pages/RegulatoryDashboard';

const Placeholder = ({ name }: { name: string }) => (
  <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl">
    <h2 className="text-xl font-bold text-white mb-2">{name}</h2>
    <p className="text-slate-400">The regulatory intelligence engine is currently synchronizing global jurisdiction feeds. This module will be available shortly.</p>
  </div>
);

function App() {
  return (
    <Router>
      <DashboardLayout>
        <Routes>
          <Route path="/" element={<RegulatoryDashboard />} />
          <Route path="/classification" element={<Placeholder name="Classification Engine" />} />
          <Route path="/impact" element={<Placeholder name="Impact Analysis Dashboard" />} />
          <Route path="/subscriptions" element={<Placeholder name="Subscription & Alert Management" />} />
          <Route path="/governance" element={<Placeholder name="Governance Review Workflows" />} />
          <Route path="/policies" element={<Placeholder name="Policy & Control Mapping" />} />
          <Route path="/global" element={<Placeholder name="Global Jurisdiction Map" />} />
          <Route path="/audit" element={<Placeholder name="Compliance Audit Logs" />} />
        </Routes>
      </DashboardLayout>
    </Router>
  );
}

export default App;
