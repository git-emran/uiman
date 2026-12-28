import * as React from "react"
import { cn } from "@/lib/utils"

export interface ScrollAreaProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: "vertical" | "horizontal" | "both"
}

const ScrollArea = React.forwardRef<HTMLDivElement, ScrollAreaProps>(
  ({ className, orientation = "vertical", children, ...props }, ref) => {
    const overflowClass =
      orientation === "horizontal"
        ? "overflow-x-auto overflow-y-hidden"
        : orientation === "both"
        ? "overflow-auto"
        : "overflow-y-auto overflow-x-hidden"

    return (
      <div
        ref={ref}
        data-slot="scroll-area"
        className={cn(
          "relative rounded-md [scrollbar-width:thin] [scrollbar-color:hsl(var(--border))_transparent]",
          overflowClass,
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }
)
ScrollArea.displayName = "ScrollArea"

const ScrollBar = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    orientation?: "vertical" | "horizontal"
  }
>(({ className, orientation = "vertical", ...props }, ref) => (
  <div
    ref={ref}
    aria-hidden="true"
    data-slot="scroll-area-scrollbar"
    data-orientation={orientation}
    className={cn(
      "pointer-events-none select-none",
      orientation === "vertical" && "w-2",
      orientation === "horizontal" && "h-2",
      className
    )}
    {...props}
  />
))
ScrollBar.displayName = "ScrollBar"

export { ScrollArea, ScrollBar }
