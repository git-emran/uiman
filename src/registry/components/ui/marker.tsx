import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const markerVariants = cva(
  "relative inline-flex items-center gap-1.5 rounded-full font-medium transition-colors select-none",
  {
    variants: {
      variant: {
        default: "bg-foreground text-background",
        primary: "bg-primary text-primary-foreground",
        secondary: "bg-secondary text-secondary-foreground border border-border",
        success: "bg-emerald-600 text-white",
        warning: "bg-amber-500 text-white",
        destructive: "bg-destructive text-destructive-foreground",
      },
      size: {
        sm: "px-2 py-0.5 text-[11px]",
        default: "px-2.5 py-1 text-xs",
        lg: "px-3 py-1.5 text-sm",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface MarkerProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof markerVariants> {
  pulse?: boolean
}

const Marker = React.forwardRef<HTMLDivElement, MarkerProps>(
  ({ className, variant = "default", size = "default", pulse = false, children, ...props }, ref) => (
    <div
      ref={ref}
      data-slot="marker"
      data-variant={variant}
      className={cn(markerVariants({ variant, size }), className)}
      {...props}
    >
      {pulse && (
        <span className="relative flex h-2 w-2 shrink-0">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-current" />
        </span>
      )}
      {children}
    </div>
  )
)
Marker.displayName = "Marker"

const MarkerIcon = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(({ className, ...props }, ref) => (
  <span
    ref={ref}
    data-slot="marker-icon"
    className={cn(
      "inline-flex shrink-0 items-center justify-center [&_svg:not([class*='size-'])]:size-3.5",
      className
    )}
    {...props}
  />
))
MarkerIcon.displayName = "MarkerIcon"

const MarkerLabel = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(({ className, ...props }, ref) => (
  <span
    ref={ref}
    data-slot="marker-label"
    className={cn("truncate leading-none", className)}
    {...props}
  />
))
MarkerLabel.displayName = "MarkerLabel"

const MarkerPin = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { active?: boolean }
>(({ className, active = false, children, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="marker-pin"
    data-active={active ? "true" : undefined}
    className={cn(
      "relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-background bg-primary text-xs font-semibold text-primary-foreground shadow-md transition-transform hover:scale-110",
      active && "scale-110 ring-2 ring-ring ring-offset-2",
      className
    )}
    {...props}
  >
    {children}
  </div>
))
MarkerPin.displayName = "MarkerPin"

export { Marker, MarkerIcon, MarkerLabel, MarkerPin }
