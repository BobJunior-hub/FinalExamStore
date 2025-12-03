import React from 'react';
import { cn } from '../../lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost';
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  className, 
  variant = 'primary', 
  fullWidth = false,
  children, 
  ...props 
}) => {
  return (
    <button
      className={cn(
        "rounded-full px-8 py-3 text-sm font-medium transition-colors duration-200 flex items-center justify-center",
        variant === 'primary' && "bg-black text-white hover:bg-gray-800",
        variant === 'outline' && "border border-black/10 bg-transparent hover:bg-black hover:text-white",
        variant === 'ghost' && "bg-gray-100 text-black hover:bg-gray-200",
        fullWidth && "w-full",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
