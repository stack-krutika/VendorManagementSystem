import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import VendorList from './pages/VendorList';
import VendorDetails from './pages/VendorDetails';
import VendorForm from './pages/VendorForm';
import Auth from './pages/Auth';
import RfqForm from './pages/RfqForm';
import QuotationForm from './pages/QuotationForm';
import QuotationComparison from './pages/QuotationComparison';
import ApprovalWorkflow from './pages/ApprovalWorkflow';
import POInvoice from './pages/POInvoice';
import ActivityLogs from './pages/ActivityLogs';
import ReportsAnalytics from './pages/ReportsAnalytics';
import UserDirectory from './pages/UserDirectory';

// Route Guard Component
const ProtectedRoute = ({ children }) => {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Route */}
        <Route path="/login" element={<Auth />} />

        {/* Protected ERP Routes */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="vendors" element={<VendorList />} />
          <Route path="vendors/new" element={<VendorForm />} />
          <Route path="vendors/:id" element={<VendorDetails />} />
          
          {/* Main ERP Routes */}
          <Route path="rfqs" element={<RfqForm />} />
          <Route path="quotations" element={<QuotationForm />} />
          <Route path="compare" element={<QuotationComparison />} />
          <Route path="approvals" element={<ApprovalWorkflow />} />
          <Route path="invoices" element={<POInvoice />} />
          <Route path="activity" element={<ActivityLogs />} />
          <Route path="analytics" element={<ReportsAnalytics />} />
          <Route path="users" element={<UserDirectory />} />
        </Route>

        {/* Catch-all redirect */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;

