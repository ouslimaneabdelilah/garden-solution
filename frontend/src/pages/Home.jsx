import React, { useEffect, useState } from 'react';
import api from '../api/client';
import ProductCard from '../components/ProductCard';
import Hero from '../components/Hero';
import Features from '../components/Features';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await api.get('/products');
        // Check if response.data is paginated or direct array
        // Pagination usually returns { data: [...], ... }
        setProducts(response.data.data ? response.data.data : response.data);
      } catch (err) {
        console.error(err);
        setError('Impossible de charger les produits. Veuillez réessayer plus tard.');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <>
      <Hero />
      <Features />
      
      <section className="container section" id="products">
        <header className="page-header">
          <h2>Nos Meilleures Ventes</h2>
          <p>Les plantes préférées de nos clients cette saison</p>
        </header>
        
        {loading ? (
          <div className="flex-center" style={{ minHeight: '200px' }}>
            <div className="loader"></div> {/* Assuming a loader class or just text */}
            <p>Chargement de la nature...</p>
          </div>
        ) : error ? (
           <div className="text-center text-danger">{error}</div>
        ) : (
          <div className="grid grid-cols-4">
            {products.slice(0, 8).map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
        
        {!loading && products.length === 0 && (
          <div className="text-center section">
            <p>Aucun produit disponible pour le moment.</p>
          </div>
        )}
      </section>
    </>
  );
};

export default Home;
