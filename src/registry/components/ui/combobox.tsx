import * as React from "react"
import { Check, ChevronsUpDown, Search } from "lucide-react"
import { cn } from "@/lib/utils"

interface RegisteredOption {
  id: string
  value: string
  label: string
  keywords?: string[]
  disabled?: boolean
}

interface ComboboxContextValue {
  open: boolean
  setOpen: (open: boolean) => void
  value: string
  selectValue: (val: string) => void
  search: string
  setSearch: (search: string) => void
  activeValue: string | null
  setActiveValue: (val: string | null) => void
  registerOption: (option: RegisteredOption) => () => void
  options: RegisteredOption[]
  visibleOptions: RegisteredOption[]
  matchesFilter: (label: string, value: string, keywords?: string[]) => boolean
  listboxId: string
}

const ComboboxContext = React.createContext<ComboboxContextValue | null>(null)

function useCombobox() {
  const context = React.useContext(ComboboxContext)
  if (!context) {
    throw new Error("useCombobox must be used within a <Combobox />")
  }
  return context
}

export interface ComboboxProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  open?: boolean
  onOpenChange?: (open: boolean) => void
  deselectable?: boolean
}

const Combobox = React.forwardRef<HTMLDivElement, ComboboxProps>(
  (
    {
      value: controlledValue,
      defaultValue = "",
      onValueChange,
      open: controlledOpen,
      onOpenChange,
      deselectable = true,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const [uncontrolledValue, setUncontrolledValue] =
      React.useState(defaultValue)
    const [uncontrolledOpen, setUncontrolledOpen] = React.useState(false)
    const [search, setSearch] = React.useState("")
    const [activeValue, setActiveValue] = React.useState<string | null>(null)
    const [options, setOptions] = React.useState<RegisteredOption[]>([])

    const containerRef = React.useRef<HTMLDivElement | null>(null)
    const listboxId = React.useId()

    const value =
      controlledValue !== undefined ? controlledValue : uncontrolledValue
    const open = controlledOpen !== undefined ? controlledOpen : uncontrolledOpen

    const setOpen = React.useCallback(
      (next: boolean) => {
        if (controlledOpen === undefined) {
          setUncontrolledOpen(next)
        }
        onOpenChange?.(next)
        if (!next) {
          setSearch("")
        }
      },
      [controlledOpen, onOpenChange]
    )

    const selectValue = React.useCallback(
      (nextVal: string) => {
        const resolved =
          deselectable && nextVal === value ? "" : nextVal
        if (controlledValue === undefined) {
          setUncontrolledValue(resolved)
        }
        onValueChange?.(resolved)
        setOpen(false)
      },
      [controlledValue, deselectable, onValueChange, setOpen, value]
    )

    const registerOption = React.useCallback((option: RegisteredOption) => {
      setOptions((prev) => {
        const filtered = prev.filter((o) => o.id !== option.id)
        return [...filtered, option]
      })
      return () => {
        setOptions((prev) => prev.filter((o) => o.id !== option.id))
      }
    }, [])

    const matchesFilter = React.useCallback(
      (label: string, optValue: string, keywords?: string[]) => {
        const q = search.trim().toLowerCase()
        if (!q) return true
        if (label.toLowerCase().includes(q)) return true
        if (optValue.toLowerCase().includes(q)) return true
        return Boolean(keywords?.some((k) => k.toLowerCase().includes(q)))
      },
      [search]
    )

    const visibleOptions = React.useMemo(
      () =>
        options.filter((o) => matchesFilter(o.label, o.value, o.keywords)),
      [matchesFilter, options]
    )

    // Close on outside click or Escape
    React.useEffect(() => {
      if (!open) return

      const handlePointerDown = (e: PointerEvent) => {
        if (
          containerRef.current &&
          !containerRef.current.contains(e.target as Node)
        ) {
          setOpen(false)
        }
      }

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          setOpen(false)
        }
      }

      document.addEventListener("pointerdown", handlePointerDown)
      document.addEventListener("keydown", handleKeyDown)
      return () => {
        document.removeEventListener("pointerdown", handlePointerDown)
        document.removeEventListener("keydown", handleKeyDown)
      }
    }, [open, setOpen])

    // Sync activeValue with visible enabled options
    React.useEffect(() => {
      if (!open) return
      const enabled = visibleOptions.filter((o) => !o.disabled)
      if (enabled.length === 0) {
        setActiveValue(null)
        return
      }
      if (!enabled.some((o) => o.value === activeValue)) {
        const selectedMatch = enabled.find((o) => o.value === value)
        setActiveValue(selectedMatch ? selectedMatch.value : enabled[0].value)
      }
    }, [activeValue, open, value, visibleOptions])

    const setRefs = React.useCallback(
      (node: HTMLDivElement | null) => {
        containerRef.current = node
        if (typeof ref === "function") ref(node)
        else if (ref) ref.current = node
      },
      [ref]
    )

    return (
      <ComboboxContext.Provider
        value={{
          open,
          setOpen,
          value,
          selectValue,
          search,
          setSearch,
          activeValue,
          setActiveValue,
          registerOption,
          options,
          visibleOptions,
          matchesFilter,
          listboxId,
        }}
      >
        <div
          ref={setRefs}
          className={cn("relative w-full", className)}
          {...props}
        >
          {children}
        </div>
      </ComboboxContext.Provider>
    )
  }
)
Combobox.displayName = "Combobox"

const ComboboxTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, children, onClick, ...props }, ref) => {
  const { open, setOpen, listboxId } = useCombobox()

  return (
    <button
      ref={ref}
      type="button"
      role="combobox"
      aria-expanded={open}
      aria-controls={listboxId}
      onClick={(e) => {
        onClick?.(e)
        if (!e.defaultPrevented) {
          setOpen(!open)
        }
      }}
      className={cn(
        "flex h-9 w-full items-center justify-between gap-2 rounded-md border border-input bg-background px-3 py-2 text-sm shadow-xs transition-colors hover:bg-accent/50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer",
        className
      )}
      {...props}
    >
      <span className="truncate">{children}</span>
      <ChevronsUpDown className="h-4 w-4 shrink-0 text-muted-foreground opacity-70" />
    </button>
  )
})
ComboboxTrigger.displayName = "ComboboxTrigger"

export interface ComboboxValueProps {
  placeholder?: string
  labels?: Record<string, string>
}

function ComboboxValue({
  placeholder = "Select an option...",
  labels,
}: ComboboxValueProps) {
  const { value, options } = useCombobox()
  if (!value) {
    return <span className="text-muted-foreground">{placeholder}</span>
  }
  const matched = options.find((o) => o.value === value)
  return <span>{labels?.[value] ?? matched?.label ?? value}</span>
}

const ComboboxContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children, onKeyDown, ...props }, ref) => {
  const { open, visibleOptions, activeValue, setActiveValue, selectValue } =
    useCombobox()

  if (!open) return null

  const enabled = visibleOptions.filter((o) => !o.disabled)

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(e)
    if (e.defaultPrevented || enabled.length === 0) return

    const idx = enabled.findIndex((o) => o.value === activeValue)
    if (e.key === "ArrowDown") {
      e.preventDefault()
      const next = idx < enabled.length - 1 ? idx + 1 : 0
      setActiveValue(enabled[next].value)
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      const prev = idx > 0 ? idx - 1 : enabled.length - 1
      setActiveValue(enabled[prev].value)
    } else if (e.key === "Enter" && activeValue) {
      e.preventDefault()
      selectValue(activeValue)
    }
  }

  return (
    <div
      ref={ref}
      onKeyDown={handleKeyDown}
      className={cn(
        "absolute left-0 top-full z-50 mt-1.5 w-full overflow-hidden rounded-xl border border-border bg-popover text-popover-foreground shadow-md animate-content-show",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
})
ComboboxContent.displayName = "ComboboxContent"

const ComboboxInput = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, placeholder = "Search...", ...props }, ref) => {
  const { search, setSearch } = useCombobox()

  return (
    <div className="flex items-center border-b border-border px-3">
      <Search className="mr-2 h-3.5 w-3.5 shrink-0 text-muted-foreground" />
      <input
        ref={ref}
        type="text"
        autoFocus
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder={placeholder}
        className={cn(
          "flex h-9 w-full bg-transparent py-2 text-sm outline-none placeholder:text-muted-foreground",
          className
        )}
        {...props}
      />
    </div>
  )
})
ComboboxInput.displayName = "ComboboxInput"

const ComboboxList = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const { listboxId } = useCombobox()
  return (
    <div
      ref={ref}
      id={listboxId}
      role="listbox"
      className={cn("max-h-60 overflow-y-auto p-1", className)}
      {...props}
    />
  )
})
ComboboxList.displayName = "ComboboxList"

const ComboboxEmpty = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children = "No results found.", ...props }, ref) => {
  const { visibleOptions } = useCombobox()
  if (visibleOptions.length > 0) return null

  return (
    <div
      ref={ref}
      className={cn("py-5 text-center text-xs text-muted-foreground", className)}
      {...props}
    >
      {children}
    </div>
  )
})
ComboboxEmpty.displayName = "ComboboxEmpty"

export interface ComboboxGroupProps
  extends React.HTMLAttributes<HTMLDivElement> {
  heading?: React.ReactNode
}

const ComboboxGroup = React.forwardRef<HTMLDivElement, ComboboxGroupProps>(
  ({ heading, className, children, ...props }, ref) => {
    const { matchesFilter } = useCombobox()

    const hasVisibleChild = React.Children.toArray(children).some((child) => {
      if (
        !React.isValidElement<{
          value?: string
          label?: string
          keywords?: string[]
          children?: React.ReactNode
        }>(child)
      ) {
        return true
      }
      if (child.props.value !== undefined) {
        const label =
          child.props.label ??
          (typeof child.props.children === "string"
            ? child.props.children
            : child.props.value)
        return matchesFilter(label, child.props.value, child.props.keywords)
      }
      return true
    })

    if (!hasVisibleChild) return null

    return (
      <div ref={ref} role="group" className={cn("py-1", className)} {...props}>
        {heading && (
          <div className="px-2 py-1 text-[11px] font-medium text-muted-foreground">
            {heading}
          </div>
        )}
        {children}
      </div>
    )
  }
)
ComboboxGroup.displayName = "ComboboxGroup"

export interface ComboboxItemProps
  extends React.HTMLAttributes<HTMLDivElement> {
  value: string
  label?: string
  keywords?: string[]
  disabled?: boolean
}

const ComboboxItem = React.forwardRef<HTMLDivElement, ComboboxItemProps>(
  (
    {
      value: itemValue,
      label: propLabel,
      keywords,
      disabled = false,
      className,
      children,
      onClick,
      onMouseEnter,
      ...props
    },
    ref
  ) => {
    const id = React.useId()
    const {
      value,
      selectValue,
      activeValue,
      setActiveValue,
      registerOption,
      matchesFilter,
    } = useCombobox()

    const resolvedLabel =
      propLabel ?? (typeof children === "string" ? children : itemValue)

    React.useEffect(() => {
      return registerOption({
        id,
        value: itemValue,
        label: resolvedLabel,
        keywords,
        disabled,
      })
    }, [disabled, id, itemValue, keywords, registerOption, resolvedLabel])

    if (!matchesFilter(resolvedLabel, itemValue, keywords)) return null

    const isSelected = value === itemValue
    const isActive = activeValue === itemValue

    return (
      <div
        ref={ref}
        role="option"
        aria-selected={isSelected}
        aria-disabled={disabled}
        data-selected={isSelected ? "true" : "false"}
        onClick={(e) => {
          onClick?.(e)
          if (!disabled && !e.defaultPrevented) {
            selectValue(itemValue)
          }
        }}
        onMouseEnter={(e) => {
          onMouseEnter?.(e)
          if (!disabled) {
            setActiveValue(itemValue)
          }
        }}
        className={cn(
          "relative flex cursor-pointer select-none items-center justify-between rounded-md px-2.5 py-1.5 text-sm outline-none transition-colors",
          isActive && "bg-accent text-accent-foreground",
          disabled && "pointer-events-none opacity-50",
          className
        )}
        {...props}
      >
        <span className="truncate">{children ?? resolvedLabel}</span>
        <Check
          className={cn(
            "h-4 w-4 shrink-0 transition-opacity",
            isSelected ? "opacity-100" : "opacity-0"
          )}
        />
      </div>
    )
  }
)
ComboboxItem.displayName = "ComboboxItem"

export {
  Combobox,
  ComboboxTrigger,
  ComboboxValue,
  ComboboxContent,
  ComboboxInput,
  ComboboxList,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxItem,
  useCombobox,
}
