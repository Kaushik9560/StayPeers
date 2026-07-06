import React from 'react';

const getInitials = (name = '') => {
  const parts = name.trim().split(' ').filter(Boolean);
  if (!parts.length) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

export const Avatar = ({
  src,
  name = '',
  size = 'md',   // 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
  online = false,
  className = '',
  style = {},
}) => {
  const [imgError, setImgError] = React.useState(false);
  const showFallback = !src || imgError;

  return (
    <div
      className={`avatar avatar-${size} ${className}`}
      style={style}
    >
      {showFallback ? (
        <div className="avatar-fallback">
          {getInitials(name)}
        </div>
      ) : (
        <img
          src={src}
          alt={name}
          className="avatar-img"
          onError={() => setImgError(true)}
        />
      )}
      {online && <span className="online-dot" />}
    </div>
  );
};

export default Avatar;
