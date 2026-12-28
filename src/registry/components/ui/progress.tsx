import * as React from "react"
import { cn } from "@/lib/utils"

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number | null
  max?: number
}

const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  ({ className, value = 0, max = 100, children, ...props }, ref) => {
    const isIndeterminate = value === null || value === undefined
    const clamped = isIndeterminate
      ? 0
      : Math.min(100, Math.max(0, (value / max) * 100))

    return (
      <div
        ref={ref}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={isIndeterminate ? undefined : value}
        data-slot="progress"
        data-state={isIndeterminate ? "indeterminate" : "determinate"}
        className={cn("flex w-full flex-col gap-1.5", className)}
        {...props}
      >
        {children}
        <div className="relative h-2 w-full overflow-hidden rounded-full bg-primary/20">
          <div
            data-slot="progress-indicator"
            style={{ width: isIndeterminate ? "40%" : `${clamped}%` }}
            className={cn(
              "h-full rounded-full bg-primary transition-all duration-300 ease-out",
              isIndeterminate && "animate-pulse"
            )}
          />
        </div>
      </div>
    )
  }
)
Progress.displayName = "Progress"

const ProgressLabel = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(({ className, ...props }, ref) => (
  <span
    ref={ref}
    data-slot="progress-label"
    className={cn("text-sm font-medium text-foreground", className)}
    {...props}
  />
))
ProgressLabel.displayName = "ProgressLabel"

const ProgressValue = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(({ className, ...props }, ref) => (
  <span
    ref={ref}
    data-slot="progress-value"
    className={cn("ml-auto text-xs tabular-nums text-muted-foreground", className)}
    {...props}
  />
))
ProgressValue.displayName = "ProgressValue"

export { Progress, ProgressLabel, ProgressValue }
