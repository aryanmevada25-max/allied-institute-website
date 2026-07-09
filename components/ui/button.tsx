'use client';

import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-full text-sm font-bold transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accentGold disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-gold px-6 py-3.5 text-background shadow-gold hover:-translate-y-0.5 hover:bg-accentGold',
        outline:
          'border border-white/15 bg-white/[0.03] px-6 py-3.5 text-white backdrop-blur hover:-translate-y-0.5 hover:border-gold/60 hover:text-accentGold',
        ghost: 'px-4 py-2 text-gray hover:text-accentGold',
      },
      size: {
        default: 'h-12',
        lg: 'h-14 px-8',
        sm: 'h-10 px-5',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, onMouseMove, onMouseLeave, style, ...props }, ref) => {
    const [transform, setTransform] = React.useState('translate3d(0, 0, 0)');
    const Comp = asChild ? Slot : 'button';

    function handleMouseMove(event: React.MouseEvent<HTMLElement>) {
      const rect = event.currentTarget.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      setTransform(`translate3d(${x * 0.12}px, ${y * 0.18}px, 0)`);
      onMouseMove?.(event as React.MouseEvent<HTMLButtonElement>);
    }

    function handleMouseLeave(event: React.MouseEvent<HTMLElement>) {
      setTransform('translate3d(0, 0, 0)');
      onMouseLeave?.(event as React.MouseEvent<HTMLButtonElement>);
    }

    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }), 'will-change-transform')}
        ref={ref}
        style={{ ...style, transform }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        {...props}
      />
    );
  },
);

Button.displayName = 'Button';

export { Button, buttonVariants };
