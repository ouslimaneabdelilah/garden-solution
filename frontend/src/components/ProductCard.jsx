import React, { useState } from 'react';
import api from '../api/client';
import { FiHeart, FiShoppingCart } from 'react-icons/fi';
import toast from 'react-hot-toast';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const [isFavorite, setIsFavorite] = useState(false); // ToDo: initialize from user data
  const [loading, setLoading] = useState(false);

  const toggleFavorite = async (e) => {
    e.stopPropagation();
    if (loading) return;
    
    setLoading(true);
    try {
      // Optimistic Update
      setIsFavorite(!isFavorite);
      
      await api.post('/favorites/toggle', { product_id: product.id });
      toast.success(isFavorite ? "Retiré des favoris" : "Ajouté aux favoris");
    } catch (error) {
      setIsFavorite(!isFavorite); // Revert
      console.error('Error toggling favorite:', error);
      toast.error("Erreur lors de la mise à jour des favoris");
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    toast.success("Produit ajouté au panier !");
  };

  return (
    <div className="product-card">
      <div className="product-image">
        <img 
          src={product.image || `https://placehold.co/600x400/f1f5f9/334155?text=${encodeURIComponent(product.name)}`} 
          alt={product.name} 
        />
        <button 
          className={`favorite-btn ${isFavorite ? 'active' : ''}`} 
          onClick={toggleFavorite}
          title={isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
        >
          <FiHeart fill={isFavorite ? "currentColor" : "none"} />
        </button>
      </div>
      
      <div className="product-info">
        <div className="product-category">
          {product.category ? product.category.name : 'Jardin'}
        </div>
        
        <h3 className="product-title">{product.name}</h3>
        
        <div className="product-price">
          {product.price} <span>€</span>
        </div>
        
        <p className="product-desc">
          {product.description || 'Une magnifique plante pour votre jardin.'}
        </p>
        
        <button className="add-to-cart-btn" onClick={handleAddToCart}>
          <FiShoppingCart size={18} /> Ajouter au panier
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
