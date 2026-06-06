import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { switchRole } from '../store/slices/authSlice';
import { 
  FiFileText, FiFolder, FiCheckSquare, FiAlertCircle, 
  FiPlus, FiSliders, FiClock, FiActivity, FiBriefcase,
  FiTrendingUp, FiCheck, FiX, FiShield, FiUser, FiArrowRight
} from 'react-icons/fi';
import './Dashboard.css';

const Dashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { currentUser } = useSelector((state) => state.auth);

  // SVG Chart Tooltip State
  const [hoveredData, setHoveredData] = useState(null);

  // Wireframe-compliant Purchase Orders list
  const [purchaseOrders, setPurchaseOrders] = useState([
    { poNo: 'Po1', vendor: 'Infra Supplies Pvt Ltd', amount: '₹87,000', status: 'Approved' },
    { poNo: 'Po2', vendor: 'Tech Core LTD', amount: '₹1,40,000', status: 'Pending' },
    { poNo: 'Po3', vendor: 'OfficeNeed Co', amount: '₹34,900', status: 'Draft' }
  ]);

  // Mock data for spending trends (last 6 months)
  const spendingTrends = [
    { month: 'Jan', amount: 25000, display: '₹25,000' },
    { month: 'Feb', amount: 48000, display: '₹48,000' },
    { month: 'Mar', amount: 67000, display: '₹67,000' },
    { month: 'Apr', amount: 52000, display: '₹52,000' },
    { month: 'May', amount: 95000, display: '₹95,000' },
    { month: 'Jun', amount: 120000, display: '₹1,20,000' }
  ];

  // Simulated Manager Approvals queue
  const [approvals, setApprovals] = useState([
    { id: '1', title: 'RFQ #1008 - Cloud Servers', dept: 'IT Infrastructure', cost: '₹12,450', requester: 'Jane Officer', date: 'Just now' },
    { id: '2', title: 'PO #9921 - Logistics Support', dept: 'Supply Chain', cost: '₹4,800', requester: 'Jane Officer', date: '2 hours ago' },
  ]);

  if (!currentUser) return null;

  const handleRoleSwitch = (newRole) => {
    dispatch(switchRole(newRole));
  };

  const handleApprove = (id, title) => {
    setApprovals(prev => prev.filter(item => item.id !== id));
    alert(`${title} has been APPROVED successfully!`);
  };

  const handleReject = (id, title) => {
    setApprovals(prev => prev.filter(item => item.id !== id));
    alert(`${title} has been REJECTED.`);
  };

  const getStatusClass = (status) => {
    switch (status.toLowerCase()) {
      case 'approved': return 'status-active';
      case 'pending': return 'status-pending';
      case 'draft': return 'status-suspended';
      default: return '';
    }
  };

  // Chart Dimensions for SVG
  const chartHeight = 150;
  const chartWidth = 320;
  const padding = 30;

  // Max value of spending trends to scale the chart
  const maxAmount = Math.max(...spendingTrends.map(d => d.amount));

  return (
    <div className="dashboard-container">
      {/* Role Switcher Toolbar */}
      <div className="role-switcher-banner">
        <div className="banner-info">
          <FiShield className="shield-icon" />
          <div>
            <strong>Simulate ERP Roles</strong>
            <p>Switch between system roles to preview their respective widgets, permissions, and sidebars.</p>
          </div>
        </div>
        <div className="switcher-btn-group">
          {['Procurement Officer', 'Vendor', 'Manager / Approver', 'Admin'].map((role) => (
            <button
              key={role}
              onClick={() => handleRoleSwitch(role)}
              className={`switcher-btn ${currentUser.role === role ? 'active' : ''}`}
            >
              {role.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      <div className="dashboard-hero">
        <h1>Welcome back, {currentUser.firstName || currentUser.username}!</h1>
        <p>Today's Overview is adjusted for your access level as a <strong>{currentUser.role}</strong>.</p>
      </div>

      {/* RENDER DYNAMIC KPIS */}
      {currentUser.role === 'Procurement Officer' && (
        <div className="metrics-grid">
          <div className="metric-card wireframe-card">
            <div className="metric-icon-wrapper blue"><FiFolder /></div>
            <div className="metric-details">
              <span className="metric-value">12</span>
              <span className="metric-label">Active RFQ's</span>
            </div>
          </div>
          <div className="metric-card wireframe-card">
            <div className="metric-icon-wrapper orange"><FiClock /></div>
            <div className="metric-details">
              <span className="metric-value">5</span>
              <span className="metric-label">Pending Approvals</span>
            </div>
          </div>
          <div className="metric-card wireframe-card">
            <div className="metric-icon-wrapper green"><FiFileText /></div>
            <div className="metric-details">
              <span className="metric-value">₹6.5k</span>
              <span className="metric-label">PO's this month</span>
            </div>
          </div>
          <div className="metric-card wireframe-card">
            <div className="metric-icon-wrapper purple"><FiAlertCircle /></div>
            <div className="metric-details">
              <span className="metric-value">3</span>
              <span className="metric-label">overdue invoices</span>
            </div>
          </div>
        </div>
      )}

      {currentUser.role === 'Vendor' && (
        <div className="metrics-grid">
          <div className="metric-card">
            <div className="metric-icon-wrapper blue"><FiBriefcase /></div>
            <div className="metric-details">
              <span className="metric-value">3</span>
              <span className="metric-label">Open RFQ Invites</span>
            </div>
          </div>
          <div className="metric-card">
            <div className="metric-icon-wrapper orange"><FiClock /></div>
            <div className="metric-details">
              <span className="metric-value">2</span>
              <span className="metric-label">Pending My Quote</span>
            </div>
          </div>
          <div className="metric-card">
            <div className="metric-icon-wrapper green"><FiFileText /></div>
            <div className="metric-details">
              <span className="metric-value">18</span>
              <span className="metric-label">Invoices Settled</span>
            </div>
          </div>
          <div className="metric-card">
            <div className="metric-icon-wrapper purple"><FiActivity /></div>
            <div className="metric-details">
              <span className="metric-value">92%</span>
              <span className="metric-label">Partner Score</span>
            </div>
          </div>
        </div>
      )}

      {currentUser.role === 'Manager / Approver' && (
        <div className="metrics-grid">
          <div className="metric-card">
            <div className="metric-icon-wrapper orange"><FiCheckSquare /></div>
            <div className="metric-details">
              <span className="metric-value">{approvals.length}</span>
              <span className="metric-label">Pending Approvals</span>
            </div>
          </div>
          <div className="metric-card">
            <div className="metric-icon-wrapper blue"><FiClock /></div>
            <div className="metric-details">
              <span className="metric-value">4.2h</span>
              <span className="metric-label">Avg. Review Time</span>
            </div>
          </div>
          <div className="metric-card">
            <div className="metric-icon-wrapper green"><FiTrendingUp /></div>
            <div className="metric-details">
              <span className="metric-value">₹1,89,500</span>
              <span className="metric-label">Approved Value</span>
            </div>
          </div>
          <div className="metric-card">
            <div className="metric-icon-wrapper purple"><FiActivity /></div>
            <div className="metric-details">
              <span className="metric-value">98.4%</span>
              <span className="metric-label">SLA Compliance</span>
            </div>
          </div>
        </div>
      )}

      {currentUser.role === 'Admin' && (
        <div className="metrics-grid">
          <div className="metric-card">
            <div className="metric-icon-wrapper purple"><FiUser /></div>
            <div className="metric-details">
              <span className="metric-value">12</span>
              <span className="metric-label">Total Active Users</span>
            </div>
          </div>
          <div className="metric-card">
            <div className="metric-icon-wrapper blue"><FiBriefcase /></div>
            <div className="metric-details">
              <span className="metric-value">4</span>
              <span className="metric-label">System Vendors</span>
            </div>
          </div>
          <div className="metric-card">
            <div className="metric-icon-wrapper green"><FiActivity /></div>
            <div className="metric-details">
              <span className="metric-value">99.9%</span>
              <span className="metric-label">Database Health</span>
            </div>
          </div>
          <div className="metric-card">
            <div className="metric-icon-wrapper orange"><FiAlertCircle /></div>
            <div className="metric-details">
              <span className="metric-value">0</span>
              <span className="metric-label">Pending Sync Logs</span>
            </div>
          </div>
        </div>
      )}

      {/* CORE SECTIONS GRID */}
      <div className="dashboard-sections">
        {/* Left side: Recent Purchase Orders */}
        <div className="dashboard-section main-sec">
          <div className="section-header">
            <h3>Recent Purchase Orders</h3>
          </div>
          <div className="table-responsive">
            <table className="po-dashboard-table">
              <thead>
                <tr>
                  <th>PO#</th>
                  <th>Vendor</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {purchaseOrders.map((po) => (
                  <tr key={po.poNo}>
                    <td><strong>{po.poNo}</strong></td>
                    <td>{po.vendor}</td>
                    <td>{po.amount}</td>
                    <td>
                      <span className={`status-badge-cell ${getStatusClass(po.status)}`}>
                        {po.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right side: Spending Trends SVG Chart */}
        <div className="dashboard-section side-sec">
          <div className="section-header">
            <h3>Spending Trends (6 Months)</h3>
          </div>
          <div className="chart-container">
            {hoveredData && (
              <div className="chart-tooltip">
                <span className="tooltip-month">{hoveredData.month}: </span>
                <span className="tooltip-amount">{hoveredData.display}</span>
              </div>
            )}
            
            <svg 
              viewBox={`0 0 ${chartWidth} ${chartHeight}`} 
              className="spending-svg-chart"
            >
              {/* Background horizontal grid lines */}
              {[0.25, 0.5, 0.75, 1].map((ratio, i) => (
                <line
                  key={i}
                  x1={padding}
                  y1={chartHeight - padding - (chartHeight - 2 * padding) * ratio}
                  x2={chartWidth - padding}
                  y2={chartHeight - padding - (chartHeight - 2 * padding) * ratio}
                  className="chart-grid-line"
                />
              ))}

              {/* Draw Chart Bars/Paths */}
              {spendingTrends.map((data, index) => {
                const x = padding + (index * (chartWidth - 2 * padding) / (spendingTrends.length - 1));
                const y = chartHeight - padding - (data.amount / maxAmount) * (chartHeight - 2 * padding);
                const barWidth = 14;

                return (
                  <g key={data.month} className="chart-node-group">
                    {/* SVG Rounded Bar */}
                    <rect
                      x={x - barWidth / 2}
                      y={y}
                      width={barWidth}
                      height={chartHeight - padding - y}
                      rx="4"
                      className={`chart-bar-rect ${hoveredData?.month === data.month ? 'active-bar' : ''}`}
                      onMouseEnter={() => setHoveredData(data)}
                      onMouseLeave={() => setHoveredData(null)}
                    />
                    {/* Month Label */}
                    <text
                      x={x}
                      y={chartHeight - 10}
                      textAnchor="middle"
                      className="chart-axis-label"
                    >
                      {data.month}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </div>

      {/* FOOTER QUICK ACTION BUTTONS */}
      <div className="dashboard-footer-actions">
        <Link to="/rfqs" className="dashboard-action-btn footer-btn">
          <FiPlus /> <span>+ new RFQ</span>
        </Link>
        <Link to="/vendors/new" className="dashboard-action-btn footer-btn">
          <FiPlus /> <span>Add Vendor</span>
        </Link>
        <Link to="/invoices" className="dashboard-action-btn footer-btn">
          <FiFileText /> <span>view Invoices</span>
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;
