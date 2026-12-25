import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

type BubblePlacement = "start" | "end"
type BubbleVariant = "filled" | "outlined" | "shadow" | "borderless"
type BubbleShape = "default" | "round" | "corner"

interface BubbleContextValue {
  placement: BubblePlacement
  variant: BubbleVariant
  shape: BubbleShape
}

const BubbleContext = React.createContext<BubbleContextValue>({
  placement: "start",
  variant: "filled",
  shape: "default",
})

export interface BubbleProps extends React.HTMLAttributes<HTMLDivElement> {
  placement?: BubblePlacement
  variant?: BubbleVariant
  shape?: BubbleShape
}

const Bubble = React.forwardRef<HTMLDivElement, BubbleProps>(
  (
    {
      className,
      placement = "start",
      variant = "filled",
      shape = "default",
      children,
      ...props
    },
    ref
  ) => {
    return (
      <BubbleContext.Provider value={{ placement, variant, shape }}>
        <div
          ref={ref}
          data-placement={placement}
          className={cn(
            "flex w-full items-start gap-3",
            placement === "end" ? "flex-row-reverse" : "flex-row",
            className
          )}
          {...props}
        >
          {children}
        </div>
      </BubbleContext.Provider>
    )
  }
)
Bubble.displayName = "Bubble"

export interface BubbleAvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string
  alt?: string
  fallback?: React.ReactNode
}

const BubbleAvatar = React.forwardRef<HTMLDivElement, BubbleAvatarProps>(
  ({ className, src, alt = "Avatar", fallback, children, ...props }, ref) => {
    const [imgError, setImgError] = React.useState(false)

    return (
      <div
        ref={ref}
        className={cn(
          "flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-muted text-xs font-semibold text-muted-foreground select-none",
          className
        )}
        {...props}
      >
        {children ??
          (src && !imgError ? (
            <img
              src={src}
              alt={alt}
              onError={() => setImgError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            fallback ?? "AI"
          ))}
      </div>
    )
  }
)
BubbleAvatar.displayName = "BubbleAvatar"

const BubbleBody = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const { placement } = React.useContext(BubbleContext)
  return (
    <div
      ref={ref}
      className={cn(
        "flex max-w-[80%] flex-col gap-1.5",
        placement === "end" ? "items-end" : "items-start",
        className
      )}
      {...props}
    />
  )
})
BubbleBody.displayName = "BubbleBody"

const BubbleHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "flex items-center gap-2 px-1 text-xs font-medium text-muted-foreground",
      className
    )}
    {...props}
  />
))
BubbleHeader.displayName = "BubbleHeader"

const bubbleContentVariants = cva(
  "relative px-4 py-2.5 text-sm leading-relaxed transition-colors",
  {
    variants: {
      variant: {
        filled: "",
        outlined: "border border-border bg-background text-foreground",
        shadow: "border border-border/50 bg-card text-card-foreground shadow-sm",
        borderless: "bg-transparent px-1 py-1 text-foreground",
      },
      shape: {
        default: "rounded-2xl",
        round: "rounded-full px-5",
        corner: "rounded-2xl",
      },
    },
    defaultVariants: {
      variant: "filled",
      shape: "default",
    },
  }
)

export interface BubbleContentProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof bubbleContentVariants> {
  /** Renders an animated three-dot typing indicator instead of children. */
  loading?: boolean
}

const BubbleContent = React.forwardRef<HTMLDivElement, BubbleContentProps>(
  ({ className, variant, shape, loading = false, children, ...props }, ref) => {
    const ctx = React.useContext(BubbleContext)
    const resolvedVariant = variant ?? ctx.variant
    const resolvedShape = shape ?? ctx.shape

    const filledSurfaceClass =
      resolvedVariant === "filled"
        ? ctx.placement === "end"
          ? "bg-primary text-primary-foreground"
          : "bg-muted text-foreground"
        : ""

    const cornerClass =
      resolvedShape === "corner"
        ? ctx.placement === "end"
          ? "rounded-tr-sm"
          : "rounded-tl-sm"
        : ""

    return (
      <div
        ref={ref}
        className={cn(
          bubbleContentVariants({
            variant: resolvedVariant,
            shape: resolvedShape,
          }),
          filledSurfaceClass,
          cornerClass,
          className
        )}
        {...props}
      >
        {loading ? (
          <span
            className="inline-flex h-5 items-center gap-1"
            aria-label="Typing"
          >
            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current opacity-60 [animation-delay:-0.3s]" />
            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current opacity-60 [animation-delay:-0.15s]" />
            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current opacity-60" />
          </span>
        ) : (
          children
        )}
      </div>
    )
  }
)
BubbleContent.displayName = "BubbleContent"

const BubbleFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "flex items-center gap-1 px-1 text-xs text-muted-foreground",
      className
    )}
    {...props}
  />
))
BubbleFooter.displayName = "BubbleFooter"

export {
  Bubble,
  BubbleAvatar,
  BubbleBody,
  BubbleHeader,
  BubbleContent,
  BubbleFooter,
  bubbleContentVariants,
}
