import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { FiPlus, FiTrash2, FiUploadCloud, FiCheckCircle } from 'react-icons/fi';
import Dropdown from '../components/Dropdown';
import './RfqForm.css';

const RfqForm = () => {
  const navigate = useNavigate();
  const vendorsList = useSelector((state) => state.vendors.list);

  const [rfqTitle, setRfqTitle] = useState('Office Furniture procurement Q2');
  const [category, setCategory] = useState('Furniture');
  const [deadline, setDeadline] = useState('2026-06-15');
  const [description, setDescription] = useState('Ergonomic chairs and standing desks for 3rd floor');

  // Dynamic Line Items
  const [lineItems, setLineItems] = useState([
    { id: 1, item: 'Ergonomic chair', qty: 25, unit: 'NOS' },
    { id: 2, item: 'Standing desks', qty: 10, unit: 'NOS' }
  ]);
  const [newItem, setNewItem] = useState({ item: '', qty: '', unit: 'NOS' });

  // Assigned Vendors
  const [assignedVendors, setAssignedVendors] = useState([
    'Global Tech Solutions',
    'Apex Logistics'
  ]);
  const [selectedVendorToAssign, setSelectedVendorToAssign] = useState('');

  // Mock File Attachments
  const [attachments, setAttachments] = useState([]);

  const handleAddItem = (e) => {
    e.preventDefault();
    if (!newItem.item.trim() || !newItem.qty) return;
    setLineItems((prev) => [
      ...prev,
      { ...newItem, id: Date.now(), qty: Number(newItem.qty) }
    ]);
    setNewItem({ item: '', qty: '', unit: 'NOS' });
  };

  const handleRemoveItem = (id) => {
    setLineItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAssignVendor = () => {
    if (!selectedVendorToAssign || assignedVendors.includes(selectedVendorToAssign)) return;
    setAssignedVendors((prev) => [...prev, selectedVendorToAssign]);
    setSelectedVendorToAssign('');
  };

  const handleUnassignVendor = (vendorName) => {
    setAssignedVendors((prev) => prev.filter((v) => v !== vendorName));
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    setAttachments((prev) => [...prev, ...files.map(f => f.name)]);
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!rfqTitle.trim()) {
      alert('RFQ Title is required.');
      return;
    }
    if (lineItems.length === 0) {
      alert('Please add at least one line item.');
      return;
    }
    if (assignedVendors.length === 0) {
      alert('Please assign at least one vendor.');
      return;
    }
    alert(`RFQ "${rfqTitle}" has been broadcasted to ${assignedVendors.length} vendors!`);
    navigate('/');
  };

  return (
    <div className="rfq-form-container">
      <div className="rfq-header">
        <h1>Create RFQ's</h1>
        <p>New request for quotation details</p>
      </div>

      {/* Progress Steps Indicator */}
      <div className="rfq-steps-indicator">
        <div className="step-item active">
          <div className="step-circle">1</div>
          <span>RFQ Details</span>
        </div>
        <div className="step-line active"></div>
        <div className="step-item active">
          <div className="step-circle">2</div>
          <span>Line Items</span>
        </div>
        <div className="step-line"></div>
        <div className="step-item">
          <div className="step-circle">3</div>
          <span>Assign Vendors</span>
        </div>
      </div>

      <div className="rfq-grid">
        {/* Left Side: General Info Form */}
        <div className="rfq-panel left-panel">
          <form className="rfq-info-form">
            <div className="form-group">
              <label>RFQ's title *</label>
              <input
                type="text"
                value={rfqTitle}
                onChange={(e) => setRfqTitle(e.target.value)}
                placeholder="e.g. Office Furniture procurement Q2"
              />
            </div>

            <div className="form-group">
              <label>Category *</label>
              <Dropdown
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                options={['Furniture', 'IT Services', 'Logistics', 'Office Supplies']}
              />
            </div>

            <div className="form-group">
              <label>Deadline *</label>
              <input
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Description / Specifications</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows="4"
                placeholder="List detailed specifications here..."
              />
            </div>
          </form>
        </div>

        {/* Right Side: Line Items & Vendor Assignment */}
        <div className="rfq-panel right-panel">
          
          {/* Section: Line Items */}
          <div className="rfq-sub-section">
            <h3>Line Items</h3>
            <div className="table-responsive">
              <table className="rfq-items-table">
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Qty</th>
                    <th>Unit</th>
                    <th className="text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {lineItems.map((li) => (
                    <tr key={li.id}>
                      <td>{li.item}</td>
                      <td>{li.qty}</td>
                      <td>{li.unit}</td>
                      <td className="text-right">
                        <button onClick={() => handleRemoveItem(li.id)} className="icon-delete-btn" title="Remove line item">
                          <FiTrash2 />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Quick add items row */}
            <form onSubmit={handleAddItem} className="quick-add-item-form">
              <input
                type="text"
                placeholder="Add item name..."
                value={newItem.item}
                onChange={(e) => setNewItem(prev => ({ ...prev, item: e.target.value }))}
              />
              <input
                type="number"
                placeholder="Qty"
                style={{ width: '80px' }}
                value={newItem.qty}
                onChange={(e) => setNewItem(prev => ({ ...prev, qty: e.target.value }))}
              />
              <Dropdown
                value={newItem.unit}
                onChange={(e) => setNewItem(prev => ({ ...prev, unit: e.target.value }))}
                options={['NOS', 'KGS', 'LTR', 'BOX']}
                className="unit-dropdown"
              />
              <button type="submit" className="add-item-icon-btn"><FiPlus /></button>
            </form>
          </div>

          {/* Section: Assign Vendors */}
          <div className="rfq-sub-section">
            <h3>Assign Vendors</h3>
            <div className="assigned-vendors-list">
              {assignedVendors.map((vendor) => (
                <div key={vendor} className="assigned-vendor-tag">
                  <span>{vendor}</span>
                  <button onClick={() => handleUnassignVendor(vendor)} className="tag-remove-btn">&times;</button>
                </div>
              ))}
            </div>

            <div className="assign-vendor-actions">
              <Dropdown
                value={selectedVendorToAssign}
                onChange={(e) => setSelectedVendorToAssign(e.target.value)}
                options={vendorsList.map(v => v.name)}
                placeholder="Select vendor to invite..."
              />
              <button type="button" onClick={handleAssignVendor} className="assign-btn">Assign</button>
            </div>
          </div>

          {/* Section: Attachments */}
          <div className="rfq-sub-section">
            <h3>Attachments</h3>
            <label className="drag-drop-zone">
              <FiUploadCloud className="upload-icon" />
              <span>Drag & drop files or click to upload</span>
              <input type="file" multiple style={{ display: 'none' }} onChange={handleFileUpload} />
            </label>
            {attachments.length > 0 && (
              <div className="uploaded-files-list">
                {attachments.map((file, idx) => (
                  <div key={idx} className="file-badge">
                    <FiCheckCircle /> <span>{file}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>

      {/* Actions Bar */}
      <div className="rfq-actions-footer">
        <button type="button" onClick={handleSend} className="rfq-submit-btn primary">
          Save & Send to Vendors
        </button>
        <button type="button" onClick={() => { alert('RFQ saved as draft!'); navigate('/'); }} className="rfq-submit-btn secondary">
          Save as Draft
        </button>
      </div>
    </div>
  );
};

export default RfqForm;
