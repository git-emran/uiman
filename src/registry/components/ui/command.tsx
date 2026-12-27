import * as React from "react"
import { createPortal } from "react-dom"
import { Search, X } from "lucide-react"
import { cn } from "@/lib/utils"

interface RegisteredItem {
  id: string
  value: string
  keywords?: string[]
  disabled?: boolean
  onSelect?: (value: string) => void
}

interface CommandContextValue {
  search: string
  setSearch: (value: string) => void
  activeValue: string | null
  setActiveValue: (value: string | null) => void
  registerItem: (item: RegisteredItem) => () => void
  matchesFilter: (value: string, keywords?: string[]) => boolean
  selectItem: (value: string) => void
  visibleValues: string[]
}

const CommandContext = React.createContext<CommandContextValue | null>(null)

function useCommand() {
  const context = React.useContext(CommandContext)
  if (!context) {
    throw new Error("useCommand must be used within a <Command />")
  }
  return context
}

export interface CommandProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: string
  onValueChange?: (value: string) => void
  filter?: (value: string, search: string, keywords?: string[]) => boolean
}

const defaultFilter = (value: string, search: string, keywords?: string[]) => {
  const q = search.trim().toLowerCase()
  if (!q) return true
  if (value.toLowerCase().includes(q)) return true
  return Boolean(keywords?.some((kw) => kw.toLowerCase().includes(q)))
}

const Command = React.forwardRef<HTMLDivElement, CommandProps>(
  (
    {
      value: controlledValue,
      onValueChange,
      filter = defaultFilter,
      className,
      children,
      onKeyDown,
      ...props
    },
    ref
  ) => {
    const [search, setSearch] = React.useState("")
    const [uncontrolledActive, setUncontrolledActive] = React.useState<
      string | null
    >(null)
    const [items, setItems] = React.useState<RegisteredItem[]>([])

    const activeValue =
      controlledValue !== undefined ? controlledValue : uncontrolledActive

    const setActiveValue = React.useCallback(
      (next: string | null) => {
        if (controlledValue === undefined) {
          setUncontrolledActive(next)
        }
        if (next !== null) {
          onValueChange?.(next)
        }
      },
      [controlledValue, onValueChange]
    )

    const registerItem = React.useCallback((item: RegisteredItem) => {
      setItems((prev) => {
        const filtered = prev.filter((i) => i.id !== item.id)
        return [...filtered, item]
      })
      return () => {
        setItems((prev) => prev.filter((i) => i.id !== item.id))
      }
    }, [])

    const matchesFilter = React.useCallback(
      (val: string, keywords?: string[]) => filter(val, search, keywords),
      [filter, search]
    )

    const visibleItems = React.useMemo(
      () => items.filter((item) => matchesFilter(item.value, item.keywords)),
      [items, matchesFilter]
    )

    const visibleValues = React.useMemo(
      () => visibleItems.map((i) => i.value),
      [visibleItems]
    )

    const enabledVisibleItems = React.useMemo(
      () => visibleItems.filter((i) => !i.disabled),
      [visibleItems]
    )

    // Ensure activeValue always points to a valid visible enabled item
    React.useEffect(() => {
      if (enabledVisibleItems.length === 0) {
        if (activeValue !== null) setActiveValue(null)
        return
      }
      const stillValid = enabledVisibleItems.some(
        (i) => i.value === activeValue
      )
      if (!stillValid) {
        setActiveValue(enabledVisibleItems[0].value)
      }
    }, [activeValue, enabledVisibleItems, setActiveValue])

    const selectItem = React.useCallback(
      (val: string) => {
        const found = items.find((i) => i.value === val && !i.disabled)
        found?.onSelect?.(val)
      },
      [items]
    )

    const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
      onKeyDown?.(event)
      if (event.defaultPrevented || enabledVisibleItems.length === 0) return

      const currentIdx = enabledVisibleItems.findIndex(
        (i) => i.value === activeValue
      )

      if (event.key === "ArrowDown") {
        event.preventDefault()
        const nextIdx =
          currentIdx < enabledVisibleItems.length - 1 ? currentIdx + 1 : 0
        setActiveValue(enabledVisibleItems[nextIdx].value)
      } else if (event.key === "ArrowUp") {
        event.preventDefault()
        const prevIdx =
          currentIdx > 0 ? currentIdx - 1 : enabledVisibleItems.length - 1
        setActiveValue(enabledVisibleItems[prevIdx].value)
      } else if (event.key === "Home") {
        event.preventDefault()
        setActiveValue(enabledVisibleItems[0].value)
      } else if (event.key === "End") {
        event.preventDefault()
        setActiveValue(enabledVisibleItems[enabledVisibleItems.length - 1].value)
      } else if (event.key === "Enter" && activeValue) {
        event.preventDefault()
        selectItem(activeValue)
      }
    }

    return (
      <CommandContext.Provider
        value={{
          search,
          setSearch,
          activeValue,
          setActiveValue,
          registerItem,
          matchesFilter,
          selectItem,
          visibleValues,
        }}
      >
        <div
          ref={ref}
          onKeyDown={handleKeyDown}
          className={cn(
            "flex h-full w-full flex-col overflow-hidden rounded-xl border border-border bg-popover text-popover-foreground shadow-md",
            className
          )}
          {...props}
        >
          {children}
        </div>
      </CommandContext.Provider>
    )
  }
)
Command.displayName = "Command"

export interface CommandDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  children: React.ReactNode
  className?: string
}

function CommandDialog({
  open,
  onOpenChange,
  children,
  className,
}: CommandDialogProps) {
  React.useEffect(() => {
    if (!open) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onOpenChange(false)
      }
    }
    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [open, onOpenChange])

  if (!open || typeof document === "undefined") return null

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] px-4"
      role="dialog"
      aria-modal="true"
    >
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-xs animate-overlay-show"
        onClick={() => onOpenChange(false)}
      />
      <div
        className={cn(
          "relative z-10 w-full max-w-lg animate-content-show",
          className
        )}
      >
        <Command className="shadow-2xl">{children}</Command>
        <button
          type="button"
          onClick={() => onOpenChange(false)}
          aria-label="Close command dialog"
          className="absolute right-3 top-3 rounded-md p-1 text-muted-foreground hover:bg-accent hover:text-foreground cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>,
    document.body
  )
}

const CommandInput = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, value, onChange, ...props }, ref) => {
  const { search, setSearch } = useCommand()

  return (
    <div className="flex items-center border-b border-border px-3">
      <Search className="mr-2 h-4 w-4 shrink-0 text-muted-foreground" />
      <input
        ref={ref}
        type="text"
        role="combobox"
        aria-expanded="true"
        aria-autocomplete="list"
        value={value !== undefined ? value : search}
        onChange={(e) => {
          onChange?.(e)
          setSearch(e.target.value)
        }}
        className={cn(
          "flex h-11 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        {...props}
      />
    </div>
  )
})
CommandInput.displayName = "CommandInput"

const CommandList = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    role="listbox"
    className={cn("max-h-[300px] overflow-y-auto overflow-x-hidden p-1.5", className)}
    {...props}
  />
))
CommandList.displayName = "CommandList"

const CommandEmpty = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const { visibleValues } = useCommand()
  if (visibleValues.length > 0) return null

  return (
    <div
      ref={ref}
      className={cn("py-6 text-center text-sm text-muted-foreground", className)}
      {...props}
    />
  )
})
CommandEmpty.displayName = "CommandEmpty"

export interface CommandGroupProps
  extends React.HTMLAttributes<HTMLDivElement> {
  heading?: React.ReactNode
}

const CommandGroup = React.forwardRef<HTMLDivElement, CommandGroupProps>(
  ({ heading, className, children, ...props }, ref) => {
    const { matchesFilter } = useCommand()

    const hasVisibleChild = React.Children.toArray(children).some((child) => {
      if (!React.isValidElement<{ value?: string; keywords?: string[] }>(child)) {
        return true
      }
      if (child.props.value !== undefined) {
        return matchesFilter(child.props.value, child.props.keywords)
      }
      return true
    })

    if (!hasVisibleChild) return null

    return (
      <div
        ref={ref}
        role="group"
        className={cn("overflow-hidden py-1 text-foreground", className)}
        {...props}
      >
        {heading && (
          <div className="px-2 py-1.5 text-xs font-medium text-muted-foreground">
            {heading}
          </div>
        )}
        {children}
      </div>
    )
  }
)
CommandGroup.displayName = "CommandGroup"

const CommandSeparator = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    role="separator"
    className={cn("-mx-1.5 my-1 h-px bg-border", className)}
    {...props}
  />
))
CommandSeparator.displayName = "CommandSeparator"

export interface CommandItemProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  value: string
  keywords?: string[]
  disabled?: boolean
  onSelect?: (value: string) => void
}

const CommandItem = React.forwardRef<HTMLDivElement, CommandItemProps>(
  (
    {
      value,
      keywords,
      disabled = false,
      onSelect,
      className,
      children,
      onClick,
      onMouseEnter,
      ...props
    },
    ref
  ) => {
    const id = React.useId()
    const { activeValue, setActiveValue, registerItem, matchesFilter } =
      useCommand()

    const onSelectRef = React.useRef(onSelect)
    onSelectRef.current = onSelect

    React.useEffect(() => {
      return registerItem({
        id,
        value,
        keywords,
        disabled,
        onSelect: (v) => onSelectRef.current?.(v),
      })
    }, [disabled, id, keywords, registerItem, value])

    if (!matchesFilter(value, keywords)) return null

    const isSelected = activeValue === value

    return (
      <div
        ref={ref}
        role="option"
        aria-selected={isSelected}
        aria-disabled={disabled}
        data-selected={isSelected ? "true" : "false"}
        data-disabled={disabled ? "true" : undefined}
        onClick={(e) => {
          onClick?.(e)
          if (!disabled && !e.defaultPrevented) {
            onSelect?.(value)
          }
        }}
        onMouseEnter={(e) => {
          onMouseEnter?.(e)
          if (!disabled) {
            setActiveValue(value)
          }
        }}
        className={cn(
          "relative flex cursor-pointer select-none items-center gap-2 rounded-md px-2.5 py-2 text-sm outline-none transition-colors",
          isSelected && "bg-accent text-accent-foreground",
          disabled && "pointer-events-none opacity-50",
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }
)
CommandItem.displayName = "CommandItem"

const CommandShortcut = ({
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
CommandShortcut.displayName = "CommandShortcut"

export {
  Command,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
  CommandSeparator,
  useCommand,
}
