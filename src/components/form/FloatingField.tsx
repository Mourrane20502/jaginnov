import type { ChangeEvent, FocusEvent, ReactNode } from 'react';
import FieldShell from '@/components/form/FieldShell';
import { cn } from '@/lib/format';

const control =
  'peer block w-full rounded-xl border bg-white px-4 pb-2.5 pt-6 text-ink-900 shadow-sm outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-transparent focus:border-ocean-600 focus:ring-4 focus:ring-ocean-600/15';

const label =
  'pointer-events-none absolute left-4 top-4 origin-left text-ink-500 transition-all duration-200 peer-focus:top-2 peer-focus:scale-[0.8] peer-focus:font-semibold peer-focus:text-ocean-700';

const floated = 'peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:scale-[0.8]';

interface BaseProps {
  id: string;
  name: string;
  label: string;
  value: string;
  error?: string;
  required?: boolean;
  shakeSignal: number;
  className?: string;
  onBlur: (event: FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
}

function RequiredMark({ required }: { required?: boolean }) {
  return required ? (
    <span aria-hidden="true" className="text-red-700">
      {' *'}
    </span>
  ) : null;
}

interface InputProps extends BaseProps {
  type?: 'text' | 'email' | 'tel';
  autoComplete?: string;
  inputMode?: 'text' | 'email' | 'tel';
  maxLength?: number;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
}

export function FloatingInput({ id, label: text, error, required, shakeSignal, className, type = 'text', ...rest }: InputProps) {
  const errorId = `${id}-erreur`;
  return (
    <FieldShell errorId={errorId} error={error} shakeSignal={shakeSignal} className={className}>
      <div className="relative">
        <input
          id={id}
          type={type}
          placeholder=" "
          required={required}
          aria-required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={cn(control, error ? 'border-red-600' : 'border-sand-300')}
          {...rest}
        />
        <label htmlFor={id} className={cn(label, floated)}>
          {text}
          <RequiredMark required={required} />
        </label>
      </div>
    </FieldShell>
  );
}

interface TextareaProps extends BaseProps {
  rows?: number;
  maxLength?: number;
  onChange: (event: ChangeEvent<HTMLTextAreaElement>) => void;
}

export function FloatingTextarea({ id, label: text, error, required, shakeSignal, className, rows = 5, ...rest }: TextareaProps) {
  const errorId = `${id}-erreur`;
  return (
    <FieldShell errorId={errorId} error={error} shakeSignal={shakeSignal} className={className}>
      <div className="relative">
        <textarea
          id={id}
          rows={rows}
          placeholder=" "
          required={required}
          aria-required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={cn(control, 'resize-y', error ? 'border-red-600' : 'border-sand-300')}
          {...rest}
        />
        <label htmlFor={id} className={cn(label, floated)}>
          {text}
          <RequiredMark required={required} />
        </label>
      </div>
    </FieldShell>
  );
}

interface SelectProps extends BaseProps {
  children: ReactNode;
  onChange: (event: ChangeEvent<HTMLSelectElement>) => void;
}

export function FloatingSelect({ id, label: text, error, required, shakeSignal, className, value, children, ...rest }: SelectProps) {
  const errorId = `${id}-erreur`;
  return (
    <FieldShell errorId={errorId} error={error} shakeSignal={shakeSignal} className={className}>
      <div className="relative">
        <select
          id={id}
          value={value}
          required={required}
          aria-required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          data-filled={value !== ''}
          className={cn(control, 'appearance-none pr-10', error ? 'border-red-600' : 'border-sand-300')}
          {...rest}
        >
          {children}
        </select>
        <label
          htmlFor={id}
          className={cn(label, 'peer-data-[filled=true]:top-2 peer-data-[filled=true]:scale-[0.8]')}
        >
          {text}
          <RequiredMark required={required} />
        </label>
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ocean-700"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </div>
    </FieldShell>
  );
}
