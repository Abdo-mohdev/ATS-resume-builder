import { type ReactNode } from 'react';

type Variant = 'default' | 'glass' | 'interactive';
interface CardProps { children: ReactNode; variant?: Variant; className?: string; onClick?: () => void; }

const variantStyles: Record<Variant, string> = {
  default: 'bg-white border border-gray-100 shadow-lift rounded-xl',
  glass: 'glass rounded-xl',
  interactive: 'bg-white border border-gray-100 shadow-lift rounded-xl hover:shadow-elevated hover:-translate-y-1 transition-all duration-300 cursor-pointer',
};

export default function Card({ children, variant = 'default', className = '', onClick }: CardProps) {
  return <div className={`${variantStyles[variant]} ${className}`} onClick={onClick}>{children}</div>;
}
