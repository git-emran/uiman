import * as React from "react"
import { createPortal } from "react-dom"
import { Check, ChevronRight, Circle } from "lucide-react"
import { cn } from "@/lib/utils"

interface ContextMenuContextValue {
  open: boolean
  position: { x: number; y: number }
  openAt: (x: number, y: number) => void
  close: () => void
  menuRef: React.RefObject<HTMLDivElement | null>
}

const ContextMenuContext = React.createContext<ContextMenuContextValue | null>(
  null
)

function useContextMenu() {
  const context = React.useContext(ContextMenuContext)
  if (!context) {
    throw new Error("useContextMenu must be used within a <ContextMenu />")
  }
  return context
}

export interface ContextMenuProps {
  children: React.ReactNode
  onOpenChange?: (open: boolean) => void
}

function ContextMenu({ children, onOpenChange }: ContextMenuProps) {
  const [open, setOpen] = React.useState(false)
  const [position, setPosition] = React.useState({ x: 0, y: 0 })
  const menuRef = React.useRef<HTMLDivElement | null>(null)

  const openAt = React.useCallback(
    (x: number, y: number) => {
      setPosition({ x, y })
      setOpen(true)
      onOpenChange?.(true)
    },
    [onOpenChange]
  )

  const close = React.useCallback(() => {
    setOpen(false)
    onOpenChange?.(false)
  }, [onOpenChange])

  React.useEffect(() => {
    if (!open) return

    const handlePointerDown = (e: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        close()
      }
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault()
        close()
      }
    }

    const handleScroll = () => close()

    document.addEventListener("pointerdown", handlePointerDown)
    document.addEventListener("keydown", handleKeyDown)
    window.addEventListener("scroll", handleScroll, { passive: true })

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown)
      document.removeEventListener("keydown", handleKeyDown)
      window.removeEventListener("scroll", handleScroll)
    }
  }, [close, open])

  return (
    <ContextMenuContext.Provider
      value={{ open, position, openAt, close, menuRef }}
    >
      {children}
    </ContextMenuContext.Provider>
  )
}

const ContextMenuTrigger = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ onContextMenu, ...props }, ref) => {
  const { openAt } = useContextMenu()

  return (
    <div
      ref={ref}
      onContextMenu={(e) => {
        onContextMenu?.(e)
        if (!e.defaultPrevented) {
          e.preventDefault()
          openAt(e.clientX, e.clientY)
        }
      }}
      {...props}
    />
  )
})
ContextMenuTrigger.displayName = "ContextMenuTrigger"

const ContextMenuContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, style, children, ...props }, ref) => {
  const { open, position, menuRef } = useContextMenu()
  const [coords, setCoords] = React.useState(position)

  React.useLayoutEffect(() => {
    if (!open || !menuRef.current) return
    const rect = menuRef.current.getBoundingClientRect()
    const pad = 8
    const clampedX = Math.min(
      position.x,
      Math.max(pad, window.innerWidth - rect.width - pad)
    )
    const clampedY = Math.min(
      position.y,
      Math.max(pad, window.innerHeight - rect.height - pad)
    )
    setCoords({ x: clampedX, y: clampedY })
  }, [menuRef, open, position])

  const setRefs = React.useCallback(
    (node: HTMLDivElement | null) => {
      menuRef.current = node
      if (typeof ref === "function") ref(node)
      else if (ref) ref.current = node
    },
    [menuRef, ref]
  )

  if (!open || typeof document === "undefined") return null

  return createPortal(
    <div
      ref={setRefs}
      role="menu"
      style={{
        position: "fixed",
        left: coords.x,
        top: coords.y,
        ...style,
      }}
      className={cn(
        "z-50 min-w-[12.5rem] overflow-visible rounded-lg border border-border bg-popover p-1 text-popover-foreground shadow-md animate-content-show",
        className
      )}
      {...props}
    >
      {children}
    </div>,
    document.body
  )
})
ContextMenuContent.displayName = "ContextMenuContent"

export interface ContextMenuItemProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  inset?: boolean
  variant?: "default" | "destructive"
  onSelect?: () => void
}

const ContextMenuItem = React.forwardRef<HTMLButtonElement, ContextMenuItemProps>(
  (
    {
      className,
      inset,
      variant = "default",
      disabled,
      onSelect,
      onClick,
      ...props
    },
    ref
  ) => {
    const { close } = useContextMenu()

    return (
      <button
        ref={ref}
        type="button"
        role="menuitem"
        disabled={disabled}
        onClick={(e) => {
          onClick?.(e)
          if (!disabled && !e.defaultPrevented) {
            onSelect?.()
            close()
          }
        }}
        className={cn(
          "relative flex w-full cursor-pointer select-none items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-sm outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground disabled:pointer-events-none disabled:opacity-50",
          inset && "pl-8",
          variant === "destructive" &&
            "text-destructive hover:bg-destructive/10 hover:text-destructive focus:bg-destructive/10 focus:text-destructive",
          className
        )}
        {...props}
      />
    )
  }
)
ContextMenuItem.displayName = "ContextMenuItem"

export interface ContextMenuCheckboxItemProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  checked?: boolean
  onCheckedChange?: (checked: boolean) => void
}

const ContextMenuCheckboxItem = React.forwardRef<
  HTMLButtonElement,
  ContextMenuCheckboxItemProps
>(({ className, children, checked = false, onCheckedChange, onClick, ...props }, ref) => {
  const { close } = useContextMenu()

  return (
    <button
      ref={ref}
      type="button"
      role="menuitemcheckbox"
      aria-checked={checked}
      onClick={(e) => {
        onClick?.(e)
        if (!e.defaultPrevented) {
          onCheckedChange?.(!checked)
          close()
        }
      }}
      className={cn(
        "relative flex w-full cursor-pointer select-none items-center rounded-md py-1.5 pl-8 pr-2.5 text-left text-sm outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
        className
      )}
      {...props}
    >
      <span className="absolute left-2.5 flex h-3.5 w-3.5 items-center justify-center">
        {checked && <Check className="h-3.5 w-3.5" />}
      </span>
      {children}
    </button>
  )
})
ContextMenuCheckboxItem.displayName = "ContextMenuCheckboxItem"

interface RadioGroupContextValue {
  value?: string
  onValueChange?: (value: string) => void
}

const RadioGroupContext = React.createContext<RadioGroupContextValue>({})

export interface ContextMenuRadioGroupProps
  extends React.HTMLAttributes<HTMLDivElement> {
  value?: string
  onValueChange?: (value: string) => void
}

function ContextMenuRadioGroup({
  value,
  onValueChange,
  ...props
}: ContextMenuRadioGroupProps) {
  return (
    <RadioGroupContext.Provider value={{ value, onValueChange }}>
      <div role="group" {...props} />
    </RadioGroupContext.Provider>
  )
}

export interface ContextMenuRadioItemProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string
}

const ContextMenuRadioItem = React.forwardRef<
  HTMLButtonElement,
  ContextMenuRadioItemProps
>(({ className, children, value, onClick, ...props }, ref) => {
  const { close } = useContextMenu()
  const group = React.useContext(RadioGroupContext)
  const isSelected = group.value === value

  return (
    <button
      ref={ref}
      type="button"
      role="menuitemradio"
      aria-checked={isSelected}
      onClick={(e) => {
        onClick?.(e)
        if (!e.defaultPrevented) {
          group.onValueChange?.(value)
          close()
        }
      }}
      className={cn(
        "relative flex w-full cursor-pointer select-none items-center rounded-md py-1.5 pl-8 pr-2.5 text-left text-sm outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
        className
      )}
      {...props}
    >
      <span className="absolute left-2.5 flex h-3.5 w-3.5 items-center justify-center">
        {isSelected && <Circle className="h-2 w-2 fill-current" />}
      </span>
      {children}
    </button>
  )
})
ContextMenuRadioItem.displayName = "ContextMenuRadioItem"

interface SubContextValue {
  open: boolean
  setOpen: (open: boolean) => void
}

const SubContext = React.createContext<SubContextValue>({
  open: false,
  setOpen: () => {},
})

function ContextMenuSub({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false)

  return (
    <SubContext.Provider value={{ open, setOpen }}>
      <div
        className="relative"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
      >
        {children}
      </div>
    </SubContext.Provider>
  )
}

export interface ContextMenuSubTriggerProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  inset?: boolean
}

const ContextMenuSubTrigger = React.forwardRef<
  HTMLButtonElement,
  ContextMenuSubTriggerProps
>(({ className, inset, children, onClick, ...props }, ref) => {
  const { open, setOpen } = React.useContext(SubContext)

  return (
    <button
      ref={ref}
      type="button"
      aria-haspopup="menu"
      aria-expanded={open}
      onClick={(e) => {
        onClick?.(e)
        setOpen(!open)
      }}
      className={cn(
        "flex w-full cursor-pointer select-none items-center rounded-md px-2.5 py-1.5 text-left text-sm outline-none transition-colors hover:bg-accent hover:text-accent-foreground",
        open && "bg-accent text-accent-foreground",
        inset && "pl-8",
        className
      )}
      {...props}
    >
      <span className="flex-1 truncate">{children}</span>
      <ChevronRight className="ml-auto h-4 w-4 text-muted-foreground" />
    </button>
  )
})
ContextMenuSubTrigger.displayName = "ContextMenuSubTrigger"

const ContextMenuSubContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const { open } = React.useContext(SubContext)
  if (!open) return null

  return (
    <div
      ref={ref}
      role="menu"
      className={cn(
        "absolute left-full top-0 z-50 ml-1 min-w-[10.5rem] rounded-lg border border-border bg-popover p-1 text-popover-foreground shadow-md animate-content-show",
        className
      )}
      {...props}
    />
  )
})
ContextMenuSubContent.displayName = "ContextMenuSubContent"

const ContextMenuLabel = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { inset?: boolean }
>(({ className, inset, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "px-2.5 py-1.5 text-xs font-semibold text-muted-foreground",
      inset && "pl-8",
      className
    )}
    {...props}
  />
))
ContextMenuLabel.displayName = "ContextMenuLabel"

const ContextMenuSeparator = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    role="separator"
    className={cn("-mx-1 my-1 h-px bg-border", className)}
    {...props}
  />
))
ContextMenuSeparator.displayName = "ContextMenuSeparator"

const ContextMenuShortcut = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) => (
  <span
    className={cn(
      "ml-auto text-xs tracking-widest text-muted-foreground font-mono",
      className
    )}
    {...props}
  />
)
ContextMenuShortcut.displayName = "ContextMenuShortcut"

export {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuCheckboxItem,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubTrigger,
  ContextMenuSubContent,
}
