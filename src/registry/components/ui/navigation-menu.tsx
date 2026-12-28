import * as React from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

interface NavigationMenuContextValue {
  activeItem: string | null
  setActiveItem: (id: string | null) => void
}

const NavigationMenuContext =
  React.createContext<NavigationMenuContextValue | null>(null)

function useNavigationMenu() {
  const context = React.useContext(NavigationMenuContext)
  if (!context) {
    throw new Error(
      "useNavigationMenu must be used within a <NavigationMenu />"
    )
  }
  return context
}

const NavigationMenu = React.forwardRef<
  HTMLElement,
  React.HTMLAttributes<HTMLElement>
>(({ className, children, ...props }, ref) => {
  const [activeItem, setActiveItem] = React.useState<string | null>(null)
  const navRef = React.useRef<HTMLElement | null>(null)

  const setRefs = React.useCallback(
    (node: HTMLElement | null) => {
      navRef.current = node
      if (typeof ref === "function") ref(node)
      else if (ref) ref.current = node
    },
    [ref]
  )

  React.useEffect(() => {
    if (!activeItem) return

    const handlePointerDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveItem(null)
      }
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault()
        setActiveItem(null)
      }
    }

    document.addEventListener("pointerdown", handlePointerDown)
    document.addEventListener("keydown", handleKeyDown)
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [activeItem])

  return (
    <NavigationMenuContext.Provider value={{ activeItem, setActiveItem }}>
      <nav
        ref={setRefs}
        aria-label="Main"
        data-slot="navigation-menu"
        className={cn(
          "relative z-20 flex max-w-max flex-1 items-center justify-center",
          className
        )}
        onMouseLeave={() => setActiveItem(null)}
        {...props}
      >
        {children}
      </nav>
    </NavigationMenuContext.Provider>
  )
})
NavigationMenu.displayName = "NavigationMenu"

const NavigationMenuList = React.forwardRef<
  HTMLUListElement,
  React.HTMLAttributes<HTMLUListElement>
>(({ className, ...props }, ref) => (
  <ul
    ref={ref}
    data-slot="navigation-menu-list"
    className={cn(
      "group flex flex-1 list-none items-center justify-center gap-1",
      className
    )}
    {...props}
  />
))
NavigationMenuList.displayName = "NavigationMenuList"

const NavigationMenuItemContext = React.createContext<{
  itemId: string
  open: boolean
} | null>(null)

function useNavigationMenuItem() {
  const context = React.useContext(NavigationMenuItemContext)
  if (!context) {
    throw new Error(
      "useNavigationMenuItem must be used within a <NavigationMenuItem />"
    )
  }
  return context
}

const NavigationMenuItem = React.forwardRef<
  HTMLLIElement,
  React.LiHTMLAttributes<HTMLLIElement>
>(({ className, children, ...props }, ref) => {
  const itemId = React.useId()
  const { activeItem, setActiveItem } = useNavigationMenu()
  const open = activeItem === itemId

  return (
    <NavigationMenuItemContext.Provider value={{ itemId, open }}>
      <li
        ref={ref}
        data-slot="navigation-menu-item"
        className={cn("relative", className)}
        onMouseEnter={() => {
          if (activeItem !== null) setActiveItem(itemId)
        }}
        {...props}
      >
        {children}
      </li>
    </NavigationMenuItemContext.Provider>
  )
})
NavigationMenuItem.displayName = "NavigationMenuItem"

const NavigationMenuTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, children, onClick, onMouseEnter, ...props }, ref) => {
  const { setActiveItem } = useNavigationMenu()
  const { itemId, open } = useNavigationMenuItem()

  return (
    <button
      ref={ref}
      type="button"
      data-slot="navigation-menu-trigger"
      data-state={open ? "open" : "closed"}
      aria-expanded={open}
      onClick={(e) => {
        onClick?.(e)
        setActiveItem(open ? null : itemId)
      }}
      onMouseEnter={(e) => {
        onMouseEnter?.(e)
        setActiveItem(itemId)
      }}
      className={cn(
        "group inline-flex h-9 w-max cursor-pointer items-center justify-center gap-1 rounded-md bg-background px-3.5 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none data-[state=open]:bg-accent/60",
        className
      )}
      {...props}
    >
      {children}
      <ChevronDown
        aria-hidden="true"
        className={cn(
          "h-3.5 w-3.5 transition-transform duration-200",
          open && "rotate-180"
        )}
      />
    </button>
  )
})
NavigationMenuTrigger.displayName = "NavigationMenuTrigger"

const NavigationMenuContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => {
  const { open } = useNavigationMenuItem()

  if (!open) return null

  return (
    <div
      ref={ref}
      data-slot="navigation-menu-content"
      className={cn(
        "absolute top-full left-0 z-50 mt-1.5 min-w-[16rem] rounded-xl border border-border bg-popover p-2 text-popover-foreground shadow-lg animate-content-show",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
})
NavigationMenuContent.displayName = "NavigationMenuContent"

export interface NavigationMenuLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  active?: boolean
}

const NavigationMenuLink = React.forwardRef<
  HTMLAnchorElement,
  NavigationMenuLinkProps
>(({ className, active, onClick, ...props }, ref) => {
  const { setActiveItem } = useNavigationMenu()

  return (
    <a
      ref={ref}
      data-slot="navigation-menu-link"
      data-active={active ? "true" : undefined}
      onClick={(e) => {
        onClick?.(e)
        setActiveItem(null)
      }}
      className={cn(
        "flex flex-col gap-1 rounded-md p-2 text-sm transition-colors outline-none hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground data-[active=true]:bg-accent/60",
        className
      )}
      {...props}
    />
  )
})
NavigationMenuLink.displayName = "NavigationMenuLink"

export {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
}
