import React from 'react';
import { FEED_CATEGORIES } from '../../utils/constants';

export const FeedFilters = ({ selectedCategory, onSelectCategory }) => {
  return (
    <div
      style={{
        display: 'flex',
        gap: '0.5rem',
        marginBottom: '1.25rem',
        overflowX: 'auto',
        paddingBottom: '0.5rem',
        msOverflowStyle: 'none',
        scrollbarWidth: 'none'
      }}
    >
      {FEED_CATEGORIES.map((category, idx) => (
        <button
          key={idx}
          onClick={() => onSelectCategory(category)}
          className={`btn ${selectedCategory === category ? 'btn-primary' : 'btn-outline'} btn-sm`}
          style={{ 
            whiteSpace: 'nowrap', 
            borderRadius: 'var(--radius-round)',
            padding: '0.4rem 1rem'
          }}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default FeedFilters;
