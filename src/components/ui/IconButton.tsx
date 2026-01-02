import React from 'react';

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export const IconButton = ({ children, className = '', ...props }: IconButtonProps) => (
  <button {...props} className={`ds-icon-button ${className}`}>
    {children}
  </button>
);

export default IconButton;
