import React from 'react';

export const Button = ({ children, className = '', as = 'button', ...props }) => {
  const Comp = as;
  return (
    <Comp
      className={`inline-flex items-center justify-center gap-2 rounded-lg text-sm font-semibold transition-all
      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300 focus-visible:ring-offset-2
      active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60 ${className}`}
      {...props}
    >
      {children}
    </Comp>
  );
};
