import React from 'react';

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {}

export const Select = ({ className = '', children, ...props }: SelectProps) => (
  <select {...props} className={`ds-select ${className}`}>
    {children}
  </select>
);

export default Select;
