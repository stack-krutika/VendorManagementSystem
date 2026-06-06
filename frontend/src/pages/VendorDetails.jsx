import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { FiArrowLeft, FiEdit, FiTrash2, FiMapPin, FiMail, FiPhone, FiUser, FiCreditCard, FiAward } from 'react-icons/fi';
import { updateVendor, deleteVendor } from '../store/slices/vendorSlice';
import './VendorDetails.css';

const VendorDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const vendor = useSelector((state) => 
    state.vendors.list.find((v) => v.id === id)
  );

  // Evaluation states
  const [quality, setQuality] = useState(80);
  const [delivery, setDelivery] = useState(80);
  const [pricing, setPricing] = useState(80);
  const [evalSaving, setEvalSaving] = useState(false);

  // Sync state if vendor changes
  useEffect(() => {
    if (vendor) {
      // Setup default rating breakdown based on their current score
      setQuality(vendor.score);
      setDelivery(vendor.score);
      setPricing(vendor.score);
    }
  }, [vendor]);

  if (!vendor) {
    return (
      <div className="not-found-container">
        <h2>Vendor Not Found</h2>
        <p>The vendor you are looking for does not exist or has been deleted.</p>
        <Link to="/vendors" className="back-link">
          <FiArrowLeft /> Back to Vendors
        </Link>
      </div>
    );
  }

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete vendor "${vendor.name}"?`)) {
      dispatch(deleteVendor(vendor.id));
      navigate('/vendors');
    }
  };

  const handleEvaluate = (e) => {
    e.preventDefault();
    setEvalSaving(true);
    
    // Average rating
    const newScore = Math.round((quality + delivery + pricing) / 3);

    setTimeout(() => {
      dispatch(updateVendor({
        id: vendor.id,
        score: newScore
      }));
      setEvalSaving(false);
      alert('Performance evaluation saved successfully!');
    }, 600);
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'Active': return 'status-active';
      case 'Pending': return 'status-pending';
      case 'Suspended': return 'status-suspended';
      default: return '';
    }
  };

  const getScoreGrade = (score) => {
    if (score >= 90) return { label: 'Excellent', class: 'grade-excellent' };
    if (score >= 80) return { label: 'Good', class: 'grade-good' };
    if (score >= 70) return { label: 'Satisfactory', class: 'grade-sat' };
    return { label: 'Needs Improvement', class: 'grade-needs-imp' };
  };

  const grade = getScoreGrade(vendor.score);

  return (
    <div className="vendor-details-container">
      <div className="details-header-nav">
        <Link to="/vendors" className="back-nav-btn">
          <FiArrowLeft /> Back to List
        </Link>
        <div className="action-buttons-group">
          <button onClick={handleDelete} className="details-action-btn delete">
            <FiTrash2 /> Delete
          </button>
        </div>
      </div>

      <div className="details-grid">
        {/* Profile Info Card */}
        <div className="details-card profile-info-card">
          <div className="profile-hero">
            <div className="profile-avatar">{vendor.name[0]}</div>
            <div className="profile-meta">
              <h2>{vendor.name}</h2>
              <span className="category-tag">{vendor.category}</span>
              <span className={`status-badge-cell ${getStatusClass(vendor.status)}`}>
                {vendor.status}
              </span>
            </div>
          </div>

          <div className="profile-details-list">
            <div className="detail-item">
              <FiUser className="item-icon" />
              <div className="item-content">
                <span className="item-label">Primary Contact</span>
                <span className="item-value">{vendor.contactPerson}</span>
              </div>
            </div>

            <div className="detail-item">
              <FiMail className="item-icon" />
              <div className="item-content">
                <span className="item-label">Email Address</span>
                <span className="item-value">{vendor.email}</span>
              </div>
            </div>

            <div className="detail-item">
              <FiPhone className="item-icon" />
              <div className="item-content">
                <span className="item-label">Phone Number</span>
                <span className="item-value">{vendor.phone}</span>
              </div>
            </div>

            <div className="detail-item">
              <FiMapPin className="item-icon" />
              <div className="item-content">
                <span className="item-label">Business Address</span>
                <span className="item-value">{vendor.address}</span>
              </div>
            </div>

            <div className="detail-item">
              <FiCreditCard className="item-icon" />
              <div className="item-content">
                <span className="item-label">Payment Terms</span>
                <span className="item-value">{vendor.paymentTerms}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Score & Evaluation Card */}
        <div className="details-card evaluation-card">
          <div className="score-summary-circle">
            <div className="circle-content">
              <span className="score-percent">{vendor.score}%</span>
              <span className="score-title">Performance</span>
            </div>
          </div>
          
          <div className="grade-badge-wrapper">
            <span className={`grade-badge ${grade.class}`}>{grade.label}</span>
          </div>

          <form onSubmit={handleEvaluate} className="evaluation-form">
            <h3>Update KPI Performance</h3>
            <div className="slider-group">
              <div className="slider-label">
                <span>Quality of Service</span>
                <span className="slider-val">{quality}%</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={quality} 
                onChange={(e) => setQuality(Number(e.target.value))} 
              />
            </div>

            <div className="slider-group">
              <div className="slider-label">
                <span>Delivery & Lead Times</span>
                <span className="slider-val">{delivery}%</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={delivery} 
                onChange={(e) => setDelivery(Number(e.target.value))} 
              />
            </div>

            <div className="slider-group">
              <div className="slider-label">
                <span>Pricing & Cost Competitiveness</span>
                <span className="slider-val">{pricing}%</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={pricing} 
                onChange={(e) => setPricing(Number(e.target.value))} 
              />
            </div>

            <button type="submit" className="save-eval-btn" disabled={evalSaving}>
              {evalSaving ? 'Saving...' : 'Recalculate & Save Score'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default VendorDetails;
