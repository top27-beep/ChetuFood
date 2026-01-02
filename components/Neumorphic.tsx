
import React from 'react';

interface Props {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export const NeuCard: React.FC<Props> = ({ children, className = '' }) => (
  <div className={`p-6 rounded-3xl neu-flat ${className}`}>
    {children}
  </div>
);

export const NeuButton: React.FC<Props & { variant?: 'primary' | 'secondary' | 'danger' }> = ({ children, className = '', onClick, variant = 'primary' }) => {
  const colorMap = {
    primary: 'text-cyan-600',
    secondary: 'text-orange-500',
    danger: 'text-red-500'
  };
  
  return (
    <button 
      onClick={onClick}
      className={`p-3 rounded-2xl neu-button font-semibold ${colorMap[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export const NeuInput: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = (props) => (
  <input 
    {...props}
    className={`w-full p-4 rounded-2xl bg-[#e0e0e0] neu-inset outline-none focus:ring-2 ring-cyan-500/50 transition-all ${props.className}`}
  />
);

export const NeuBadge: React.FC<{ children: React.ReactNode, color: string }> = ({ children, color }) => (
  <span className={`px-3 py-1 rounded-full text-xs font-bold neu-flat ${color}`}>
    {children}
  </span>
);
