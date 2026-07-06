import React from 'react';

export const Loader = ({ fullPage = false, size = 32, className = '' }) => {
  const spinnerStyle = {
    width: `${size}px`,
    height: `${size}px`,
    border: '3px solid var(--border-light)',
    borderTopColor: 'var(--primary)',
    borderRadius: '50%',
    animation: 'loaderSpin 0.8s linear infinite'
  };

  const containerStyle = fullPage
    ? {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(248, 250, 252, 0.8)', // Matching --bg-app
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999
      }
    : {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem'
      };

  return (
    <div style={containerStyle} className={className}>
      <div style={spinnerStyle} />
      <style>{`
        @keyframes loaderSpin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default Loader;
