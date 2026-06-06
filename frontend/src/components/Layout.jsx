import React, { useState, useEffect } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { 
  FiLayout, FiUsers, FiUserPlus, FiAward, FiLogOut, 
  FiFileText, FiGitPullRequest, FiFolderPlus, 
  FiCheckSquare, FiBarChart2, FiSliders,
  FiUser, FiActivity, FiFolder, FiSun, FiMoon
} from 'react-icons/fi';
import { logoutUser } from '../store/slices/authSlice';
import './Layout.css';

const Layout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { currentUser } = useSelector((state) => state.auth);
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) return savedTheme;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark-theme');
      root.classList.remove('light-theme');
    } else {
      root.classList.add('light-theme');
      root.classList.remove('dark-theme');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate('/login');
  };

  if (!currentUser) return null;

  // Get navigation links based on user role
  const getNavLinks = () => {
    const commonLinks = [
      { to: '/', label: 'Dashboard', icon: <FiLayout /> }
    ];

    switch (currentUser.role) {
      case 'Admin':
        return [
          ...commonLinks,
          { to: '/users', label: 'User Directory', icon: <FiUser /> },
          { to: '/vendors', label: 'Vendor Registry', icon: <FiUsers /> },
          { to: '/analytics', label: 'Procurement Analytics', icon: <FiBarChart2 /> }
        ];

      case 'Procurement Officer':
        return [
          ...commonLinks,
          { to: '/vendors', label: 'Vendors List', icon: <FiUsers /> },
          { to: '/vendors/new', label: 'Register Vendor', icon: <FiUserPlus /> },
          { to: '/rfqs', label: 'Create RFQ', icon: <FiFolderPlus /> },
          { to: '/compare', label: 'Compare Quotes', icon: <FiSliders /> },
          { to: '/invoices', label: 'Invoices & POs', icon: <FiFileText /> },
          { to: '/activity', label: 'Activity Logs', icon: <FiActivity /> }
        ];

      case 'Vendor':
        return [
          ...commonLinks,
          { to: '/rfqs', label: 'Track RFQ Status', icon: <FiFolder /> },
          { to: '/quotations', label: 'Submit Quotation', icon: <FiGitPullRequest /> },
          { to: '/invoices', label: 'My Invoices & POs', icon: <FiFileText /> }
        ];

      case 'Manager / Approver':
        return [
          ...commonLinks,
          { to: '/approvals', label: 'Approvals Queue', icon: <FiCheckSquare /> },
          { to: '/activity', label: 'Workflow Monitoring', icon: <FiActivity /> }
        ];

      default:
        return commonLinks;
    }
  };

  const navLinks = getNavLinks();

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="logo-container">
          <FiAward className="logo-icon animate-spin-hover" />
          <span className="logo-text">MKD Vendor Portal</span>
        </div>
        
        <nav className="nav-menu">
          {navLinks.map((link) => (
            <NavLink 
              key={link.to}
              to={link.to} 
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
              end={link.to === '/' || link.to === '/vendors'}
            >
              <span className="nav-icon">{link.icon}</span>
              <span>{link.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="user-profile">
            <div className="avatar">
              {currentUser.avatarUrl ? (
                <img src={currentUser.avatarUrl} alt="User Avatar" className="sidebar-avatar-img" />
              ) : (
                currentUser.firstName ? currentUser.firstName[0] : currentUser.username[0].toUpperCase()
              )}
            </div>
            <div className="user-info">
              <span className="user-name">{currentUser.firstName} {currentUser.lastName}</span>
              <span className="user-role">{currentUser.role}</span>
            </div>
          </div>
          <button onClick={handleLogout} className="logout-btn-sidebar" title="Log Out">
            <FiLogOut /> <span>Sign Out</span>
          </button>
        </div>
      </aside>

      <main className="main-content">
        <header className="main-header">
          <div className="header-search">
            <h2>Procurement & Vendor ERP</h2>
          </div>
          <div className="header-actions">
            <button onClick={toggleTheme} className="theme-toggle-btn" title="Toggle theme">
              {theme === 'dark' ? <FiSun /> : <FiMoon />}
            </button>
            <span className="user-role-header-badge">{currentUser.role} View</span>
            <span className="status-badge live">ERP Session Online</span>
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
