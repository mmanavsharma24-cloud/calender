import React from 'react';

const CategoryFilter = ({ categories, selectedCategory, onCategoryChange }) => {
  return (
    <div className="category-filter">
      <button
        className={`filter-btn ${!selectedCategory ? 'active' : ''}`}
        onClick={() => onCategoryChange(null)}
      >
        All
      </button>
      {categories.map(category => (
        <button
          key={category.id}
          className={`filter-btn ${selectedCategory === category.name ? 'active' : ''}`}
          onClick={() => onCategoryChange(category.name)}
          style={{ borderLeftColor: category.color }}
        >
          {category.name}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
