import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiCheckCircle, FiClock, FiCheck, FiX, FiFileText } from 'react-icons/fi';
import './ApprovalWorkflow.css';

const ApprovalWorkflow = () => {
  const navigate = useNavigate();
  const [remarks, setRemarks] = useState('');
  const [approvedState, setApprovedState] = useState(false);

  const workflowInfo = {
    rfq: 'office furniture Q2',
    vendor: 'Infra Supplies',
    cost: '₹1,85,400',
    approvalChain: [
      { name: 'Rahul Mehta', role: 'Procurement head', status: 'Approved', date: 'May 20, 10:32 Am' },
      { name: 'Priya Shah', role: 'finance manager', status: 'Awaiting', date: 'Assigned May 21' }
    ]
  };

  const handleApproveAction = () => {
    setApprovedState(true);
    alert(`L2 Approval Granted by Priya Shah! Remarks: "${remarks || 'None'}"\nGenerating Purchase Order PO-2025-0068...`);
    navigate('/invoices');
  };

  const handleRejectAction = () => {
    const reason = prompt('Please enter rejection reason:');
    if (reason === null) return;
    alert(`Procurement Request Rejected. Reason: "${reason}"`);
    navigate('/');
  };

  return (
    <div className="workflow-container">
      <div className="workflow-header">
        <h1>Approval Workflow</h1>
        <p>RFQ: {workflowInfo.rfq} &mdash; Vendor: {workflowInfo.vendor} &mdash; {workflowInfo.cost}</p>
      </div>

      {/* Progress Steps Stepper */}
      <div className="workflow-stepper">
        <div className="step active">
          <div className="step-num">1</div>
          <div className="step-lbl">Submitted</div>
        </div>
        <div className="connector active"></div>
        
        <div className="step active">
          <div className="step-num">2</div>
          <div className="step-lbl">L1 Review</div>
        </div>
        <div className="connector active"></div>
        
        <div className="step current">
          <div className="step-num">3</div>
          <div className="step-lbl">L2 Approval</div>
        </div>
        <div className="connector"></div>
        
        <div className="step">
          <div className="step-num">4</div>
          <div className="step-lbl">Generate PO</div>
        </div>
      </div>

      <div className="workflow-grid">
        {/* Left: Chain and Remarks */}
        <div className="workflow-panel left-panel">
          <div className="workflow-sub-section">
            <h3>Approval Chain</h3>
            <div className="chain-list">
              {workflowInfo.approvalChain.map((chain, idx) => (
                <div key={idx} className={`chain-card ${chain.status.toLowerCase()}`}>
                  <div className="chain-status-icon">
                    {chain.status === 'Approved' ? <FiCheckCircle className="icon-approved" /> : <FiClock className="icon-awaiting" />}
                  </div>
                  <div className="chain-meta">
                    <strong className="chain-name">{chain.name} ({chain.role})</strong>
                    <span className="chain-date">{chain.status} &bull; {chain.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="workflow-sub-section border-none">
            <h3>Approval Remarks</h3>
            <textarea
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              placeholder="Add your comments or conditions...."
              rows="4"
              className="remarks-textarea"
            />
          </div>
        </div>

        {/* Right: Quotation Details Card & Action Buttons */}
        <div className="workflow-panel right-panel">
          <div className="quotation-summary-card">
            <h3>Quotations Summary</h3>
            <div className="summary-list">
              <div className="summary-item">
                <span className="lbl">Vendor</span>
                <span className="val font-highlight">Infra Supplies PVT LTD</span>
              </div>
              <div className="summary-item">
                <span className="lbl">Total</span>
                <span className="val font-highlight">₹1,85,400</span>
              </div>
              <div className="summary-item">
                <span className="lbl">Delivery</span>
                <span className="val">10 days</span>
              </div>
              <div className="summary-item">
                <span className="lbl">Rating</span>
                <span className="val score-highlight">4.5/5</span>
              </div>
            </div>

            <div className="workflow-action-buttons">
              <button 
                onClick={handleApproveAction} 
                className="workflow-btn approve-btn"
              >
                <FiCheck /> Approve
              </button>
              <button 
                onClick={handleRejectAction} 
                className="workflow-btn reject-btn"
              >
                <FiX /> Reject
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApprovalWorkflow;
