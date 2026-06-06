import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { FiArrowLeft, FiPlusCircle } from 'react-icons/fi';
import { addVendor } from '../store/slices/vendorSlice';
import './VendorForm.css';

const VendorForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    category: 'IT Services',
    address: '',
    paymentTerms: 'Net 30',
    contactPerson: '',
    status: 'Pending'
  });

  const [errors, setErrors] = useState({});

  const categories = [
    'IT Services',
    'Logistics',
    'Catering',
    'Office Supplies',
    'Marketing',
    'Consulting',
    'Utilities'
  ];

  const paymentTermsOptions = [
    'Due on Receipt',
    'Net 15',
    'Net 30',
    'Net 45',
    'Net 60'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    // Clear error
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Vendor name is required.';
    if (!formData.contactPerson.trim()) tempErrors.contactPerson = 'Contact person is required.';
    
    // Simple email validation
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email.';
    }

    if (!formData.phone.trim()) {
      tempErrors.phone = 'Phone number is required.';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    dispatch(addVendor(formData));
    alert('Vendor created successfully!');
    navigate('/vendors');
  };

  return (
    <div className="vendor-form-container">
      <div className="form-header-nav">
        <Link to="/vendors" className="back-nav-btn">
          <FiArrowLeft /> Back to Vendors
        </Link>
      </div>

      <div className="form-card">
        <div className="form-card-title">
          <h2>Register New Vendor</h2>
          <p>Fill out the vendor details below to register them in the system.</p>
        </div>

        <form onSubmit={handleSubmit} className="vendor-form">
          <div className="form-grid">
            <div className="form-group full-width">
              <label htmlFor="name">Vendor Company Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="e.g. Acme Corporation"
                value={formData.name}
                onChange={handleChange}
                className={errors.name ? 'error' : ''}
              />
              {errors.name && <span className="error-message">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="contactPerson">Contact Person Name *</label>
              <input
                type="text"
                id="contactPerson"
                name="contactPerson"
                placeholder="e.g. Jane Doe"
                value={formData.contactPerson}
                onChange={handleChange}
                className={errors.contactPerson ? 'error' : ''}
              />
              {errors.contactPerson && <span className="error-message">{errors.contactPerson}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="category">Category *</label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="e.g. vendor@acme.com"
                value={formData.email}
                onChange={handleChange}
                className={errors.email ? 'error' : ''}
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone Number *</label>
              <input
                type="text"
                id="phone"
                name="phone"
                placeholder="e.g. +1 555-0100"
                value={formData.phone}
                onChange={handleChange}
                className={errors.phone ? 'error' : ''}
              />
              {errors.phone && <span className="error-message">{errors.phone}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="paymentTerms">Payment Terms *</label>
              <select
                id="paymentTerms"
                name="paymentTerms"
                value={formData.paymentTerms}
                onChange={handleChange}
              >
                {paymentTermsOptions.map(term => (
                  <option key={term} value={term}>{term}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="status">Initial Status</label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Active">Active</option>
                <option value="Pending">Pending Review</option>
                <option value="Suspended">Suspended</option>
              </select>
            </div>

            <div className="form-group full-width">
              <label htmlFor="address">Business Address</label>
              <textarea
                id="address"
                name="address"
                placeholder="e.g. 123 Main St, Suite 100, City, State"
                rows="3"
                value={formData.address}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-actions-footer">
            <button type="submit" className="submit-btn">
              <FiPlusCircle /> Register Vendor
            </button>
            <Link to="/vendors" className="cancel-btn">
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default VendorForm;
