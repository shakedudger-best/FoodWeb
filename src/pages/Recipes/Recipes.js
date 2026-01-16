import React, { useState } from 'react';
import { useRecipesData } from '../../data/RecipesData';
import './Recipes.css';

const Recipes = () => {
  const { recipes, categories } = useRecipesData();
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredRecipes = selectedCategory === 'all' 
    ? recipes 
    : recipes.filter(recipe => recipe.category === selectedCategory);

  return (
    <div className="recipes-page">
      <section className="recipes-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">מתכונים</h2>
            <p className="section-subtitle">מתכונים אותנטיים ומפורטים של מנות איטלקיות</p>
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

          {/* Recipes Grid */}
          <div className="recipes-grid">
            {filteredRecipes.map(recipe => (
              <div key={recipe.id} className="recipe-card">
                <img 
                  src={recipe.image} 
                  alt={recipe.name} 
                  className="recipe-image"
                  onError={(e) => {
                    e.target.src = `https://via.placeholder.com/400x300/D67E3B/FFFFFF?text=${encodeURIComponent(recipe.name)}`;
                  }}
                />
                <div className="recipe-info">
                  <span className="recipe-category">{recipe.categoryName}</span>
                  <h3 className="recipe-name">{recipe.name}</h3>
                  <p className="recipe-description">{recipe.description}</p>
                  <div className="recipe-details">
                    <span className="recipe-time">⏱️ {recipe.time}</span>
                    <span className="recipe-servings">👥 {recipe.servings}</span>
                  </div>
                  <button className="btn btn-primary">צפה במתכון</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Recipes;
