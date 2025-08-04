import React from 'react';
import PropTypes from 'prop-types';

// Unique, original layout for Univerza - not based on any existing system
// Features: asymmetric sidebar, floating topbar, custom footer, glassmorphism, and micro-interactions

const sidebarGradient = 'linear-gradient(160deg, #2e1065 0%, #00e0d3 100%)';
const topbarGradient = 'linear-gradient(90deg, #fff 0%, #f5f6fa 100%)';
const footerGradient = 'linear-gradient(90deg, #00e0d3 0%, #2e1065 100%)';

export default function UniqueLayout({ children }) {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      background: 'linear-gradient(120deg, #f5f6fa 60%, #e0f7fa 100%)',
      fontFamily: 'Inter, Segoe UI, Arial, sans-serif',
    }}>
      {/* Sidebar */}
      <aside
        style={{
          width: 96,
          minWidth: 96,
          background: sidebarGradient,
          borderTopRightRadius: 40,
          borderBottomRightRadius: 40,
          boxShadow: '4px 0 24px #00e0d322',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: '32px 0',
          zIndex: 2,
        }}
      >
        <div style={{ marginBottom: 40 }}>
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
            <circle cx="24" cy="24" r="24" fill="#fff" fillOpacity="0.18" />
            <text x="50%" y="56%" textAnchor="middle" fill="#fff" fontSize="18" fontWeight="bold" dy=".3em">U</text>
          </svg>
        </div>
        {/* Real navigation links with icons */}
        <SidebarNav />
      </aside>
      {/* Main content area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        {/* Topbar */}
        <header
          style={{
            height: 64,
            background: topbarGradient,
            boxShadow: '0 4px 24px #2e106511',
            borderBottomLeftRadius: 32,
            borderBottomRightRadius: 32,
            marginBottom: 24,
            display: 'flex',
            alignItems: 'center',
            padding: '0 40px',
            justifyContent: 'space-between',
            position: 'sticky',
            top: 0,
            zIndex: 1,
          }}
        >
          <span style={{ fontWeight: 800, fontSize: 28, letterSpacing: 1, color: '#2e1065' }}>Univerza</span>
          <span style={{ fontWeight: 500, color: '#00e0d3', fontSize: 16 }}>Built by Mohammed Moiz</span>
        </header>
        {/* Page content */}
        <main style={{ flex: 1, padding: '0 48px 48px 48px', display: 'flex', flexDirection: 'column', gap: 32 }}>
          {children}
        </main>
        {/* Footer */}
        <footer
          style={{
            height: 48,
            background: footerGradient,
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 500,
            fontSize: 16,
            letterSpacing: 1,
            borderTopLeftRadius: 32,
            borderTopRightRadius: 32,
            boxShadow: '0 -4px 24px #2e106522',
            marginTop: 24,
          }}
        >
          &copy; {new Date().getFullYear()} Univerza &mdash; Built by Mohammed Moiz
        </footer>
      </div>
    </div>
  );
}

UniqueLayout.propTypes = {
  children: PropTypes.node,
};

// SidebarNav: navigation for sidebar, interactive and branded
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { FaBoxOpen, FaShoppingCart, FaTags, FaTruck, FaUsers, FaSignOutAlt } from 'react-icons/fa';
import { auth } from '../../infrastructure/firebase/firebase';
import { signOut } from 'firebase/auth';

const navLinks = [
  { to: '/products', label: 'Products', icon: <FaBoxOpen /> },
  { to: '/orders', label: 'Orders', icon: <FaShoppingCart /> },
  { to: '/categories', label: 'Categories', icon: <FaTags /> },
  { to: '/delivery-partners', label: 'Delivery Partners', icon: <FaTruck /> },
  { to: '/users', label: 'Users', icon: <FaUsers /> },
];

function SidebarNav() {
  const location = useLocation();
  const navigate = useNavigate();
  return (
    <nav style={{ display: 'flex', flexDirection: 'column', gap: 24, alignItems: 'center', width: '100%' }}>
      {navLinks.map(link => {
        const isActive = location.pathname.startsWith(link.to);
        return (
          <NavLink
            to={link.to}
            key={link.to}
            style={{
              width: 48,
              height: 48,
              borderRadius: 12,
              background: isActive ? 'rgba(0,224,211,0.18)' : 'rgba(255,255,255,0.10)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: isActive ? '#00e0d3' : '#fff',
              fontSize: 24,
              marginBottom: 6,
              boxShadow: isActive ? '0 2px 16px #00e0d322' : 'none',
              border: isActive ? '2px solid #00e0d3' : '2px solid transparent',
              transition: 'all 0.16s',
              outline: 'none',
              cursor: 'pointer',
            }}
            title={link.label}
          >
            {link.icon}
          </NavLink>
        );
      })}
      <button
        onClick={async () => { await signOut(auth); navigate('/'); }}
        style={{
          width: 48,
          height: 48,
          borderRadius: 12,
          background: 'rgba(255,255,255,0.10)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#fff',
          fontSize: 22,
          marginTop: 32,
          border: 'none',
          cursor: 'pointer',
          transition: 'background 0.16s',
        }}
        title="Logout"
      >
        <FaSignOutAlt />
      </button>
    </nav>
  );
}
