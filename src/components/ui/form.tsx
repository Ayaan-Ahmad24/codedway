import type {
  HTMLAttributes,
  InputHTMLAttributes,
  LabelHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from 'react'

import { cx } from './class-names'

const controlStyles =
  'min-h-12 w-full rounded-xl border border-ui-muted/70 bg-ui-canvas px-4 font-body text-base text-ui-text outline-none transition-[border-color,box-shadow,background-color] duration-200 placeholder:text-ui-muted/75 hover:border-ui-text focus:border-ui-focus focus:ring-3 focus:ring-ui-focus/20 disabled:cursor-not-allowed disabled:bg-ui-alternate disabled:opacity-70 aria-invalid:border-red-600 aria-invalid:ring-red-600/20 motion-reduce:transition-none'

export interface FieldProps {
  children: ReactNode
  className?: string
}

export function Field({ children, className }: FieldProps) {
  return <div className={cx('space-y-2', className)}>{children}</div>
}

export function Label({ className, ...props }: LabelHTMLAttributes<HTMLLabelElement>) {
  return <label className={cx('block font-body text-sm font-semibold text-ui-text', className)} {...props} />
}

export function FieldHint({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cx('font-body text-sm leading-5 text-ui-muted', className)} {...props} />
}

export interface FieldMessageProps extends HTMLAttributes<HTMLParagraphElement> {
  state?: 'error' | 'success'
}

export function FieldMessage({ className, state = 'error', ...props }: FieldMessageProps) {
  return (
    <p
      className={cx(
        'font-body text-sm font-medium leading-5',
        state === 'error' ? 'text-red-700 dark:text-red-300' : 'text-emerald-700 dark:text-emerald-300',
        className,
      )}
      role={state === 'error' ? 'alert' : 'status'}
      {...props}
    />
  )
}

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cx(controlStyles, className)} {...props} />
}

export function Textarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cx(controlStyles, 'min-h-32 resize-y py-3', className)} {...props} />
}

export function Select({ className, children, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select className={cx(controlStyles, className)} {...props}>
      {children}
    </select>
  )
}
