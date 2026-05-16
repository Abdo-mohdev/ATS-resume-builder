import { type ButtonHTMLAttributes } from 'react';
import { Loader2 } from 'lucide-react';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant; size?: Size; loading?: boolean;
}

const variantStyles: Record<Variant, string> = {
  primary: 'text-white bg-gradient-to-r from-primary-700 to-secondary-600 hover:shadow-lift active:scale-[0.98]',
  secondary: 'text-primary-700 border-2 border-primary-200 hover:bg-primary-50 active:scale-[0.98]',
  ghost: 'text-primary-600 hover:bg-primary-50 active:scale-[0.98]',
  danger: 'text-white bg-error-600 hover:bg-error-700 active:scale-[0.98]',
};
const sizeStyles: Record<Size, string> = { sm: 'px-3 py-1.5 text-xs', md: 'px-5 py-2.5 text-sm', lg: 'px-7 py-3 text-base' };

export default function Button({ variant = 'primary', size = 'md', loading = false, disabled, children, className = '', ...props }: ButtonProps) {
  return (
    <button disabled={disabled || loading} className={`inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${variantStyles[variant]} ${sizeStyles[size]} ${className}`} {...props}>
      {loading && <Loader2 className="w-4 h-4 animate-spin" />}
      {children}
    </button>
  );
}
