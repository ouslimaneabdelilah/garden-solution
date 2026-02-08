import React from 'react';
import { FiTruck, FiShield, FiSmile } from 'react-icons/fi';
import './Features.css';

const Features = () => {
  const features = [
    {
      icon: <FiTruck />,
      title: "Livraison Rapide",
      desc: "Recevez vos plantes en parfait état sous 24-48h partout en France."
    },
    {
      icon: <FiShield />,
      title: "Garantie Qualité",
      desc: "Toutes nos plantes sont sélectionnées avec soin par nos experts."
    },
    {
      icon: <FiSmile />,
      title: "Service Client",
      desc: "Une question ? Notre équipe de passionnés est là pour vous aider."
    }
  ];

  return (
    <section className="features-section">
      <div className="feature-grid">
        {features.map((feature, index) => (
          <div key={index} className="feature-item">
            <div className="feature-icon">
              {feature.icon}
            </div>
            <h3 className="feature-title">{feature.title}</h3>
            <p className="feature-desc">{feature.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
