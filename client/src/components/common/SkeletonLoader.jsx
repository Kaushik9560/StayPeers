import React from 'react';

export const SkeletonLoader = ({ type = 'post', count = 1 }) => {
  const renderSkeleton = (key) => {
    switch (type) {
      case 'avatar':
        return <div key={key} className="skeleton skeleton-avatar" />;
      case 'text':
        return <div key={key} className="skeleton skeleton-text" />;
      case 'title':
        return <div key={key} className="skeleton skeleton-title" />;
      case 'card':
        return (
          <div key={key} className="card" style={{ marginBottom: '1rem' }}>
            <div className="skeleton skeleton-title" style={{ width: '40%', height: '20px' }} />
            <div className="skeleton skeleton-text" style={{ height: '14px' }} />
            <div className="skeleton skeleton-text" style={{ width: '80%', height: '14px' }} />
          </div>
        );
      case 'post':
      default:
        return (
          <div key={key} className="card" style={{ marginBottom: '1.5rem' }}>
            <div className="flex align-center gap-3" style={{ marginBottom: '1rem' }}>
              <div className="skeleton skeleton-avatar" />
              <div style={{ flex: 1 }}>
                <div className="skeleton skeleton-text" style={{ width: '30%', height: '14px', marginBottom: '6px' }} />
                <div className="skeleton skeleton-text" style={{ width: '15%', height: '10px' }} />
              </div>
            </div>
            <div className="skeleton skeleton-text" style={{ height: '14px', marginBottom: '8px' }} />
            <div className="skeleton skeleton-text" style={{ height: '14px', marginBottom: '8px' }} />
            <div className="skeleton skeleton-text" style={{ width: '60%', height: '14px' }} />
            <div className="skeleton skeleton-box" style={{ marginTop: '1rem', height: '140px', borderRadius: 'var(--radius-md)' }} />
          </div>
        );
    }
  };

  return (
    <>
      {Array.from({ length: count }).map((_, index) => renderSkeleton(index))}
    </>
  );
};

export default SkeletonLoader;
