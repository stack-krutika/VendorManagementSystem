import React, { useState } from 'react';
import { FiDownload, FiPrinter, FiCheckCircle, FiFileText } from 'react-icons/fi';
import './POInvoice.css';

const POInvoice = () => {
  const [paymentStatus, setPaymentStatus] = useState('Pending Payment');

  const invoiceData = {
    poNumber: 'PO-2025-0068',
    invoiceDate: '22 May 2025',
    poDate: '21 May 2025',
    dueDate: '21 June 2025',
    billTo: {
      orgName: 'Your Organization Name',
      address: '123 Business Park, Ahmedabad, Gujarat',
      gstin: '25383438AFB'
    },
    vendor: {
      name: 'Infra Supplies Pvt Ltd',
      address: '456, Industrial Estate, Surat, Gujarat',
      gstin: '343434DB4523'
    },
    items: [
      { name: 'Ergonomic chair', qty: 25, unitPrice: 3500 },
      { name: 'Standing desks', qty: 10, unitPrice: 8200 }
    ],
    subtotal: 169500,
    cgstPercent: 9,
    sgstPercent: 9,
    cgstAmount: 15255,
    sgstAmount: 15255,
    grandTotal: 200010
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    alert('Simulating PDF compilation...\nInvoice PDF has been compiled and downloaded!');
  };

  const handleMarkAsPaid = () => {
    setPaymentStatus('Paid');
    alert(`Invoice ${invoiceData.poNumber} has been updated to PAID!`);
  };

  return (
    <div className="invoice-container">
      {/* Top Header controls */}
      <div className="invoice-actions-header">
        <div>
          <h1>Purchase Order & Invoice</h1>
          <div className="invoice-status-row">
            <span className="po-sequence-label">{invoiceData.poNumber}</span>
            <span className={`status-badge-cell ${paymentStatus === 'Paid' ? 'status-active' : 'status-pending'}`}>
              {paymentStatus}
            </span>
            {paymentStatus !== 'Paid' && (
              <button onClick={handleMarkAsPaid} className="mark-paid-link-btn">
                Mark as Paid
              </button>
            )}
          </div>
        </div>
        
        <div className="btn-actions-group">
          <button onClick={handleDownload} className="invoice-header-btn">
            <FiDownload /> Download PDF
          </button>
          <button onClick={handlePrint} className="invoice-header-btn">
            <FiPrinter /> Print
          </button>
        </div>
      </div>

      {/* Bill To vs Vendor Grid */}
      <div className="invoice-addresses-grid">
        <div className="address-panel">
          <h4>Bill To</h4>
          <strong className="org-title">{invoiceData.billTo.orgName}</strong>
          <p>{invoiceData.billTo.address}</p>
          <span className="gstin-tag">GSTIN: {invoiceData.billTo.gstin}</span>
        </div>

        <div className="address-panel">
          <h4>Vendor</h4>
          <strong className="org-title">{invoiceData.vendor.name}</strong>
          <p>{invoiceData.vendor.address}</p>
          <span className="gstin-tag">GSTIN: {invoiceData.vendor.gstin}</span>
        </div>
      </div>

      {/* Metadata Panel */}
      <div className="invoice-metadata-panel">
        <div className="meta-item">
          <span className="lbl">PO Number</span>
          <span className="val">{invoiceData.poNumber}</span>
        </div>
        <div className="meta-item">
          <span className="lbl">Invoice Date</span>
          <span className="val">{invoiceData.invoiceDate}</span>
        </div>
        <div className="meta-item">
          <span className="lbl">PO Date</span>
          <span className="val">{invoiceData.poDate}</span>
        </div>
        <div className="meta-item">
          <span className="lbl">Due Date</span>
          <span className="val">{invoiceData.dueDate}</span>
        </div>
      </div>

      {/* Invoice Line Items Table */}
      <div className="invoice-table-wrapper">
        <table className="invoice-items-table">
          <thead>
            <tr>
              <th>Item Description</th>
              <th className="text-center">Qty</th>
              <th className="text-right">Unit Price (₹)</th>
              <th className="text-right">Total (₹)</th>
            </tr>
          </thead>
          <tbody>
            {invoiceData.items.map((item, index) => (
              <tr key={index}>
                <td><strong>{item.name}</strong></td>
                <td className="text-center">{item.qty}</td>
                <td className="text-right">{item.unitPrice.toLocaleString('en-IN')}</td>
                <td className="text-right">{(item.qty * item.unitPrice).toLocaleString('en-IN')}</td>
              </tr>
            ))}
            {/* Calculation subrows */}
            <tr className="calc-row first-calc">
              <td colSpan="2" className="border-none"></td>
              <td className="text-right sub-label">Subtotal</td>
              <td className="text-right sub-val">₹{invoiceData.subtotal.toLocaleString('en-IN')}</td>
            </tr>
            <tr className="calc-row">
              <td colSpan="2" className="border-none"></td>
              <td className="text-right sub-label">CGST (9%)</td>
              <td className="text-right sub-val">₹{invoiceData.cgstAmount.toLocaleString('en-IN')}</td>
            </tr>
            <tr className="calc-row">
              <td colSpan="2" className="border-none"></td>
              <td className="text-right sub-label">SGST (9%)</td>
              <td className="text-right sub-val">₹{invoiceData.sgstAmount.toLocaleString('en-IN')}</td>
            </tr>
            <tr className="calc-row grand-total-row">
              <td colSpan="2" className="border-none"></td>
              <td className="text-right grand-label">Grand Total</td>
              <td className="text-right grand-val">₹{invoiceData.grandTotal.toLocaleString('en-IN')}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default POInvoice;
