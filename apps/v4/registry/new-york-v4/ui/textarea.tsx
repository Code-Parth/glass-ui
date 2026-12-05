import * as React from "react"
import { cn } from "cn"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-16 w-full rounded-md border border-glass-border bg-glass-tint-subtle supports-backdrop-filter:backdrop-blur-glass reduced-transparency:bg-glass-opaque reduced-transparency:backdrop-blur-none contrast-more:bg-glass-opaque contrast-more:backdrop-blur-none px-3 py-2 text-base shadow-glass transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 md:text-sm dark:bg-glass-tint-subtle dark:supports-backdrop-filter:backdrop-blur-glass dark:aria-invalid:ring-destructive/40",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
