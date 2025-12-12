import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const location = useLocation();

  const linkStyle = (path: string) => ({
    color: location.pathname === path ? '#00aaff' : '#fff',
    textDecoration: 'none',
    padding: '10px 20px',
    fontWeight: '600' as '600',
    borderBottom: location.pathname === path ? '2px solid #00aaff' : 'none',
    transition: 'color 0.2s, border-bottom 0.2s',
  });

  return (
    <nav style={{
        backgroundColor: '#2a2a2a',
        padding: '10px 40px',
        display: 'flex',
        justifyContent: 'center',
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
        marginBottom: '40px'
    }}>
      <Link to="/" style={linkStyle('/')}>Home</Link>
      <Link to="/history" style={linkStyle('/history')}>History</Link>
    </nav>
  );
};

export default Navbar;
