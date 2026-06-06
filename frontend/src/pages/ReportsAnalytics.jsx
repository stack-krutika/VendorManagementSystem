import React, { useState } from 'react';
import { FiTrendingUp, FiPieChart, FiUsers, FiShoppingBag, FiDollarSign } from 'react-icons/fi';
import './ReportsAnalytics.css';

const ReportsAnalytics = () => {
  const [activeTab, setActiveTab] = useState('Overview');

  // Key KPI Cards
  const kpis = [
    { label: 'Total Spend', val: '₹12.4 L', change: '+14% from Q1', icon: <FiDollarSign />, color: 'green' },
    { label: 'Active Vendors', val: '28', change: '+3 new this month', icon: <FiUsers />, color: 'blue' },
    { label: 'PO Fulfillment', val: '94%', change: '+1.5% SLA improvement', icon: <FiShoppingBag />, color: 'purple' },
    { label: 'Savings Identified', val: '₹1.8 L', change: '8.4% cost reduction', icon: <FiTrendingUp />, color: 'orange' }
  ];

  // Spend by Category Data
  const categories = [
    { name: 'IT Infrastructure', spend: 540000, color: '#aa3bff', percentage: '43%' },
    { name: 'Office Furniture', spend: 320000, color: '#3b82f6', percentage: '26%' },
    { name: 'Logistics & Shipping', spend: 210000, color: '#10b981', percentage: '17%' },
    { name: 'Office Supplies', spend: 170000, color: '#f59e0b', percentage: '14%' }
  ];

  // Top Vendors list
  const topVendors = [
    { name: 'Infra Supplies Pvt Ltd', category: 'Furniture', orders: 12, volume: '₹3,80,000', rating: '4.8' },
    { name: 'Global Tech Solutions', category: 'IT Services', orders: 8, volume: '₹3,10,000', rating: '4.6' },
    { name: 'Apex Logistics', category: 'Logistics', orders: 15, volume: '₹2,10,000', rating: '4.5' },
    { name: 'Office Need Co.', category: 'Office Supplies', orders: 6, volume: '₹1,40,000', rating: '4.1' }
  ];

  // Monthly trend for SVG chart
  const monthlyTrend = [
    { month: 'Jan', spend: 1.2 },
    { month: 'Feb', spend: 1.8 },
    { month: 'Mar', spend: 2.1 },
    { month: 'Apr', spend: 1.5 },
    { month: 'May', spend: 2.8 },
    { month: 'Jun', spend: 3.0 }
  ];

  const maxMonthlySpend = 3.5;

  return (
    <div className="analytics-container">
      <div className="analytics-header">
        <h1>Reports & Analytics</h1>
        <p>Real-time insights on organizational spend, vendor performance, and contract SLAs.</p>
      </div>

      {/* KPI Cards Grid */}
      <div className="kpi-grid">
        {kpis.map((kpi, idx) => (
          <div key={idx} className="kpi-card">
            <div className={`kpi-icon-wrapper ${kpi.color}`}>
              {kpi.icon}
            </div>
            <div className="kpi-info">
              <span className="kpi-val">{kpi.val}</span>
              <span className="kpi-label">{kpi.label}</span>
              <span className="kpi-change">{kpi.change}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Graphs & Charts Grid */}
      <div className="analytics-graphs-grid">
        
        {/* Custom SVG Spend Trend Bar Chart */}
        <div className="analytics-graph-card">
          <div className="graph-card-header">
            <h3>Spend Trend (Last 6 Months)</h3>
            <span className="axis-unit">Volume (in Lakhs ₹)</span>
          </div>
          <div className="svg-trend-wrapper">
            <svg viewBox="0 0 500 220" className="analytics-svg-chart">
              {/* Grid lines */}
              {[0, 1, 2, 3].map((val) => (
                <g key={val}>
                  <line
                    x1="40"
                    y1={170 - (val * 45)}
                    x2="480"
                    y2={170 - (val * 45)}
                    className="trend-grid-line"
                  />
                  <text x="15" y={174 - (val * 45)} className="trend-axis-label">{val}L</text>
                </g>
              ))}

              {/* Draw Bars */}
              {monthlyTrend.map((data, idx) => {
                const x = 60 + idx * 70;
                const barHeight = (data.spend / maxMonthlySpend) * 150;
                const y = 170 - barHeight;
                const barWidth = 28;

                return (
                  <g key={data.month}>
                    {/* Animated visual bar */}
                    <rect
                      x={x}
                      y={y}
                      width={barWidth}
                      height={barHeight}
                      rx="6"
                      className="trend-bar-rect"
                    />
                    {/* Value indicator on top */}
                    <text
                      x={x + barWidth / 2}
                      y={y - 8}
                      textAnchor="middle"
                      className="trend-bar-value-label"
                    >
                      {data.spend}L
                    </text>
                    {/* Month Label */}
                    <text
                      x={x + barWidth / 2}
                      y="192"
                      textAnchor="middle"
                      className="trend-month-label"
                    >
                      {data.month}
                    </text>
                  </g>
                );
              })}
              {/* Axis line */}
              <line x1="40" y1="170" x2="480" y2="170" stroke="var(--border)" strokeWidth="2" />
            </svg>
          </div>
        </div>

        {/* Spend Category Proportions */}
        <div className="analytics-graph-card">
          <div className="graph-card-header">
            <h3>Spend by Category</h3>
            <span className="axis-unit">Distribution %</span>
          </div>
          <div className="category-bars-list">
            {categories.map((cat, idx) => (
              <div key={idx} className="category-bar-item">
                <div className="category-meta">
                  <span className="cat-name">{cat.name}</span>
                  <span className="cat-spend">₹{(cat.spend / 1000).toFixed(0)}k ({cat.percentage})</span>
                </div>
                <div className="bar-track">
                  <div 
                    className="bar-fill"
                    style={{ 
                      width: cat.percentage, 
                      backgroundColor: cat.color 
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Top Vendors Table */}
      <div className="analytics-table-card">
        <div className="graph-card-header">
          <h3>Top Vendors by Spend Volume</h3>
          <p className="subtitle">Ranked by contract value and SLA rating index.</p>
        </div>
        <div className="table-responsive">
          <table className="analytics-vendors-table">
            <thead>
              <tr>
                <th>Vendor</th>
                <th>Category</th>
                <th className="text-center">Orders</th>
                <th className="text-right">Volume (₹)</th>
                <th className="text-right">SLA Rating</th>
              </tr>
            </thead>
            <tbody>
              {topVendors.map((vendor, idx) => (
                <tr key={idx}>
                  <td><strong>{vendor.name}</strong></td>
                  <td><span className="category-tag">{vendor.category}</span></td>
                  <td className="text-center">{vendor.orders}</td>
                  <td className="text-right"><strong>{vendor.volume}</strong></td>
                  <td className="text-right">
                    <span className="sla-pill">{vendor.rating} / 5.0</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

export default ReportsAnalytics;
