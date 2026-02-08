import React from 'react';
import { Link } from 'react-router-dom';
import { FiInstagram, FiTwitter, FiFacebook, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h2>GardenSolution</h2>
            <p>
              Votre partenaire pour créer un jardin magnifique. 
              Plantes, outils et conseils d'experts pour tous les passionnés de nature.
            </p>
          </div>
          
          <div className="footer-col">
            <h3>Navigation</h3>
            <ul>
              <li><Link to="/">Accueil</Link></li>
              <li><Link to="/categories">Catégories</Link></li>
              <li><Link to="/about">À propos</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          
          <div className="footer-col">
            <h3>Catégories Populaire</h3>
            <ul>
              <li><Link to="/?category=1">Plantes d'intérieur</Link></li>
              <li><Link to="/?category=2">Outils de jardin</Link></li>
              <li><Link to="/?category=3">Semences</Link></li>
              <li><Link to="/?category=4">Décoration</Link></li>
            </ul>
          </div>
          
          <div className="footer-col">
            <h3>Contact</h3>
            <ul>
              <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', color: 'var(--text-light)' }}>
                <FiMapPin /> Paris, France
              </li>
              <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', color: 'var(--text-light)' }}>
                <FiMail /> contact@gardensolution.com
              </li>
              <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', color: 'var(--text-light)' }}>
                <FiPhone /> +33 1 23 45 67 89
              </li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} GardenSolution. Tous droits réservés.</p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <a href="#"><FiInstagram size={20} /></a>
            <a href="#"><FiTwitter size={20} /></a>
            <a href="#"><FiFacebook size={20} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
