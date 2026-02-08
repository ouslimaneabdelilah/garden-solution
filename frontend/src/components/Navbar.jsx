import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiHome, FiGrid, FiShield, FiUser, FiLogOut, FiLogIn, FiUserPlus, FiMenu, FiX } from 'react-icons/fi';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container container">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          🌿 Garden<span>Solution</span>
        </Link>
        
        <div className="navbar-toggle" onClick={toggleMenu}>
          {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </div>

        <div className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
          <Link to="/" className="navbar-link" onClick={closeMenu}>
            <FiHome size={18} /> Accueil
          </Link>
          <Link to="/categories" className="navbar-link" onClick={closeMenu}>
            <FiGrid size={18} /> Catégories
          </Link>
          
          {user && user.roles.includes('ROLE_ADMIN') && (
            <Link to="/admin" className="navbar-link" onClick={closeMenu}>
              <FiShield size={18} /> Admin
            </Link>
          )}

          <div className="navbar-actions">
            {user ? (
              <>
                <div className="navbar-user">
                  <FiUser size={16} />
                  <span>{user.email.split('@')[0]}</span>
                </div>
                <button onClick={handleLogout} className="navbar-btn-logout" title="Déconnexion">
                  <FiLogOut size={20} />
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="navbar-btn-login" onClick={closeMenu}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <FiLogIn size={18} /> Connexion
                  </span>
                </Link>
                <Link to="/register" className="navbar-btn-register" onClick={closeMenu}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <FiUserPlus size={18} /> Inscription
                  </span>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
