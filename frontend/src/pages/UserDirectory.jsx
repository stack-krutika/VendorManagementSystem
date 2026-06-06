import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { FiUserPlus, FiUser, FiMail, FiPhone, FiGlobe, FiBriefcase } from 'react-icons/fi';
import { register } from '../store/slices/authSlice';
import Dropdown from '../components/Dropdown';
import './UserDirectory.css';

const UserDirectory = () => {
  const dispatch = useDispatch();
  const registeredUsers = useSelector((state) => state.auth.registeredUsers);

  // Invite Modal / Form State
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [newInvite, setNewInvite] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    role: 'Procurement Officer',
    country: 'India',
    password: 'password',
    additionalInfo: ''
  });

  const handleInviteSubmit = (e) => {
    e.preventDefault();
    if (!newInvite.firstName || !newInvite.lastName || !newInvite.email) {
      alert('Please fill out all required fields.');
      return;
    }

    dispatch(register({
      ...newInvite,
      username: newInvite.email.split('@')[0],
      avatarUrl: ''
    }));

    alert(`ERP invitation email sent to ${newInvite.firstName} ${newInvite.lastName} (${newInvite.email})! User is registered in the sandbox.`);
    setShowInviteModal(false);
    // Reset invite form
    setNewInvite({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      role: 'Procurement Officer',
      country: 'India',
      password: 'password',
      additionalInfo: ''
    });
  };

  const getRoleBadgeClass = (role) => {
    switch (role) {
      case 'Admin': return 'role-admin';
      case 'Procurement Officer': return 'role-officer';
      case 'Vendor': return 'role-vendor';
      case 'Manager / Approver': return 'role-approver';
      default: return '';
    }
  };

  return (
    <div className="directory-container">
      <div className="directory-header">
        <div>
          <h1>User Directory</h1>
          <p>Add, manage, and configure system permissions for organization members and vendors.</p>
        </div>
        <button onClick={() => setShowInviteModal(true)} className="invite-btn">
          <FiUserPlus /> Invite User
        </button>
      </div>

      {/* Users Grid */}
      <div className="users-cards-grid">
        {registeredUsers.map((user, idx) => (
          <div key={idx} className="user-profile-card">
            <div className="card-top-row">
              <div className="user-card-avatar">
                {user.firstName ? user.firstName[0] : user.username[0].toUpperCase()}
              </div>
              <span className={`role-badge ${getRoleBadgeClass(user.role)}`}>
                {user.role}
              </span>
            </div>

            <div className="user-card-details">
              <h3 className="user-card-name">{user.firstName} {user.lastName}</h3>
              <span className="user-card-email"><FiMail /> {user.email}</span>
              <span className="user-card-phone"><FiPhone /> {user.phone || 'N/A'}</span>
              <span className="user-card-country"><FiGlobe /> {user.country || 'N/A'}</span>
            </div>

            <div className="user-card-meta">
              <div className="meta-label">System Privileges</div>
              <div className="meta-val">
                <FiBriefcase className="meta-icon" /> {user.additionalInfo || 'Standard ERP role authorization.'}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Invite User Modal Overlay */}
      {showInviteModal && (
        <div className="modal-overlay">
          <div className="modal-content-card">
            <div className="modal-header">
              <h2>Invite New User</h2>
              <button onClick={() => setShowInviteModal(false)} className="close-modal-btn">&times;</button>
            </div>
            <form onSubmit={handleInviteSubmit} className="invite-form-body">
              <div className="form-row">
                <div className="form-group">
                  <label>First Name *</label>
                  <input
                    type="text"
                    required
                    value={newInvite.firstName}
                    onChange={(e) => setNewInvite({ ...newInvite, firstName: e.target.value })}
                    placeholder="Jane"
                  />
                </div>
                <div className="form-group">
                  <label>Last Name *</label>
                  <input
                    type="text"
                    required
                    value={newInvite.lastName}
                    onChange={(e) => setNewInvite({ ...newInvite, lastName: e.target.value })}
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Email Address *</label>
                <input
                  type="email"
                  required
                  value={newInvite.email}
                  onChange={(e) => setNewInvite({ ...newInvite, email: e.target.value })}
                  placeholder="jane.doe@organization.com"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    value={newInvite.phone}
                    onChange={(e) => setNewInvite({ ...newInvite, phone: e.target.value })}
                    placeholder="+91 99999-99999"
                  />
                </div>
                <div className="form-group">
                  <label>Country</label>
                  <input
                    type="text"
                    value={newInvite.country}
                    onChange={(e) => setNewInvite({ ...newInvite, country: e.target.value })}
                    placeholder="India"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>ERP System Role *</label>
                <Dropdown
                  value={newInvite.role}
                  onChange={(e) => setNewInvite({ ...newInvite, role: e.target.value })}
                  options={['Procurement Officer', 'Vendor', 'Manager / Approver', 'Admin']}
                  className="invite-dropdown-field"
                />
              </div>

              <div className="form-group">
                <label>Access Permissions Notes</label>
                <textarea
                  value={newInvite.additionalInfo}
                  onChange={(e) => setNewInvite({ ...newInvite, additionalInfo: e.target.value })}
                  placeholder="Enter direct authorization details, custom limits or department scope details..."
                  rows="3"
                />
              </div>

              <div className="modal-actions-footer">
                <button type="submit" className="submit-invite-btn">Send Invite</button>
                <button type="button" onClick={() => setShowInviteModal(false)} className="cancel-invite-btn">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserDirectory;
