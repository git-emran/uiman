import * as React from "react"
import { createPortal } from "react-dom"
import { Check, ChevronRight, Circle } from "lucide-react"
import { cn } from "@/lib/utils"

interface MenubarContextValue {
  activeMenu: string | null
  setActiveMenu: (id: string | null) => void
  menubarRef: React.RefObject<HTMLDivElement | null>
}

const MenubarContext = React.createContext<MenubarContextValue | null>(null)

function useMenubar() {
  const context = React.useContext(MenubarContext)
  if (!context) {
    throw new Error("useMenubar must be used within a <Menubar />")
  }
  return context
}

const Menubar = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => {
  const [activeMenu, setActiveMenu] = React.useState<string | null>(null)
  const menubarRef = React.useRef<HTMLDivElement | null>(null)

  const setRefs = React.useCallback(
    (node: HTMLDivElement | null) => {
      menubarRef.current = node
      if (typeof ref === "function") ref(node)
      else if (ref) ref.current = node
    },
    [ref]
  )

  React.useEffect(() => {
    if (!activeMenu) return

    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement
      if (
        menubarRef.current &&
        !menubarRef.current.contains(target) &&
        !target.closest("[data-slot=menubar-content]")
      ) {
        setActiveMenu(null)
      }
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault()
        setActiveMenu(null)
      }
    }

    document.addEventListener("pointerdown", handlePointerDown)
    document.addEventListener("keydown", handleKeyDown)
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [activeMenu])

  return (
    <MenubarContext.Provider value={{ activeMenu, setActiveMenu, menubarRef }}>
      <div
        ref={setRefs}
        role="menubar"
        data-slot="menubar"
        className={cn(
          "flex h-9 items-center gap-1 rounded-lg border border-border bg-background p-1 shadow-xs",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </MenubarContext.Provider>
  )
})
Menubar.displayName = "Menubar"

interface MenubarMenuContextValue {
  menuId: string
  open: boolean
  triggerRef: React.RefObject<HTMLButtonElement | null>
}

const MenubarMenuContext =
  React.createContext<MenubarMenuContextValue | null>(null)

function useMenubarMenu() {
  const context = React.useContext(MenubarMenuContext)
  if (!context) {
    throw new Error("useMenubarMenu must be used within a <MenubarMenu />")
  }
  return context
}

function MenubarMenu({ children }: { children: React.ReactNode }) {
  const menuId = React.useId()
  const { activeMenu } = useMenubar()
  const triggerRef = React.useRef<HTMLButtonElement | null>(null)
  const open = activeMenu === menuId

  return (
    <MenubarMenuContext.Provider value={{ menuId, open, triggerRef }}>
      <div className="relative flex items-center">{children}</div>
    </MenubarMenuContext.Provider>
  )
}

const MenubarTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, onClick, onMouseEnter, ...props }, ref) => {
  const { activeMenu, setActiveMenu } = useMenubar()
  const { menuId, open, triggerRef } = useMenubarMenu()

  const setRefs = React.useCallback(
    (node: HTMLButtonElement | null) => {
      triggerRef.current = node
      if (typeof ref === "function") ref(node)
      else if (ref) ref.current = node
    },
    [ref, triggerRef]
  )

  return (
    <button
      ref={setRefs}
      type="button"
      role="menuitem"
      aria-expanded={open}
      aria-haspopup="menu"
      data-state={open ? "open" : "closed"}
      onClick={(e) => {
        onClick?.(e)
        setActiveMenu(open ? null : menuId)
      }}
      onMouseEnter={(e) => {
        onMouseEnter?.(e)
        if (activeMenu && activeMenu !== menuId) {
          setActiveMenu(menuId)
        }
      }}
      className={cn(
        "flex cursor-pointer select-none items-center rounded-sm px-2.5 py-1 text-sm font-medium outline-none transition-colors hover:bg-accent hover:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground",
        className
      )}
      {...props}
    />
  )
})
MenubarTrigger.displayName = "MenubarTrigger"

export interface MenubarContentProps
  extends React.HTMLAttributes<HTMLDivElement> {
  align?: "start" | "center" | "end"
  sideOffset?: number
}

const MenubarContent = React.forwardRef<HTMLDivElement, MenubarContentProps>(
  ({ className, align = "start", sideOffset = 6, style, children, ...props }, ref) => {
    const { open, triggerRef } = useMenubarMenu()
    const contentRef = React.useRef<HTMLDivElement | null>(null)
    const [coords, setCoords] = React.useState({ x: 0, y: 0 })

    React.useLayoutEffect(() => {
      if (!open || !triggerRef.current || !contentRef.current) return
      const triggerRect = triggerRef.current.getBoundingClientRect()
      const contentRect = contentRef.current.getBoundingClientRect()
      const pad = 8

      let rawX = triggerRect.left
      if (align === "center") {
        rawX = triggerRect.left + (triggerRect.width - contentRect.width) / 2
      } else if (align === "end") {
        rawX = triggerRect.right - contentRect.width
      }

      const clampedX = Math.max(
        pad,
        Math.min(rawX, window.innerWidth - contentRect.width - pad)
      )
      const rawY = triggerRect.bottom + sideOffset

      setCoords({ x: clampedX, y: rawY })
    }, [align, open, sideOffset, triggerRef])

    const setRefs = React.useCallback(
      (node: HTMLDivElement | null) => {
        contentRef.current = node
        if (typeof ref === "function") ref(node)
        else if (ref) ref.current = node
      },
      [ref]
    )

    if (!open || typeof document === "undefined") return null

    return createPortal(
      <div
        ref={setRefs}
        role="menu"
        data-slot="menubar-content"
        style={{
          position: "fixed",
          left: coords.x,
          top: coords.y,
          ...style,
        }}
        className={cn(
          "z-50 min-w-[12rem] overflow-visible rounded-lg border border-border bg-popover p-1 text-popover-foreground shadow-md animate-content-show",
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
MenubarContent.displayName = "MenubarContent"

const MenubarGroup = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} role="group" className={cn(className)} {...props} />
))
MenubarGroup.displayName = "MenubarGroup"

const MenubarLabel = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { inset?: boolean }
>(({ className, inset, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "px-2 py-1.5 text-xs font-semibold text-muted-foreground",
      inset && "pl-8",
      className
    )}
    {...props}
  />
))
MenubarLabel.displayName = "MenubarLabel"

export interface MenubarItemProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  inset?: boolean
  variant?: "default" | "destructive"
  onSelect?: () => void
}

const MenubarItem = React.forwardRef<HTMLButtonElement, MenubarItemProps>(
  ({ className, inset, variant = "default", disabled, onClick, onSelect, ...props }, ref) => {
    const { setActiveMenu } = useMenubar()

    return (
      <button
        ref={ref}
        type="button"
        role="menuitem"
        disabled={disabled}
        onClick={(e) => {
          onClick?.(e)
          if (!disabled) {
            onSelect?.()
            setActiveMenu(null)
          }
        }}
        className={cn(
          "relative flex w-full cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground disabled:pointer-events-none disabled:opacity-50",
          inset && "pl-8",
          variant === "destructive" &&
            "text-destructive hover:bg-destructive/10 hover:text-destructive",
          className
        )}
        {...props}
      />
    )
  }
)
MenubarItem.displayName = "MenubarItem"

export interface MenubarCheckboxItemProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  checked?: boolean
  onCheckedChange?: (checked: boolean) => void
}

const MenubarCheckboxItem = React.forwardRef<
  HTMLButtonElement,
  MenubarCheckboxItemProps
>(({ className, children, checked = false, onCheckedChange, onClick, ...props }, ref) => {
  const { setActiveMenu } = useMenubar()

  return (
    <button
      ref={ref}
      type="button"
      role="menuitemcheckbox"
      aria-checked={checked}
      onClick={(e) => {
        onClick?.(e)
        onCheckedChange?.(!checked)
        setActiveMenu(null)
      }}
      className={cn(
        "relative flex w-full cursor-pointer select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors hover:bg-accent hover:text-accent-foreground",
        className
      )}
      {...props}
    >
      <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
        {checked && <Check className="h-4 w-4" />}
      </span>
      {children}
    </button>
  )
})
MenubarCheckboxItem.displayName = "MenubarCheckboxItem"

interface MenubarRadioContextValue {
  value?: string
  onValueChange?: (value: string) => void
}

const MenubarRadioContext = React.createContext<MenubarRadioContextValue>({})

function MenubarRadioGroup({
  value,
  onValueChange,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & MenubarRadioContextValue) {
  return (
    <MenubarRadioContext.Provider value={{ value, onValueChange }}>
      <div role="group" {...props}>
        {children}
      </div>
    </MenubarRadioContext.Provider>
  )
}

const MenubarRadioItem = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & { value: string }
>(({ className, children, value, onClick, ...props }, ref) => {
  const { value: selectedValue, onValueChange } =
    React.useContext(MenubarRadioContext)
  const { setActiveMenu } = useMenubar()
  const checked = selectedValue === value

  return (
    <button
      ref={ref}
      type="button"
      role="menuitemradio"
      aria-checked={checked}
      onClick={(e) => {
        onClick?.(e)
        onValueChange?.(value)
        setActiveMenu(null)
      }}
      className={cn(
        "relative flex w-full cursor-pointer select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors hover:bg-accent hover:text-accent-foreground",
        className
      )}
      {...props}
    >
      <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
        {checked && <Circle className="h-2 w-2 fill-current" />}
      </span>
      {children}
    </button>
  )
})
MenubarRadioItem.displayName = "MenubarRadioItem"

const MenubarSeparator = React.forwardRef<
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
MenubarSeparator.displayName = "MenubarSeparator"

const MenubarShortcut = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) => (
  <span
    className={cn(
      "ml-auto text-xs tracking-widest text-muted-foreground",
      className
    )}
    {...props}
  />
)
MenubarShortcut.displayName = "MenubarShortcut"

const MenubarSubContext = React.createContext<{
  open: boolean
  setOpen: (open: boolean) => void
} | null>(null)

function MenubarSub({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false)
  return (
    <MenubarSubContext.Provider value={{ open, setOpen }}>
      <div
        className="relative"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
      >
        {children}
      </div>
    </MenubarSubContext.Provider>
  )
}

const MenubarSubTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & { inset?: boolean }
>(({ className, inset, children, ...props }, ref) => {
  const sub = React.useContext(MenubarSubContext)
  return (
    <button
      ref={ref}
      type="button"
      aria-haspopup="menu"
      aria-expanded={sub?.open ?? false}
      onClick={() => sub?.setOpen(!sub.open)}
      className={cn(
        "flex w-full cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors hover:bg-accent hover:text-accent-foreground",
        inset && "pl-8",
        className
      )}
      {...props}
    >
      {children}
      <ChevronRight className="ml-auto h-4 w-4" />
    </button>
  )
})
MenubarSubTrigger.displayName = "MenubarSubTrigger"

const MenubarSubContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => {
  const sub = React.useContext(MenubarSubContext)
  if (!sub?.open) return null

  return (
    <div
      ref={ref}
      role="menu"
      className={cn(
        "absolute left-full top-0 z-50 ml-1 min-w-[10rem] rounded-lg border border-border bg-popover p-1 text-popover-foreground shadow-md animate-content-show",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
})
MenubarSubContent.displayName = "MenubarSubContent"

export {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
}
