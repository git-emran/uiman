import * as React from "react"
import { createPortal } from "react-dom"
import { Check, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

interface SelectContextValue {
  open: boolean
  setOpen: (open: boolean) => void
  value?: string
  onSelectValue: (value: string, label?: React.ReactNode) => void
  selectedLabel: React.ReactNode | null
  setSelectedLabel: React.Dispatch<React.SetStateAction<React.ReactNode | null>>
  triggerRef: React.RefObject<HTMLButtonElement | null>
  contentRef: React.RefObject<HTMLDivElement | null>
  disabled?: boolean
}

const SelectContext = React.createContext<SelectContextValue | null>(null)

function useSelect() {
  const context = React.useContext(SelectContext)
  if (!context) {
    throw new Error("useSelect must be used within a <Select />")
  }
  return context
}

export interface SelectProps {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  disabled?: boolean
  children: React.ReactNode
}

function Select({
  value: controlledValue,
  defaultValue,
  onValueChange,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  disabled = false,
  children,
}: SelectProps) {
  const [uncontrolledValue, setUncontrolledValue] =
    React.useState(defaultValue)
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen)
  const [selectedLabel, setSelectedLabel] =
    React.useState<React.ReactNode | null>(null)

  const triggerRef = React.useRef<HTMLButtonElement | null>(null)
  const contentRef = React.useRef<HTMLDivElement | null>(null)

  const isValueControlled = controlledValue !== undefined
  const value = isValueControlled ? controlledValue : uncontrolledValue

  const isOpenControlled = controlledOpen !== undefined
  const open = isOpenControlled ? controlledOpen : uncontrolledOpen

  const setOpen = React.useCallback(
    (next: boolean) => {
      if (disabled && next) return
      if (!isOpenControlled) setUncontrolledOpen(next)
      onOpenChange?.(next)
    },
    [disabled, isOpenControlled, onOpenChange]
  )

  const onSelectValue = React.useCallback(
    (nextValue: string, label?: React.ReactNode) => {
      if (!isValueControlled) setUncontrolledValue(nextValue)
      if (label !== undefined) setSelectedLabel(label)
      onValueChange?.(nextValue)
      setOpen(false)
      triggerRef.current?.focus()
    },
    [isValueControlled, onValueChange, setOpen]
  )

  React.useEffect(() => {
    if (!open) return

    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as Node
      if (
        contentRef.current &&
        !contentRef.current.contains(target) &&
        triggerRef.current &&
        !triggerRef.current.contains(target)
      ) {
        setOpen(false)
      }
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault()
        setOpen(false)
        triggerRef.current?.focus()
      }
    }

    document.addEventListener("pointerdown", handlePointerDown)
    document.addEventListener("keydown", handleKeyDown)
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [open, setOpen])

  return (
    <SelectContext.Provider
      value={{
        open,
        setOpen,
        value,
        onSelectValue,
        selectedLabel,
        setSelectedLabel,
        triggerRef,
        contentRef,
        disabled,
      }}
    >
      {children}
    </SelectContext.Provider>
  )
}

const SelectTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, children, onClick, ...props }, ref) => {
  const { open, setOpen, triggerRef, disabled } = useSelect()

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
      role="combobox"
      aria-expanded={open}
      disabled={disabled || props.disabled}
      data-slot="select-trigger"
      onClick={(e) => {
        onClick?.(e)
        setOpen(!open)
      }}
      className={cn(
        "flex h-9 w-full items-center justify-between gap-2 rounded-md border border-input bg-background px-3 py-2 text-sm shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer",
        className
      )}
      {...props}
    >
      <span className="truncate">{children}</span>
      <ChevronDown className="h-4 w-4 shrink-0 opacity-60" />
    </button>
  )
})
SelectTrigger.displayName = "SelectTrigger"

function SelectValue({ placeholder }: { placeholder?: string }) {
  const { value, selectedLabel } = useSelect()
  if (!value) {
    return <span className="text-muted-foreground">{placeholder}</span>
  }
  return <span>{selectedLabel ?? value}</span>
}

const SelectContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { sideOffset?: number }
>(({ className, sideOffset = 6, style, children, ...props }, ref) => {
  const { open, triggerRef, contentRef } = useSelect()
  const [coords, setCoords] = React.useState({ x: 0, y: 0, width: 0 })

  React.useLayoutEffect(() => {
    if (!open || !triggerRef.current || !contentRef.current) return
    const triggerRect = triggerRef.current.getBoundingClientRect()
    const contentRect = contentRef.current.getBoundingClientRect()
    const pad = 8

    const clampedX = Math.max(
      pad,
      Math.min(triggerRect.left, window.innerWidth - contentRect.width - pad)
    )

    let rawY = triggerRect.bottom + sideOffset
    if (rawY + contentRect.height + pad > window.innerHeight) {
      const aboveY = triggerRect.top - contentRect.height - sideOffset
      if (aboveY >= pad) rawY = aboveY
    }

    setCoords({ x: clampedX, y: rawY, width: triggerRect.width })
  }, [contentRef, open, sideOffset, triggerRef])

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
      role="listbox"
      data-slot="select-content"
      style={{
        position: "fixed",
        left: coords.x,
        top: coords.y,
        minWidth: Math.max(coords.width, 160),
        ...style,
      }}
      className={cn(
        "z-50 max-h-64 overflow-y-auto rounded-lg border border-border bg-popover p-1 text-popover-foreground shadow-md animate-content-show",
        className
      )}
      {...props}
    >
      {children}
    </div>,
    document.body
  )
})
SelectContent.displayName = "SelectContent"

const SelectGroup = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} role="group" className={cn("p-0.5", className)} {...props} />
))
SelectGroup.displayName = "SelectGroup"

const SelectLabel = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "px-2 py-1.5 text-xs font-semibold text-muted-foreground",
      className
    )}
    {...props}
  />
))
SelectLabel.displayName = "SelectLabel"

export interface SelectItemProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "value"> {
  value: string
}

const SelectItem = React.forwardRef<HTMLButtonElement, SelectItemProps>(
  ({ className, value, children, disabled, onClick, ...props }, ref) => {
    const {
      value: selectedValue,
      onSelectValue,
      setSelectedLabel,
    } = useSelect()
    const isSelected = selectedValue === value

    React.useEffect(() => {
      if (isSelected) {
        setSelectedLabel(children)
      }
    }, [children, isSelected, setSelectedLabel])

    return (
      <button
        ref={ref}
        type="button"
        role="option"
        aria-selected={isSelected}
        disabled={disabled}
        onClick={(e) => {
          onClick?.(e)
          if (!disabled) {
            onSelectValue(value, children)
          }
        }}
        className={cn(
          "relative flex w-full cursor-pointer select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground disabled:pointer-events-none disabled:opacity-50",
          className
        )}
        {...props}
      >
        <span className="truncate">{children}</span>
        {isSelected && (
          <span className="absolute right-2 flex h-3.5 w-3.5 items-center justify-center">
            <Check className="h-4 w-4" />
          </span>
        )}
      </button>
    )
  }
)
SelectItem.displayName = "SelectItem"

const SelectSeparator = React.forwardRef<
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
SelectSeparator.displayName = "SelectSeparator"

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
}
