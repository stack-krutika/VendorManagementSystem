import React, { useState } from 'react';
import { FiActivity, FiFolder, FiGitPullRequest, FiCheckSquare, FiFileText } from 'react-icons/fi';
import './ActivityLogs.css';

const ActivityLogs = () => {
  const [filter, setFilter] = useState('All');

  const logs = [
    {
      id: 1,
      type: 'RFQ',
      icon: <FiFolder />,
      title: 'RFQ #1008 "Cloud Servers" Published',
      description: 'Procurement Officer Jane Officer broadcasted the request to 4 cloud providers.',
      timestamp: 'Today, 11:20 AM',
      badgeClass: 'rfq'
    },
    {
      id: 2,
      type: 'Quotations',
      icon: <FiGitPullRequest />,
      title: 'Quotation Received from Infra Supplies Pvt Ltd',
      description: 'Quotation total ₹1,85,000 with 10 days delivery timeline submitted for RFQ Office Furniture.',
      timestamp: 'Yesterday, 4:45 PM',
      badgeClass: 'quote'
    },
    {
      id: 3,
      type: 'Approvals',
      icon: <FiCheckSquare />,
      title: 'L1 Approval Completed for PO-2025-0068',
      description: 'Rahul Mehta approved the cost projection of ₹1,85,400 with note "Within quarterly budget limit".',
      timestamp: '2 days ago',
      badgeClass: 'approval'
    },
    {
      id: 4,
      type: 'Invoices',
      icon: <FiFileText />,
      title: 'Invoice generated for PO-2025-0067',
      description: 'System generated invoice with GST 18% for Apex Logistics.',
      timestamp: '3 days ago',
      badgeClass: 'invoice'
    },
    {
      id: 5,
      type: 'RFQ',
      icon: <FiFolder />,
      title: 'RFQ #1005 "Office Stationery Q2" Closed',
      description: 'RFQ closed automatically after reaching deadline of 1 June 2025.',
      timestamp: '4 days ago',
      badgeClass: 'rfq'
    },
    {
      id: 6,
      type: 'Invoices',
      icon: <FiFileText />,
      title: 'Invoice paid for PO-2025-0065',
      description: 'Finance desk marked the invoice amount of ₹42,500 as settled.',
      timestamp: '1 week ago',
      badgeClass: 'invoice'
    }
  ];

  const filteredLogs = filter === 'All' ? logs : logs.filter(log => log.type === filter);

  return (
    <div className="activity-container">
      <div className="activity-header">
        <h1>Activity Logs</h1>
        <p>Monitor procurement workflows, user actions, and document lifecycles.</p>
      </div>

      {/* Filter Tabs */}
      <div className="activity-filters">
        {['All', 'RFQ', 'Quotations', 'Approvals', 'Invoices'].map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`filter-tab-btn ${filter === tab ? 'active' : ''}`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Timeline Section */}
      <div className="timeline-wrapper">
        {filteredLogs.length > 0 ? (
          <div className="timeline-items">
            {filteredLogs.map((log) => (
              <div key={log.id} className="timeline-item-card">
                <div className={`timeline-icon-badge ${log.badgeClass}`}>
                  {log.icon}
                </div>
                <div className="timeline-content-body">
                  <div className="timeline-meta-row">
                    <span className="log-type-tag">{log.type}</span>
                    <span className="log-timestamp">{log.timestamp}</span>
                  </div>
                  <h3 className="log-title">{log.title}</h3>
                  <p className="log-desc">{log.description}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-logs-state">
            <FiActivity className="empty-icon" />
            <p>No activity logs found for category "{filter}".</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ActivityLogs;
