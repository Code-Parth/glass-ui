import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "border-glass-border bg-[color-mix(in_oklch,var(--primary)_78%,transparent)] text-primary-foreground shadow-glass-raised hover:bg-[color-mix(in_oklch,var(--primary)_90%,transparent)] supports-backdrop-filter:backdrop-blur-glass reduced-transparency:bg-primary reduced-transparency:backdrop-blur-none contrast-more:bg-primary contrast-more:backdrop-blur-none",
        destructive:
          "border-[color-mix(in_oklch,var(--destructive)_35%,transparent)] bg-[color-mix(in_oklch,var(--destructive)_18%,transparent)] text-destructive shadow-glass hover:bg-[color-mix(in_oklch,var(--destructive)_28%,transparent)] supports-backdrop-filter:backdrop-blur-glass reduced-transparency:bg-destructive/10 reduced-transparency:backdrop-blur-none contrast-more:bg-destructive/20 contrast-more:backdrop-blur-none focus-visible:ring-destructive/20 dark:bg-destructive/60 dark:focus-visible:ring-destructive/40",
        outline:
          "border border-glass-border bg-glass-tint-subtle shadow-glass supports-backdrop-filter:backdrop-blur-glass reduced-transparency:bg-glass-opaque reduced-transparency:backdrop-blur-none contrast-more:bg-glass-opaque contrast-more:backdrop-blur-none hover:bg-glass-tint hover:text-foreground hover:supports-backdrop-filter:backdrop-blur-glass dark:border-input dark:bg-glass-tint-subtle dark:supports-backdrop-filter:backdrop-blur-glass dark:hover:bg-input/50",
        secondary:
          "border-glass-border bg-[color-mix(in_oklch,var(--secondary)_70%,transparent)] text-secondary-foreground shadow-glass supports-backdrop-filter:backdrop-blur-glass reduced-transparency:bg-secondary reduced-transparency:backdrop-blur-none contrast-more:bg-secondary contrast-more:backdrop-blur-none hover:bg-secondary/80",
        ghost:
          "hover:bg-glass-tint hover:text-foreground hover:supports-backdrop-filter:backdrop-blur-glass dark:hover:bg-glass-tint-subtle",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        xs: "h-6 gap-1 rounded-md px-2 text-xs has-[>svg]:px-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1.5 rounded-md px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9",
        "icon-xs": "size-6 rounded-md [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-8",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
