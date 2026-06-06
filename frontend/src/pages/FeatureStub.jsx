import React from 'react';
import { useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { FiSliders, FiFolderPlus, FiGitPullRequest, FiCheckSquare, FiFileText, FiBarChart2, FiInfo } from 'react-icons/fi';
import './FeatureStub.css';

const FeatureStub = () => {
  const location = useLocation();
  const { currentUser } = useSelector((state) => state.auth);

  // Map path to page details
  const getPageDetails = () => {
    switch (location.pathname) {
      case '/rfqs':
        return {
          title: 'RFQ Creation Center',
          icon: <FiFolderPlus />,
          description: 'Initiate and dispatch Request for Quotations to qualified partners.',
          details: [
            'Upload product/service specification attachments.',
            'Manage required quantities and delivery deadlines.',
            'Assign selected vendors and broadcast invitations instantly.',
            'Monitor vendor response rates in real-time.'
          ]
        };
      case '/compare':
        return {
          title: 'Quotation Comparison Workspace',
          icon: <FiSliders />,
          description: 'Help procurement teams select the most cost-effective and reliable vendor.',
          details: [
            'Side-by-side quotation spreadsheets.',
            'Automated lowest price highlights and delivery duration comparison.',
            'Integrated vendor performance rating indices.',
            'One-click approval routing triggers.'
          ]
        };
      case '/invoices':
        return {
          title: 'Purchase Orders & Invoicing',
          icon: <FiFileText />,
          description: 'Convert approved quotations into binding PO documents and invoices.',
          details: [
            'Auto-generated PO sequences matching corporate templates.',
            'Comprehensive tax (GST) and shipping cost calculations.',
            'Download and print invoices as standardized PDFs.',
            'Direct-to-email dispatch integrations.'
          ]
        };
      case '/quotations':
        return {
          title: 'Vendor Quotation Submission Portal',
          icon: <FiGitPullRequest />,
          description: 'Secure, dedicated gateway for registered vendors to pitch quotes.',
          details: [
            'Enter itemized pricing and discount proposals.',
            'Specify guaranteed delivery times and lead parameters.',
            'Attach technical proposals and execution notes.',
            'Modify active submissions prior to RFQ close deadlines.'
          ]
        };
      case '/approvals':
        return {
          title: 'Manager Approval Pipeline',
          icon: <FiCheckSquare />,
          description: 'Structured approval matrix for procurement requests.',
          details: [
            'Review pending procurement files and pricing comparisons.',
            'Enter approval/rejection remarks with auditable timestamps.',
            'Visual workflow progression logs.',
            'Adjust spending threshold approval limits.'
          ]
        };
      case '/analytics':
        return {
          title: 'Reports & Analytics Panel',
          icon: <FiBarChart2 />,
          description: 'Detailed analysis of corporate procurement spending and vendor efficiency.',
          details: [
            'Vendor performance scoreboards (quality, SLA, price).',
            'Monthly spending summaries and category breakdowns.',
            'Exportable PDF/Excel audits.',
            'Machine-learning powered saving opportunities highlights.'
          ]
        };
      default:
        return {
          title: 'ERP Workspace',
          icon: <FiInfo />,
          description: 'Secure module portal.',
          details: ['Authenticated access secured.']
        };
    }
  };

  const details = getPageDetails();

  return (
    <div className="stub-container">
      <div className="stub-glass-card">
        <div className="stub-icon-banner">
          {details.icon}
        </div>
        <h1>{details.title}</h1>
        <p className="stub-desc">{details.description}</p>
        
        <div className="stub-info-box">
          <div className="info-title">
            <FiInfo /> <span>Module Blueprint ({currentUser.role} View)</span>
          </div>
          <ul className="stub-list">
            {details.details.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="stub-footer-status">
          <span className="stub-badge development">Module Slated for Sprint 2</span>
        </div>
      </div>
    </div>
  );
};

export default FeatureStub;
