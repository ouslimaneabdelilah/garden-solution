import React, { useEffect, useState } from 'react';
import api from '../api/client';
import { FiLayers, FiArrowRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/categories')
       .then(res => {
         const data = Array.isArray(res.data) ? res.data : (res.data.data || []);
         setCategories(data);
         setLoading(false);
       })
       .catch(err => {
         console.error("Error fetching categories", err);
         setLoading(false);
       });
  }, []);

  return (
    <div className="container section">
      <header className="page-header">
        <h1>Nos Catégories</h1>
        <p>Explorez notre sélection par thème</p>
      </header>

      {loading ? (
        <div className="flex-center" style={{ minHeight: '300px', color: 'var(--text-light)' }}>
          Chargement...
        </div>
      ) : (
        <div className="grid grid-cols-3">
          {categories.map(cat => (
            <div key={cat.id} className="card text-center" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div 
                style={{ 
                  background: 'var(--primary-light)', 
                  width: '80px', 
                  height: '80px', 
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1.5rem',
                  color: 'var(--primary-color)',
                  fontSize: '2rem'
                }}
              >
                <FiLayers />
              </div>
              
              <h3 style={{ marginBottom: '0.5rem', color: 'var(--text-main)', fontSize: '1.5rem' }}>
                {cat.name}
              </h3>
              
              <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', flex: 1 }}>
                {cat.products_count ? `${cat.products_count} produits disponibles` : 'Découvrez notre collection'}
              </p>
              
              <Link to={`/?category=${cat.id}`} className="btn btn-secondary btn-block" style={{ justifyContent: 'center' }}>
                Explorer <FiArrowRight size={16} />
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Categories;
