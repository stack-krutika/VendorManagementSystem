import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { FiLayout, FiUsers, FiUserPlus, FiAward } from 'react-icons/fi';
import './Layout.css';

const Layout = () => {
  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="logo-container">
          <FiAward className="logo-icon" />
          <span className="logo-text">VendorHub</span>
        </div>
        <nav className="nav-menu">
          <NavLink 
            to="/" 
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            end
          >
            <FiLayout className="nav-icon" />
            <span>Dashboard</span>
          </NavLink>
          
          <NavLink 
            to="/vendors" 
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            end
          >
            <FiUsers className="nav-icon" />
            <span>Vendors</span>
          </NavLink>
          
          <NavLink 
            to="/vendors/new" 
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <FiUserPlus className="nav-icon" />
            <span>New Vendor</span>
          </NavLink>
        </nav>
        <div className="sidebar-footer">
          <div className="user-profile">
            <div className="avatar">A</div>
            <div className="user-info">
              <span className="user-name">Admin User</span>
              <span className="user-role">Hackathon Mode</span>
            </div>
          </div>
        </div>
      </aside>
      <main className="main-content">
        <header className="main-header">
          <div className="header-search">
            <h2>Vendor Management System</h2>
          </div>
          <div className="header-actions">
            <span className="status-badge live">Live System</span>
          </div>
        </header>
        <section className="content-area">
          <Outlet />
        </section>
      </main>
    </div>
  );
};

export default Layout;
