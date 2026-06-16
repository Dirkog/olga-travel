'use client';

import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils/cn';

const cardVariants = cva(
  'relative overflow-hidden transition-all duration-300',
  {
    variants: {
      variant: {
        default: 'bg-white rounded-2xl shadow-card hover:shadow-card-hover',
        glass: 'bg-white/80 backdrop-blur-lg rounded-2xl shadow-glass border border-white/20',
        gradient: 'bg-gradient-to-br from-primary-50 to-secondary-50 rounded-2xl',
        outline: 'bg-white rounded-2xl border border-gray-200 hover:border-primary-200',
        elevated: 'bg-white rounded-2xl shadow-strong',
        flat: 'bg-gray-50 rounded-2xl',
      },
      padding: {
        none: 'p-0',
        sm: 'p-4',
        md: 'p-6',
        lg: 'p-8',
        xl: 'p-10',
      },
      hover: {
        none: '',
        lift: 'hover:-translate-y-1',
        scale: 'hover:scale-[1.02]',
        glow: 'hover:shadow-glow',
        border: 'hover:border-primary-300',
      },
      clickable: {
        true: 'cursor-pointer',
        false: '',
      },
    },
    defaultVariants: {
      variant: 'default',
      padding: 'md',
      hover: 'none',
      clickable: false,
    },
  }
);

export interface CardProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {
  /** Асимметричные отступы */
  paddingX?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  paddingY?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
}

/**
 * Универсальный компонент карточки
 *
 * @example
 * <Card variant="default" padding="lg" hover="lift">
 *   <Card.Header>Заголовок</Card.Header>
 *   <Card.Body>Содержимое</Card.Body>
 *   <Card.Footer>Футер</Card.Footer>
 * </Card>
 */
const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant, padding, hover, clickable, paddingX, paddingY, children, style, ...props }, ref) => {
    const paddingClasses = {
      none: 'p-0',
      sm: 'p-4',
      md: 'p-6',
      lg: 'p-8',
      xl: 'p-10',
    };

    const customPadding = paddingX || paddingY
      ? {
          paddingLeft: paddingX ? undefined : undefined,
          paddingRight: paddingX ? undefined : undefined,
          paddingTop: paddingY ? undefined : undefined,
          paddingBottom: paddingY ? undefined : undefined,
        }
      : {};

    return (
      <div
        ref={ref}
        className={cn(
          cardVariants({ variant, padding: paddingX || paddingY ? 'none' : padding, hover, clickable }),
          className
        )}
        style={{ ...customPadding, ...style }}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';

// ═══════════════════════════════════════════
// Подкомпоненты карточки
// ═══════════════════════════════════════════

const CardHeader = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('mb-4', className)} {...props} />
  )
);
CardHeader.displayName = 'CardHeader';

const CardBody = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('flex-1', className)} {...props} />
  )
);
CardBody.displayName = 'CardBody';

const CardFooter = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('mt-4 pt-4 border-t border-gray-100', className)} {...props} />
  )
);
CardFooter.displayName = 'CardFooter';

const CardImage = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement> & {
    src?: string;
    alt?: string;
    aspectRatio?: 'video' | 'square' | 'portrait' | 'landscape' | 'ultrawide';
    overlay?: boolean;
  }
>(({ className, src, alt, aspectRatio = 'video', overlay, children, ...props }, ref) => {
  const aspectClasses = {
    video: 'aspect-video',
    square: 'aspect-square',
    portrait: 'aspect-[3/4]',
    landscape: 'aspect-[4/3]',
    ultrawide: 'aspect-[21/9]',
  };

  return (
    <div
      ref={ref}
      className={cn('relative overflow-hidden', aspectClasses[aspectRatio], className)}
      {...props}
    >
      {src ? (
        <img
          src={src}
          alt={alt || ''}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      ) : (
        <div className="w-full h-full bg-gray-100 flex items-center justify-center">
          <span className="text-gray-400 text-sm">Нет изображения</span>
        </div>
      )}
      {overlay && <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />}
      {children && (
        <div className="absolute inset-0 flex flex-col justify-end p-4 z-10">
          {children}
        </div>
      )}
    </div>
  );
});
CardImage.displayName = 'CardImage';

const CardBadge = forwardRef<
  HTMLSpanElement,
  HTMLAttributes<HTMLSpanElement> & {
    variant?: 'primary' | 'secondary' | 'accent' | 'success' | 'warning' | 'error';
  }
>(({ className, variant = 'primary', ...props }, ref) => {
  const variantClasses = {
    primary: 'bg-primary-100 text-primary-800',
    secondary: 'bg-secondary-100 text-secondary-800',
    accent: 'bg-accent-100 text-accent-800',
    success: 'bg-green-100 text-green-800',
    warning: 'bg-yellow-100 text-yellow-800',
    error: 'bg-red-100 text-red-800',
  };

  return (
    <span
      ref={ref}
      className={cn(
        'inline-flex items-center px-2.5 py-1 text-xs font-medium rounded-full',
        variantClasses[variant],
        className
      )}
      {...props}
    />
  );
});
CardBadge.displayName = 'CardBadge';

// Экспорт составного компонента
const CardComponent = Object.assign(Card, {
  Header: CardHeader,
  Body: CardBody,
  Footer: CardFooter,
  Image: CardImage,
  Badge: CardBadge,
});

export { CardComponent as Card, cardVariants };
export type { CardProps };
export default CardComponent;