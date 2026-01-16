import React, { useState } from 'react';
import { useProductsData } from '../../data/ProductsData';
import './Products.css';

const Products = () => {
  const { products, categories } = useProductsData();
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  const formatPrice = (price) => {
    return `₪${price.toLocaleString('he-IL')}`;
  };

  return (
    <div className="products-page">
      <section className="products-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">חנות - מוצרי פסטה בעבודת יד</h2>
            <p className="section-subtitle">כל המוצרים מוכנים בעבודת יד מחומרי גלם איכותיים</p>
          </div>

          {/* Category Filter */}
          <div className="filter-buttons">
            <button 
              className={`filter-btn ${selectedCategory === 'all' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('all')}
            >
              הכל
            </button>
            {categories.map(cat => (
              <button
                key={cat.id}
                className={`filter-btn ${selectedCategory === cat.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat.id)}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="products-grid">
            {filteredProducts.map(product => (
              <div key={product.id} className="product-card">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="product-image"
                  onError={(e) => {
                    e.target.src = `https://via.placeholder.com/400x220/D67E3B/FFFFFF?text=${encodeURIComponent(product.name)}`;
                  }}
                />
                <div className="product-info">
                  <span className="product-category">{product.categoryName}</span>
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-description">{product.description}</p>
                  <div className="product-price">{formatPrice(product.price)}</div>
                  <button className="btn btn-primary">הוסף לעגלה</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;
