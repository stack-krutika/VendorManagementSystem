import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiCheckCircle, FiAward, FiStar, FiClock, FiCreditCard } from 'react-icons/fi';
import './QuotationComparison.css';

const QuotationComparison = () => {
  const navigate = useNavigate();

  const comparisonData = {
    rfq: 'office furniture procurement q2',
    quotesCount: 3,
    vendors: [
      {
        id: '1',
        name: 'Infra Supplies Pvt Ltd',
        isLowest: true,
        grandTotal: 185000,
        gst: '18%',
        delivery: '10 days',
        rating: '4.5/5',
        terms: '30 days net'
      },
      {
        id: '2',
        name: 'TechCore LTD',
        isLowest: false,
        grandTotal: 200010,
        gst: '18%',
        delivery: '14 days',
        rating: '4.2/5',
        terms: '30 days net'
      },
      {
        id: '3',
        name: 'Office Need Co.',
        isLowest: false,
        grandTotal: 214800,
        gst: '18%',
        delivery: '7 days',
        rating: '3.8/5',
        terms: '15 days net'
      }
    ]
  };

  const handleSelectVendor = (vendorName) => {
    alert(`Quotation Selected: "${vendorName}" has been chosen for "${comparisonData.rfq}". Initiating L1 approval chain...`);
    navigate('/approvals');
  };

  return (
    <div className="comparison-container">
      <div className="comparison-header">
        <h1>Quotation Comparison</h1>
        <p>RFQ: {comparisonData.rfq} &mdash; {comparisonData.quotesCount} quotations received</p>
      </div>

      <div className="comparison-card">
        <div className="table-responsive">
          <table className="comparison-table">
            <thead>
              <tr>
                <th className="criteria-header-cell">Evaluation Criteria</th>
                {comparisonData.vendors.map((vendor) => (
                  <th 
                    key={vendor.id} 
                    className={`vendor-header-cell ${vendor.isLowest ? 'lowest-highlight-header' : ''}`}
                  >
                    <div className="vendor-header-content">
                      {vendor.isLowest && <span className="lowest-badge-label">Infra Supplies (Lowest)</span>}
                      {!vendor.isLowest && <span className="vendor-name-label">{vendor.name}</span>}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <div className="criteria-label-cell">
                    <FiAward className="criteria-icon" /> <strong>Grand Total</strong>
                  </div>
                </td>
                {comparisonData.vendors.map((v) => (
                  <td key={v.id} className={v.isLowest ? 'lowest-highlight-cell bold-val' : 'bold-val'}>
                    ₹{v.grandTotal.toLocaleString('en-IN')}
                  </td>
                ))}
              </tr>
              <tr>
                <td>
                  <div className="criteria-label-cell">
                    <FiAward className="criteria-icon" /> <span>GST %</span>
                  </div>
                </td>
                {comparisonData.vendors.map((v) => (
                  <td key={v.id} className={v.isLowest ? 'lowest-highlight-cell' : ''}>
                    {v.gst}
                  </td>
                ))}
              </tr>
              <tr>
                <td>
                  <div className="criteria-label-cell">
                    <FiClock className="criteria-icon" /> <span>Delivery Timeline</span>
                  </div>
                </td>
                {comparisonData.vendors.map((v) => (
                  <td key={v.id} className={v.isLowest ? 'lowest-highlight-cell' : ''}>
                    {v.delivery}
                  </td>
                ))}
              </tr>
              <tr>
                <td>
                  <div className="criteria-label-cell">
                    <FiStar className="criteria-icon" /> <span>Vendor Rating</span>
                  </div>
                </td>
                {comparisonData.vendors.map((v) => (
                  <td key={v.id} className={v.isLowest ? 'lowest-highlight-cell' : ''}>
                    <span className="rating-pill">{v.rating}</span>
                  </td>
                ))}
              </tr>
              <tr>
                <td>
                  <div className="criteria-label-cell">
                    <FiCreditCard className="criteria-icon" /> <span>Payment Terms</span>
                  </div>
                </td>
                {comparisonData.vendors.map((v) => (
                  <td key={v.id} className={v.isLowest ? 'lowest-highlight-cell' : ''}>
                    {v.terms}
                  </td>
                ))}
              </tr>
              <tr className="actions-row">
                <td className="border-none"></td>
                {comparisonData.vendors.map((v) => (
                  <td key={v.id} className={`border-none ${v.isLowest ? 'lowest-highlight-cell' : ''}`}>
                    <button 
                      onClick={() => handleSelectVendor(v.name)}
                      className={`select-vendor-btn ${v.isLowest ? 'lowest-btn' : ''}`}
                    >
                      {v.isLowest ? (
                        <>
                          <FiCheckCircle /> Select & Approve
                        </>
                      ) : (
                        'Select'
                      )}
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        <div className="comparison-legend">
          <div className="legend-marker"></div>
          <span>Green column highlights the lowest price quotation. Selecting a vendor launches the procurement approval matrix.</span>
        </div>
      </div>
    </div>
  );
};

export default QuotationComparison;
