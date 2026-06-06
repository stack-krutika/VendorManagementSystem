import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './QuotationForm.css';

const QuotationForm = () => {
  const navigate = useNavigate();

  // Initial quotation lines from RFQ furniture specs
  const [quoteItems, setQuoteItems] = useState([
    { id: 1, name: 'Ergonomic chair', qty: 25, unitPrice: 3500, deliveryDays: 7 },
    { id: 2, name: 'Standing desks', qty: 10, unitPrice: 8200, deliveryDays: 14 }
  ]);

  const [gstPercent, setGstPercent] = useState(18);
  const [notes, setNotes] = useState('Payment terms: 20 days net. Full technical certification attached.');

  // Math totals calculation
  const [subtotal, setSubtotal] = useState(0);
  const [gstAmount, setGstAmount] = useState(0);
  const [grandTotal, setGrandTotal] = useState(0);

  useEffect(() => {
    const calculatedSubtotal = quoteItems.reduce((sum, item) => sum + (item.qty * (item.unitPrice || 0)), 0);
    const calculatedGst = Math.round(calculatedSubtotal * (gstPercent / 100));
    const calculatedGrandTotal = calculatedSubtotal + calculatedGst;

    setSubtotal(calculatedSubtotal);
    setGstAmount(calculatedGst);
    setGrandTotal(calculatedGrandTotal);
  }, [quoteItems, gstPercent]);

  const handlePriceChange = (id, newPrice) => {
    setQuoteItems((prev) => 
      prev.map((item) => item.id === id ? { ...item, unitPrice: Number(newPrice) } : item)
    );
  };

  const handleDeliveryChange = (id, days) => {
    setQuoteItems((prev) => 
      prev.map((item) => item.id === id ? { ...item, deliveryDays: Number(days) } : item)
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Quotation of ${grandTotal.toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })} submitted successfully!`);
    navigate('/');
  };

  return (
    <div className="quotation-form-container">
      <div className="quote-header">
        <h1>Submit Quotations</h1>
        <p>RFQ: office furniture procurement Q2 - deadline 15 June 2025</p>
      </div>

      {/* RFQ Summary Widget */}
      <div className="rfq-summary-card">
        <strong>RFQ Summary</strong>
        <p>Ergonomic chair &times; 25, standing desk &times; 10 - category: Furniture</p>
      </div>

      <form onSubmit={handleSubmit} className="quotation-form-body">
        <div className="form-main-content">
          
          {/* Items Table */}
          <div className="quote-table-card">
            <h3>Your Quotation</h3>
            <div className="table-responsive">
              <table className="quote-table">
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Qty</th>
                    <th>Unit Price (₹)</th>
                    <th>Total (₹)</th>
                    <th>Delivery (days)</th>
                  </tr>
                </thead>
                <tbody>
                  {quoteItems.map((item) => (
                    <tr key={item.id}>
                      <td><strong>{item.name}</strong></td>
                      <td>{item.qty}</td>
                      <td>
                        <input
                          type="number"
                          value={item.unitPrice}
                          onChange={(e) => handlePriceChange(item.id, e.target.value)}
                          className="table-input-field"
                        />
                      </td>
                      <td>
                        <strong>{((item.unitPrice || 0) * item.qty).toLocaleString('en-IN')}</strong>
                      </td>
                      <td>
                        <input
                          type="number"
                          value={item.deliveryDays}
                          onChange={(e) => handleDeliveryChange(item.id, e.target.value)}
                          className="table-input-field narrow"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Tax & Notes details */}
          <div className="notes-taxes-grid">
            <div className="form-group">
              <label>Tax / GST %</label>
              <input
                type="number"
                value={gstPercent}
                onChange={(e) => setGstPercent(Number(e.target.value))}
                placeholder="e.g. 18"
              />
            </div>
            
            <div className="form-group full-span">
              <label>Note / terms</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows="4"
                placeholder="Add special delivery remarks, payment policies..."
              />
            </div>
          </div>

        </div>

        {/* Cost Summary Box (Sidebar panel style) */}
        <div className="quote-summary-panel">
          <h3>Cost Summary</h3>
          <div className="summary-rows">
            <div className="summary-row-item">
              <span className="row-label">Subtotal</span>
              <span className="row-val">₹{subtotal.toLocaleString('en-IN')}</span>
            </div>
            <div className="summary-row-item">
              <span className="row-label">GST ({gstPercent}%)</span>
              <span className="row-val">₹{gstAmount.toLocaleString('en-IN')}</span>
            </div>
            <div className="summary-row-item grand-total-highlight">
              <span className="row-label">Grand total</span>
              <span className="row-val">₹{grandTotal.toLocaleString('en-IN')}</span>
            </div>
          </div>

          <div className="action-buttons-group-vertical">
            <button type="submit" className="submit-btn primary">
              Submit Quotation
            </button>
            <button type="button" onClick={() => { alert('Quotation draft saved!'); navigate('/'); }} className="submit-btn secondary">
              Save Draft
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default QuotationForm;
