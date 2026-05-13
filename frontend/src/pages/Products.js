import React, { useState, useEffect } from 'react';
import { productAPI } from '../services/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [added, setAdded] = useState(false);

  const handleAddToCart = async () => {
    if (!user) return navigate('/login');
    await addToCart(product.id);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image_url || `https://picsum.photos/seed/${product.id}/300/200`} alt={product.name} />
        <span className="category-badge">{product.category_name}</span>
      </div>
      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="description">{product.description.substring(0, 80)}...</p>
        <div className="product-footer">
          <span className="price">${parseFloat(product.price).toFixed(2)}</span>
          <div className="product-actions">
            <span className={`stock ${product.stock > 0 ? 'in-stock' : 'out-stock'}`}>
              {product.stock > 0 ? `${product.stock} left` : 'Out of stock'}
            </span>
            <button
              className={`add-btn ${added ? 'added' : ''}`}
              onClick={handleAddToCart}
              disabled={product.stock === 0}
            >
              {added ? '✓ Added' : '+ Cart'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const Products = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ search: '', category: '', min_price: '', max_price: '' });

  useEffect(() => {
    productAPI.getCategories().then(res => setCategories(res.data.results || res.data));
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = Object.fromEntries(Object.entries(filters).filter(([, v]) => v !== ''));
    productAPI.getAll(params)
      .then(res => setProducts(res.data.results || res.data))
      .finally(() => setLoading(false));
  }, [filters]);

  return (
    <div className="products-page">
      <div className="filters">
        <input
          type="text"
          placeholder="Search products..."
          value={filters.search}
          onChange={e => setFilters(f => ({ ...f, search: e.target.value }))}
        />
        <select value={filters.category} onChange={e => setFilters(f => ({ ...f, category: e.target.value }))}>
          <option value="">All Categories</option>
          {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <input
          type="number"
          placeholder="Min price"
          value={filters.min_price}
          onChange={e => setFilters(f => ({ ...f, min_price: e.target.value }))}
        />
        <input
          type="number"
          placeholder="Max price"
          value={filters.max_price}
          onChange={e => setFilters(f => ({ ...f, max_price: e.target.value }))}
        />
      </div>
      {loading ? (
        <div className="loading">Loading products...</div>
      ) : (
        <div className="product-grid">
          {products.map(p => <ProductCard key={p.id} product={p} />)}
          {products.length === 0 && <p className="no-results">No products found.</p>}
        </div>
      )}
    </div>
  );
};

export default Products;
