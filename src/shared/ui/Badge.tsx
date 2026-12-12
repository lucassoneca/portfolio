import React from 'react';
import './Badge.css';

interface BadgeProps {
  variant?: 'tag' | 'live' | 'level';
  children: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({ variant = 'tag', children }) => (
  <span className={`badge badge--${variant}`}>
    {variant === 'live' && <span className="badge__dot" aria-hidden="true" />}
    {children}
  </span>
);
