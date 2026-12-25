import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

type ImageLoadingStatus = "idle" | "loading" | "loaded" | "error"

interface AvatarContextValue {
  status: ImageLoadingStatus
  setStatus: React.Dispatch<React.SetStateAction<ImageLoadingStatus>>
}

const AvatarContext = React.createContext<AvatarContextValue | undefined>(
  undefined
)

function useAvatarContext() {
  return React.useContext(AvatarContext)
}

const avatarVariants = cva(
  "relative inline-flex shrink-0 select-none items-center justify-center overflow-hidden rounded-full bg-muted ring-1 ring-border/50",
  {
    variants: {
      size: {
        sm: "h-8 w-8 text-xs",
        default: "h-10 w-10 text-sm",
        lg: "h-12 w-12 text-base",
        xl: "h-16 w-16 text-lg",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
)

export interface AvatarProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof avatarVariants> {}

const Avatar = React.forwardRef<HTMLSpanElement, AvatarProps>(
  ({ className, size, ...props }, ref) => {
    const [status, setStatus] = React.useState<ImageLoadingStatus>("idle")

    return (
      <AvatarContext.Provider value={{ status, setStatus }}>
        <span
          ref={ref}
          className={cn(avatarVariants({ size, className }))}
          {...props}
        />
      </AvatarContext.Provider>
    )
  }
)
Avatar.displayName = "Avatar"

export interface AvatarImageProps
  extends React.ImgHTMLAttributes<HTMLImageElement> {}

const AvatarImage = React.forwardRef<HTMLImageElement, AvatarImageProps>(
  ({ className, src, onLoad, onError, alt = "", ...props }, ref) => {
    const context = useAvatarContext()
    const imgRef = React.useRef<HTMLImageElement | null>(null)

    const setRefs = React.useCallback(
      (node: HTMLImageElement | null) => {
        imgRef.current = node
        if (typeof ref === "function") {
          ref(node)
        } else if (ref) {
          ref.current = node
        }
      },
      [ref]
    )

    React.useEffect(() => {
      if (!src) {
        context?.setStatus("error")
        return
      }
      if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
        context?.setStatus("loaded")
      } else {
        context?.setStatus("loading")
      }
    }, [src]) // eslint-disable-line react-hooks/exhaustive-deps

    if (context?.status === "error") {
      return null
    }

    return (
      <img
        ref={setRefs}
        src={src}
        alt={alt}
        onLoad={(e) => {
          context?.setStatus("loaded")
          onLoad?.(e)
        }}
        onError={(e) => {
          context?.setStatus("error")
          onError?.(e)
        }}
        className={cn(
          "aspect-square h-full w-full object-cover transition-opacity duration-200",
          context?.status === "loaded" ? "opacity-100" : "opacity-0",
          className
        )}
        {...props}
      />
    )
  }
)
AvatarImage.displayName = "AvatarImage"

const AvatarFallback = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(({ className, ...props }, ref) => {
  const context = useAvatarContext()

  if (context?.status === "loaded") {
    return null
  }

  return (
    <span
      ref={ref}
      className={cn(
        "flex h-full w-full items-center justify-center rounded-full bg-muted font-medium text-muted-foreground",
        className
      )}
      {...props}
    />
  )
})
AvatarFallback.displayName = "AvatarFallback"

const avatarBadgeVariants = cva(
  "absolute bottom-0 right-0 block rounded-full ring-2 ring-background",
  {
    variants: {
      status: {
        online: "bg-emerald-500",
        offline: "bg-muted-foreground/50",
        busy: "bg-destructive",
        away: "bg-amber-500",
      },
      size: {
        sm: "h-2 w-2",
        default: "h-2.5 w-2.5",
        lg: "h-3 w-3",
      },
    },
    defaultVariants: {
      status: "online",
      size: "default",
    },
  }
)

export interface AvatarBadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof avatarBadgeVariants> {}

const AvatarBadge = React.forwardRef<HTMLSpanElement, AvatarBadgeProps>(
  ({ className, status, size, ...props }, ref) => (
    <span
      ref={ref}
      aria-label={status ?? "status"}
      className={cn(avatarBadgeVariants({ status, size, className }))}
      {...props}
    />
  )
)
AvatarBadge.displayName = "AvatarBadge"

const AvatarGroup = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "flex -space-x-2.5 *:ring-2 *:ring-background",
      className
    )}
    {...props}
  />
))
AvatarGroup.displayName = "AvatarGroup"

const AvatarGroupCount = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(({ className, ...props }, ref) => (
  <span
    ref={ref}
    className={cn(
      "relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold text-muted-foreground ring-2 ring-background",
      className
    )}
    {...props}
  />
))
AvatarGroupCount.displayName = "AvatarGroupCount"

export {
  Avatar,
  AvatarImage,
  AvatarFallback,
  AvatarBadge,
  AvatarGroup,
  AvatarGroupCount,
  avatarVariants,
}
