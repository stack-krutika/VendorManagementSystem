import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { FiUsers, FiClock, FiActivity, FiStar, FiArrowRight, FiCheckCircle, FiAlertTriangle } from 'react-icons/fi';
import './Dashboard.css';

const Dashboard = () => {
  const vendors = useSelector((state) => state.vendors.list);

  // Compute metrics
  const totalVendors = vendors.length;
  const activeVendors = vendors.filter(v => v.status === 'Active').length;
  const pendingVendors = vendors.filter(v => v.status === 'Pending').length;
  const suspendedVendors = vendors.filter(v => v.status === 'Suspended').length;
  
  const averageScore = totalVendors > 0 
    ? Math.round(vendors.reduce((sum, v) => sum + v.score, 0) / totalVendors) 
    : 0;

  // Get top 3 vendors
  const topVendors = [...vendors]
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  // Get status color helper
  const getScoreColorClass = (score) => {
    if (score >= 85) return 'score-high';
    if (score >= 70) return 'score-medium';
    return 'score-low';
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-hero">
        <h1>Vendor Performance Overview</h1>
        <p>Monitor vendor health, performance scores, and approval pipelines in real-time.</p>
      </div>

      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-icon-wrapper blue">
            <FiUsers />
          </div>
          <div className="metric-details">
            <span className="metric-label">Total Vendors</span>
            <span className="metric-value">{totalVendors}</span>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon-wrapper green">
            <FiCheckCircle />
          </div>
          <div className="metric-details">
            <span className="metric-label">Active Vendors</span>
            <span className="metric-value">{activeVendors}</span>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon-wrapper orange">
            <FiClock />
          </div>
          <div className="metric-details">
            <span className="metric-label">Pending Approval</span>
            <span className="metric-value">{pendingVendors}</span>
          </div>
        </div>

        <div className="metric-card font-score">
          <div className="metric-icon-wrapper purple">
            <FiStar />
          </div>
          <div className="metric-details">
            <span className="metric-label">Average Score</span>
            <span className="metric-value">{averageScore}%</span>
          </div>
        </div>
      </div>

      <div className="dashboard-sections">
        <div className="dashboard-section main-sec">
          <div className="section-header">
            <h3>Top Performing Partners</h3>
            <Link to="/vendors" className="view-all-link">
              View All <FiArrowRight />
            </Link>
          </div>
          <div className="top-vendors-list">
            {topVendors.map((vendor) => (
              <div key={vendor.id} className="top-vendor-card">
                <div className="vendor-summary">
                  <div className="vendor-avatar">{vendor.name[0]}</div>
                  <div className="vendor-meta">
                    <span className="vendor-title">{vendor.name}</span>
                    <span className="vendor-category">{vendor.category}</span>
                  </div>
                </div>
                <div className="vendor-score-section">
                  <span className={`score-badge ${getScoreColorClass(vendor.score)}`}>
                    {vendor.score} pts
                  </span>
                  <Link to={`/vendors/${vendor.id}`} className="detail-button">
                    Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="dashboard-section side-sec">
          <div className="section-header">
            <h3>Vendor Status Breakdown</h3>
          </div>
          <div className="breakdown-card">
            <div className="breakdown-item">
              <span className="breakdown-label">
                <span className="dot active"></span> Active
              </span>
              <span className="breakdown-count">{activeVendors}</span>
            </div>
            <div className="breakdown-item">
              <span className="breakdown-label">
                <span className="dot pending"></span> Pending Review
              </span>
              <span className="breakdown-count">{pendingVendors}</span>
            </div>
            <div className="breakdown-item">
              <span className="breakdown-label">
                <span className="dot suspended"></span> Suspended
              </span>
              <span className="breakdown-count">{suspendedVendors}</span>
            </div>

            <div className="health-indicator">
              <FiActivity className="pulse-icon" />
              <span>Overall pipeline health: <strong>Good</strong></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
