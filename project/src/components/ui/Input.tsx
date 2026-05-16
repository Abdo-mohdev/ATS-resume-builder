import { type InputHTMLAttributes, forwardRef } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string; error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(({ label, error, className = '', ...props }, ref) => (
  <div className="space-y-1.5">
    <label className="block text-sm font-medium text-primary-700">{label}</label>
    <input ref={ref} className={`w-full px-4 py-2.5 rounded-lg border text-sm transition-all duration-200 placeholder:text-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 ${error ? 'border-error-300 text-error-900' : 'border-primary-200 text-primary-900'} ${className}`} {...props} />
    {error && <p className="text-xs text-error-600">{error}</p>}
  </div>
));

Input.displayName = 'Input';
export default Input;
