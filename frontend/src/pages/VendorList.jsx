import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { FiSearch, FiPlus, FiTrash2, FiEye, FiFilter } from 'react-icons/fi';
import { 
  deleteVendor, 
  setSearchQuery, 
  setFilterCategory, 
  setFilterStatus 
} from '../store/slices/vendorSlice';
import './VendorList.css';

const VendorList = () => {
  const dispatch = useDispatch();
  const { 
    list: vendors, 
    searchQuery, 
    filterCategory, 
    filterStatus 
  } = useSelector((state) => state.vendors);

  // Categories list dynamically derived + 'All'
  const categories = ['All', ...new Set(vendors.map(v => v.category))];
  const statuses = ['All', 'Active', 'Pending', 'Suspended'];

  // Filter vendors
  const filteredVendors = vendors.filter((vendor) => {
    const matchesSearch = 
      vendor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vendor.contactPerson.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vendor.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = filterCategory === 'All' || vendor.category === filterCategory;
    const matchesStatus = filterStatus === 'All' || vendor.status === filterStatus;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const handleDelete = (id, name) => {
    if (window.confirm(`Are you sure you want to delete vendor "${name}"?`)) {
      dispatch(deleteVendor(id));
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'Active': return 'status-active';
      case 'Pending': return 'status-pending';
      case 'Suspended': return 'status-suspended';
      default: return '';
    }
  };

  return (
    <div className="vendor-list-container">
      <div className="list-header">
        <div>
          <h1>Vendors</h1>
          <p>Manage and monitor all contracted vendors.</p>
        </div>
        <Link to="/vendors/new" className="add-vendor-btn">
          <FiPlus /> Add Vendor
        </Link>
      </div>

      {/* Filters Section */}
      <div className="filters-card">
        <div className="search-bar">
          <FiSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search by vendor name, contact person..."
            value={searchQuery}
            onChange={(e) => dispatch(setSearchQuery(e.target.value))}
          />
        </div>
        
        <div className="select-filters">
          <div className="filter-item">
            <FiFilter className="filter-icon" />
            <select
              value={filterCategory}
              onChange={(e) => dispatch(setFilterCategory(e.target.value))}
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat} Category</option>
              ))}
            </select>
          </div>

          <div className="filter-item">
            <FiFilter className="filter-icon" />
            <select
              value={filterStatus}
              onChange={(e) => dispatch(setFilterStatus(e.target.value))}
            >
              {statuses.map(status => (
                <option key={status} value={status}>{status} Status</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="table-responsive">
        {filteredVendors.length > 0 ? (
          <table className="vendor-table">
            <thead>
              <tr>
                <th>Vendor</th>
                <th>Category</th>
                <th>Contact Person</th>
                <th>Score</th>
                <th>Status</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredVendors.map((vendor) => (
                <tr key={vendor.id}>
                  <td>
                    <div className="vendor-info-cell">
                      <div className="vendor-table-avatar">{vendor.name[0]}</div>
                      <div>
                        <div className="vendor-table-name">{vendor.name}</div>
                        <div className="vendor-table-sub">{vendor.email}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="category-tag">{vendor.category}</span>
                  </td>
                  <td>
                    <div className="contact-cell">
                      <div>{vendor.contactPerson}</div>
                      <div className="vendor-table-sub">{vendor.phone}</div>
                    </div>
                  </td>
                  <td>
                    <span className={`score-value ${vendor.score >= 85 ? 'high' : vendor.score >= 70 ? 'medium' : 'low'}`}>
                      {vendor.score}%
                    </span>
                  </td>
                  <td>
                    <span className={`status-badge-cell ${getStatusClass(vendor.status)}`}>
                      {vendor.status}
                    </span>
                  </td>
                  <td className="text-right actions-cell">
                    <Link to={`/vendors/${vendor.id}`} className="action-btn view" title="View details">
                      <FiEye />
                    </Link>
                    <button 
                      onClick={() => handleDelete(vendor.id, vendor.name)} 
                      className="action-btn delete" 
                      title="Delete vendor"
                    >
                      <FiTrash2 />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="empty-state">
            <p>No vendors found matching your search or filters.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default VendorList;
