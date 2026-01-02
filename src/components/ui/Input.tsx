import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export const Input = ({ className = '', ...props }: InputProps) => (
  <input {...props} className={`ds-input ${className}`} />
);

export default Input;
