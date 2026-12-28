import * as React from "react"
import { createPortal } from "react-dom"
import { cn } from "@/lib/utils"

const TooltipDelayContext = React.createContext<number>(200)

function TooltipProvider({
  delayDuration = 200,
  children,
}: {
  delayDuration?: number
  children: React.ReactNode
}) {
  return (
    <TooltipDelayContext.Provider value={delayDuration}>
      {children}
    </TooltipDelayContext.Provider>
  )
}

interface TooltipContextValue {
  open: boolean
  scheduleOpen: () => void
  close: () => void
  triggerRef: React.RefObject<HTMLElement | null>
  contentRef: React.RefObject<HTMLDivElement | null>
}

const TooltipContext = React.createContext<TooltipContextValue | null>(null)

function useTooltip() {
  const context = React.useContext(TooltipContext)
  if (!context) {
    throw new Error("useTooltip must be used within a <Tooltip />")
  }
  return context
}

export interface TooltipProps {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  delayDuration?: number
  children: React.ReactNode
}

function Tooltip({
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  delayDuration,
  children,
}: TooltipProps) {
  const providerDelay = React.useContext(TooltipDelayContext)
  const delay = delayDuration ?? providerDelay

  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen)
  const isControlled = controlledOpen !== undefined
  const open = isControlled ? controlledOpen : uncontrolledOpen

  const triggerRef = React.useRef<HTMLElement | null>(null)
  const contentRef = React.useRef<HTMLDivElement | null>(null)
  const timerRef = React.useRef<number | null>(null)

  const setOpen = React.useCallback(
    (next: boolean) => {
      if (!isControlled) setUncontrolledOpen(next)
      onOpenChange?.(next)
    },
    [isControlled, onOpenChange]
  )

  const clearTimer = React.useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }, [])

  const scheduleOpen = React.useCallback(() => {
    clearTimer()
    timerRef.current = window.setTimeout(() => setOpen(true), delay)
  }, [clearTimer, delay, setOpen])

  const close = React.useCallback(() => {
    clearTimer()
    setOpen(false)
  }, [clearTimer, setOpen])

  React.useEffect(() => () => clearTimer(), [clearTimer])

  return (
    <TooltipContext.Provider
      value={{ open, scheduleOpen, close, triggerRef, contentRef }}
    >
      {children}
    </TooltipContext.Provider>
  )
}

export interface TooltipTriggerProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean
}

const TooltipTrigger = React.forwardRef<HTMLButtonElement, TooltipTriggerProps>(
  (
    { asChild, onMouseEnter, onMouseLeave, onFocus, onBlur, children, ...props },
    ref
  ) => {
    const { scheduleOpen, close, triggerRef } = useTooltip()

    const setRefs = React.useCallback(
      (node: HTMLButtonElement | null) => {
        triggerRef.current = node
        if (typeof ref === "function") ref(node)
        else if (ref) ref.current = node
      },
      [ref, triggerRef]
    )

    const handlers = {
      onMouseEnter: (e: React.MouseEvent<HTMLButtonElement>) => {
        onMouseEnter?.(e)
        scheduleOpen()
      },
      onMouseLeave: (e: React.MouseEvent<HTMLButtonElement>) => {
        onMouseLeave?.(e)
        close()
      },
      onFocus: (e: React.FocusEvent<HTMLButtonElement>) => {
        onFocus?.(e)
        scheduleOpen()
      },
      onBlur: (e: React.FocusEvent<HTMLButtonElement>) => {
        onBlur?.(e)
        close()
      },
    }

    if (asChild && React.isValidElement<Record<string, unknown>>(children)) {
      return React.cloneElement(children, {
        ...props,
        ...handlers,
        ref: (node: HTMLElement | null) => {
          triggerRef.current = node
        },
      })
    }

    return (
      <button ref={setRefs} type="button" {...handlers} {...props}>
        {children}
      </button>
    )
  }
)
TooltipTrigger.displayName = "TooltipTrigger"

export interface TooltipContentProps
  extends React.HTMLAttributes<HTMLDivElement> {
  side?: "top" | "bottom" | "left" | "right"
  sideOffset?: number
}

const TooltipContent = React.forwardRef<HTMLDivElement, TooltipContentProps>(
  ({ className, side = "top", sideOffset = 6, style, children, ...props }, ref) => {
    const { open, triggerRef, contentRef } = useTooltip()
    const [coords, setCoords] = React.useState({ x: 0, y: 0 })

    React.useLayoutEffect(() => {
      if (!open || !triggerRef.current || !contentRef.current) return
      const tr = triggerRef.current.getBoundingClientRect()
      const cr = contentRef.current.getBoundingClientRect()
      const pad = 8

      let x = tr.left + (tr.width - cr.width) / 2
      let y = tr.top - cr.height - sideOffset

      if (side === "bottom") {
        y = tr.bottom + sideOffset
      } else if (side === "left") {
        x = tr.left - cr.width - sideOffset
        y = tr.top + (tr.height - cr.height) / 2
      } else if (side === "right") {
        x = tr.right + sideOffset
        y = tr.top + (tr.height - cr.height) / 2
      }

      x = Math.max(pad, Math.min(x, window.innerWidth - cr.width - pad))
      y = Math.max(pad, Math.min(y, window.innerHeight - cr.height - pad))
      setCoords({ x, y })
    }, [contentRef, open, side, sideOffset, triggerRef])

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
        role="tooltip"
        data-slot="tooltip-content"
        style={{ position: "fixed", left: coords.x, top: coords.y, ...style }}
        className={cn(
          "pointer-events-none z-50 rounded-md bg-foreground px-2.5 py-1 text-xs font-medium text-background shadow-md animate-content-show",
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
TooltipContent.displayName = "TooltipContent"

export { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger }
