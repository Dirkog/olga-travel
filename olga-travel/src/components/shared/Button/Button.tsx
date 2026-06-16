'use client';

import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

const buttonVariants = cva(
  // Базовые стили
  'inline-flex items-center justify-center gap-2 font-medium rounded-xl transition-all duration-300 ease-smooth focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 disabled:pointer-events-none disabled:opacity-50 select-none',
  {
    variants: {
      variant: {
        primary: 'bg-primary-800 text-white hover:bg-primary-700 active:bg-primary-900 shadow-soft hover:shadow-medium',
        secondary: 'bg-secondary-400 text-white hover:bg-secondary-500 active:bg-secondary-600 shadow-soft hover:shadow-medium',
        accent: 'bg-accent-500 text-white hover:bg-accent-600 active:bg-accent-700 shadow-soft hover:shadow-medium',
        outline: 'border-2 border-primary-800 text-primary-800 hover:bg-primary-800 hover:text-white bg-transparent',
        ghost: 'text-primary-800 hover:bg-primary-50 active:bg-primary-100 bg-transparent',
        link: 'text-primary-800 underline-offset-4 hover:underline bg-transparent p-0 h-auto rounded-none',
        glass: 'bg-white/20 backdrop-blur-sm text-white border border-white/30 hover:bg-white/30',
        gradient: 'bg-gradient-ocean text-white hover:opacity-90 shadow-soft hover:shadow-medium',
      },
      size: {
        xs: 'px-2.5 py-1.5 text-xs rounded-lg',
        sm: 'px-4 py-2 text-sm',
        md: 'px-6 py-3 text-base',
        lg: 'px-8 py-4 text-lg',
        xl: 'px-10 py-5 text-xl',
        icon: 'p-2.5',
        'icon-sm': 'p-2',
        'icon-lg': 'p-3.5',
      },
      fullWidth: {
        true: 'w-full',
        false: '',
      },
      rounded: {
        true: 'rounded-full',
        false: '',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
      fullWidth: false,
      rounded: false,
    },
  }
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /** Иконка слева от текста */
  leftIcon?: ReactNode;
  /** Иконка справа от текста */
  rightIcon?: ReactNode;
  /** Состояние загрузки */
  loading?: boolean;
  /** Текст при загрузке */
  loadingText?: string;
}

/**
 * Универсальный компонент кнопки
 *
 * @example
 * <Button variant="primary" size="lg" leftIcon={<Plus />}>
 *   Создать тур
 * </Button>
 *
 * @example
 * <Button variant="outline" loading loadingText="Сохранение...">
 *   Сохранить
 * </Button>
 */
const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      fullWidth,
      rounded,
      leftIcon,
      rightIcon,
      loading = false,
      loadingText,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || loading;

    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size, fullWidth, rounded }), className)}
        disabled={isDisabled}
        {...props}
      >
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            {loadingText || children}
          </>
        ) : (
          <>
            {leftIcon && <span className="shrink-0">{leftIcon}</span>}
            {children}
            {rightIcon && <span className="shrink-0">{rightIcon}</span>}
          </>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';

export { Button, buttonVariants };
export default Button;