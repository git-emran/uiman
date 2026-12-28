import * as React from "react"
import { createPortal } from "react-dom"
import { cn } from "@/lib/utils"

interface HoverCardContextValue {
  open: boolean
  scheduleOpen: () => void
  scheduleClose: () => void
  triggerRef: React.RefObject<HTMLElement | null>
  contentRef: React.RefObject<HTMLDivElement | null>
}

const HoverCardContext = React.createContext<HoverCardContextValue | null>(null)

function useHoverCard() {
  const context = React.useContext(HoverCardContext)
  if (!context) {
    throw new Error("useHoverCard must be used within a <HoverCard />")
  }
  return context
}

export interface HoverCardProps {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  openDelay?: number
  closeDelay?: number
  children: React.ReactNode
}

function HoverCard({
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  openDelay = 300,
  closeDelay = 150,
  children,
}: HoverCardProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen)
  const isControlled = controlledOpen !== undefined
  const open = isControlled ? controlledOpen : uncontrolledOpen

  const triggerRef = React.useRef<HTMLElement | null>(null)
  const contentRef = React.useRef<HTMLDivElement | null>(null)
  const openTimerRef = React.useRef<number | null>(null)
  const closeTimerRef = React.useRef<number | null>(null)

  const setOpen = React.useCallback(
    (next: boolean) => {
      if (!isControlled) {
        setUncontrolledOpen(next)
      }
      onOpenChange?.(next)
    },
    [isControlled, onOpenChange]
  )

  const clearTimers = React.useCallback(() => {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current)
      openTimerRef.current = null
    }
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
  }, [])

  const scheduleOpen = React.useCallback(() => {
    clearTimers()
    openTimerRef.current = window.setTimeout(() => {
      setOpen(true)
    }, openDelay)
  }, [clearTimers, openDelay, setOpen])

  const scheduleClose = React.useCallback(() => {
    clearTimers()
    closeTimerRef.current = window.setTimeout(() => {
      setOpen(false)
    }, closeDelay)
  }, [clearTimers, closeDelay, setOpen])

  React.useEffect(() => {
    return () => clearTimers()
  }, [clearTimers])

  React.useEffect(() => {
    if (!open) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        clearTimers()
        setOpen(false)
      }
    }
    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [clearTimers, open, setOpen])

  return (
    <HoverCardContext.Provider
      value={{
        open,
        scheduleOpen,
        scheduleClose,
        triggerRef,
        contentRef,
      }}
    >
      {children}
    </HoverCardContext.Provider>
  )
}

export interface HoverCardTriggerProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  asChild?: boolean
}

const HoverCardTrigger = React.forwardRef<
  HTMLAnchorElement,
  HoverCardTriggerProps
>(
  (
    {
      asChild,
      onMouseEnter,
      onMouseLeave,
      onFocus,
      onBlur,
      children,
      ...props
    },
    ref
  ) => {
    const { scheduleOpen, scheduleClose, triggerRef } = useHoverCard()

    const setRefs = React.useCallback(
      (node: HTMLAnchorElement | null) => {
        triggerRef.current = node
        if (typeof ref === "function") ref(node)
        else if (ref) ref.current = node
      },
      [ref, triggerRef]
    )

    const handleMouseEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
      onMouseEnter?.(e)
      scheduleOpen()
    }

    const handleMouseLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
      onMouseLeave?.(e)
      scheduleClose()
    }

    const handleFocus = (e: React.FocusEvent<HTMLAnchorElement>) => {
      onFocus?.(e)
      scheduleOpen()
    }

    const handleBlur = (e: React.FocusEvent<HTMLAnchorElement>) => {
      onBlur?.(e)
      scheduleClose()
    }

    if (asChild && React.isValidElement<Record<string, unknown>>(children)) {
      return React.cloneElement(children, {
        ...props,
        onMouseEnter: handleMouseEnter,
        onMouseLeave: handleMouseLeave,
        onFocus: handleFocus,
        onBlur: handleBlur,
        ref: (node: HTMLElement | null) => {
          triggerRef.current = node
        },
      })
    }

    return (
      <a
        ref={setRefs}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onFocus={handleFocus}
        onBlur={handleBlur}
        {...props}
      >
        {children}
      </a>
    )
  }
)
HoverCardTrigger.displayName = "HoverCardTrigger"

export interface HoverCardContentProps
  extends React.HTMLAttributes<HTMLDivElement> {
  align?: "start" | "center" | "end"
  side?: "top" | "bottom"
  sideOffset?: number
}

const HoverCardContent = React.forwardRef<HTMLDivElement, HoverCardContentProps>(
  (
    {
      className,
      align = "center",
      side = "bottom",
      sideOffset = 8,
      style,
      onMouseEnter,
      onMouseLeave,
      children,
      ...props
    },
    ref
  ) => {
    const { open, scheduleOpen, scheduleClose, triggerRef, contentRef } =
      useHoverCard()
    const [coords, setCoords] = React.useState({ x: 0, y: 0 })

    React.useLayoutEffect(() => {
      if (!open || !triggerRef.current || !contentRef.current) return
      const triggerRect = triggerRef.current.getBoundingClientRect()
      const contentRect = contentRef.current.getBoundingClientRect()
      const pad = 8

      let rawX = triggerRect.left + (triggerRect.width - contentRect.width) / 2
      if (align === "start") {
        rawX = triggerRect.left
      } else if (align === "end") {
        rawX = triggerRect.right - contentRect.width
      }

      const clampedX = Math.max(
        pad,
        Math.min(rawX, window.innerWidth - contentRect.width - pad)
      )

      let rawY =
        side === "top"
          ? triggerRect.top - contentRect.height - sideOffset
          : triggerRect.bottom + sideOffset

      if (
        side === "bottom" &&
        rawY + contentRect.height + pad > window.innerHeight
      ) {
        const aboveY = triggerRect.top - contentRect.height - sideOffset
        if (aboveY >= pad) rawY = aboveY
      } else if (side === "top" && rawY < pad) {
        const belowY = triggerRect.bottom + sideOffset
        if (belowY + contentRect.height + pad <= window.innerHeight) {
          rawY = belowY
        }
      }

      setCoords({ x: clampedX, y: rawY })
    }, [align, contentRef, open, side, sideOffset, triggerRef])

    const setRefs = React.useCallback(
      (node: HTMLDivElement | null) => {
        contentRef.current = node
        if (typeof ref === "function") ref(node)
        else if (ref) ref.current = node
      },
      [contentRef, ref]
    )

    if (!open || typeof document === "undefined") return null

    return createPortal(
      <div
        ref={setRefs}
        onMouseEnter={(e) => {
          onMouseEnter?.(e)
          scheduleOpen()
        }}
        onMouseLeave={(e) => {
          onMouseLeave?.(e)
          scheduleClose()
        }}
        style={{
          position: "fixed",
          left: coords.x,
          top: coords.y,
          ...style,
        }}
        className={cn(
          "z-50 w-72 rounded-xl border border-border bg-popover p-4 text-popover-foreground shadow-md outline-none animate-content-show",
          className
        )}
        {...props}
      >
        {children}
      </div>,
      document.body
    )
  }
)
HoverCardContent.displayName = "HoverCardContent"

export { HoverCard, HoverCardContent, HoverCardTrigger }
