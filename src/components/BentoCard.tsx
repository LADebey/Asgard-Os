import React from 'react';
import { cn } from '../utils';

interface BentoCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

export function BentoCard({ children, className, ...props }: BentoCardProps) {
  return (
    <div 
      className={cn(
        "bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden relative shadow-lg",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
