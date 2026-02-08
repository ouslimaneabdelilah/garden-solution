import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-background">
        <img 
          src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=2664&auto=format&fit=crop" 
          alt="Beautiful Garden"
          onError={(e) => { e.target.style.display = 'none'; }} 
        />
      </div>
      
      <div className="hero-content">
        <h1>Créez votre jardin de rêve</h1>
        <p>
          Découvrez notre collection exclusive de plantes, d'outils et d'accessoires 
          pour transformer votre espace extérieur en un véritable havre de paix.
        </p>
        
        <div className="hero-buttons">
          <Link to="/categories" className="btn btn-primary">
            Explorer la collection
          </Link>
          <Link to="/register" className="btn btn-secondary" style={{ color: 'var(--text-main)' }}>
            Rejoindre le club <FiArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
