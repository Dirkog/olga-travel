'use client';

import { forwardRef, type InputHTMLAttributes, type ReactNode, useId } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils/cn';
import { AlertCircle, Check } from 'lucide-react';

const inputVariants = cva(
  'w-full bg-white border rounded-xl text-text placeholder:text-gray-400 transition-all duration-300',
  {
    variants: {
      variant: {
        default: 'border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100',
        error: 'border-error focus:border-error focus:ring-2 focus:ring-error/20',
        success: 'border-success focus:border-success focus:ring-2 focus:ring-success/20',
        ghost: 'border-transparent bg-gray-50 focus:bg-white focus:border-primary-500',
      },
      size: {
        sm: 'px-3 py-2 text-sm',
        md: 'px-4 py-3 text-base',
        lg: 'px-5 py-4 text-lg',
      },
      disabled: {
        true: 'opacity-50 cursor-not-allowed bg-gray-50',
        false: '',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
      disabled: false,
    },
  }
);

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'>,
    VariantProps<typeof inputVariants> {
  /** Лейбл */
  label?: string;
  /** Подсказка под инпутом */
  hint?: string;
  /** Сообщение об ошибке */
  error?: string;
  /** Успешное состояние */
  success?: boolean;
  /** Иконка слева */
  leftIcon?: ReactNode;
  /** Иконка справа */
  rightIcon?: ReactNode;
  /** Контент слева (префикс) */
  leftAddon?: ReactNode;
  /** Контент справа (суффикс) */
  rightAddon?: ReactNode;
  /** Обязательное поле */
  required?: boolean;
}

/**
 * Универсальный компонент текстового инпута
 *
 * @example
 * <Input
 *   label="Email"
 *   type="email"
 *   placeholder="your@email.com"
 *   leftIcon={<Mail />}
 *   error={errors.email}
 * />
 */
const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      variant,
      size,
      disabled,
      label,
      hint,
      error,
      success,
      leftIcon,
      rightIcon,
      leftAddon,
      rightAddon,
      required,
      id,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const inputId = id || generatedId;

    const hasError = !!error;
    const hasSuccess = success && !hasError;
    const currentVariant = hasError ? 'error' : hasSuccess ? 'success' : variant;

    return (
      <div className="w-full">
        {/* Лейбл */}
        {label && (
          <label
            htmlFor={inputId}
            className="block mb-1.5 text-sm font-medium text-text"
          >
            {label}
            {required && <span className="text-error ml-0.5">*</span>}
          </label>
        )}

        {/* Контейнер инпута */}
        <div className="relative">
          {/* Левый аддон */}
          {leftAddon && (
            <div className="absolute left-0 top-0 bottom-0 flex items-center pl-3 text-gray-500">
              {leftAddon}
            </div>
          )}

          {/* Левая иконка */}
          {leftIcon && !leftAddon && (
            <div className="absolute left-0 top-0 bottom-0 flex items-center pl-3.5 text-gray-400">
              {leftIcon}
            </div>
          )}

          {/* Инпут */}
          <input
            ref={ref}
            id={inputId}
            disabled={disabled}
            required={required}
            className={cn(
              inputVariants({ variant: currentVariant, size, disabled }),
              leftIcon || leftAddon ? 'pl-10' : '',
              rightIcon || rightAddon ? 'pr-10' : '',
              className
            )}
            aria-invalid={hasError}
            aria-describedby={
              hasError ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined
            }
            {...props}
          />

          {/* Правая иконка */}
          {rightIcon && !rightAddon && (
            <div className="absolute right-0 top-0 bottom-0 flex items-center pr-3.5 text-gray-400">
              {rightIcon}
            </div>
          )}

          {/* Правый аддон */}
          {rightAddon && (
            <div className="absolute right-0 top-0 bottom-0 flex items-center pr-3 text-gray-500">
              {rightAddon}
            </div>
          )}

          {/* Иконка статуса */}
          {hasError && !rightIcon && !rightAddon && (
            <div className="absolute right-0 top-0 bottom-0 flex items-center pr-3.5 text-error">
              <AlertCircle className="h-4 w-4" />
            </div>
          )}
          {hasSuccess && !rightIcon && !rightAddon && (
            <div className="absolute right-0 top-0 bottom-0 flex items-center pr-3.5 text-success">
              <Check className="h-4 w-4" />
            </div>
          )}
        </div>

        {/* Сообщение об ошибке */}
        {hasError && (
          <p id={`${inputId}-error`} className="mt-1.5 text-sm text-error flex items-center gap-1">
            {error}
          </p>
        )}

        {/* Подсказка */}
        {hint && !hasError && (
          <p id={`${inputId}-hint`} className="mt-1.5 text-sm text-gray-500">
            {hint}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export { Input, inputVariants };
export default Input;