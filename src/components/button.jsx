import * as React from 'react';
import { cva } from 'class-variance-authority';

import { cn } from '../utils/helpers';

const buttonVariants = cva(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 dark:focus-visible:ring-neutral-600 aria-invalid:border-red-500 aria-invalid:ring-2 aria-invalid:ring-red-500/20",
    {
        variants: {
            variant: {
                default:
                    "bg-neutral-900 text-white shadow-sm hover:bg-neutral-800 active:bg-neutral-950 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-200 dark:active:bg-white",
                destructive:
                    "bg-red-600 text-white shadow-sm hover:bg-red-700 active:bg-red-800 focus-visible:ring-red-500/30 dark:bg-red-600 dark:text-white dark:hover:bg-red-500 dark:focus-visible:ring-red-400/30",
                outline:
                    "border border-neutral-200 bg-white text-neutral-900 shadow-xs hover:bg-neutral-100 hover:text-neutral-900 active:bg-neutral-200/70 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:bg-neutral-800 dark:hover:text-white dark:active:bg-neutral-700",
                secondary:
                    "bg-neutral-100 text-neutral-900 hover:bg-neutral-200 active:bg-neutral-300/70 dark:bg-neutral-800 dark:text-neutral-100 dark:hover:bg-neutral-700 dark:active:bg-neutral-600",
                ghost:
                    "text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900 active:bg-neutral-200/70 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-white dark:active:bg-neutral-700",
                link:
                    "text-neutral-900 underline-offset-4 hover:underline dark:text-neutral-100",
            },
            size: {
                default: "h-9 px-4 py-2 has-[>svg]:px-3",
                sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
                lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
                icon: "size-9",
                "icon-sm": "size-8",
                "icon-lg": "size-10",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    }
);

function Slot({ children, className, style, ...props }) {
    const child = React.Children.only(children);
    if (!React.isValidElement(child)) return null;

    return React.cloneElement(child, {
        ...props,
        ...child.props,
        className: cn(className, child.props.className),
        style: { ...style, ...child.props.style },
    });
}

const Button = React.forwardRef(
    ({ className, variant, size, asChild = false, ...props }, ref) => {
        const Comp = asChild ? Slot : "button"

        return (
            <Comp
                ref={ref}
                data-slot="button"
                className={cn(buttonVariants({ variant, size, className }))}
                {...props}
            />
        )
    }
)
Button.displayName = "Button"

export { Button, buttonVariants };
