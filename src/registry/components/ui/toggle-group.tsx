import * as React from "react"
import { cn } from "@/lib/utils"
import { toggleVariants } from "@/registry/components/ui/toggle"
import type { VariantProps } from "class-variance-authority"

type ToggleGroupType = "single" | "multiple"

interface ToggleGroupContextValue extends VariantProps<typeof toggleVariants> {
  type: ToggleGroupType
  value: string[]
  toggleItem: (itemValue: string) => void
  disabled?: boolean
}

const ToggleGroupContext = React.createContext<ToggleGroupContextValue | null>(
  null
)

function useToggleGroup() {
  const context = React.useContext(ToggleGroupContext)
  if (!context) {
    throw new Error("useToggleGroup must be used within a <ToggleGroup />")
  }
  return context
}

export interface ToggleGroupProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof toggleVariants> {
  type?: ToggleGroupType
  value?: string | string[]
  defaultValue?: string | string[]
  onValueChange?: (value: any) => void
  disabled?: boolean
}

function normalizeValue(val?: string | string[]): string[] {
  if (val === undefined) return []
  return Array.isArray(val) ? val : val ? [val] : []
}

const ToggleGroup = React.forwardRef<HTMLDivElement, ToggleGroupProps>(
  (
    {
      className,
      type = "single",
      variant = "default",
      size = "default",
      value: controlledValue,
      defaultValue,
      onValueChange,
      disabled = false,
      children,
      ...props
    },
    ref
  ) => {
    const [uncontrolledValue, setUncontrolledValue] = React.useState<string[]>(
      () => normalizeValue(defaultValue)
    )
    const isControlled = controlledValue !== undefined
    const value = isControlled
      ? normalizeValue(controlledValue)
      : uncontrolledValue

    const toggleItem = React.useCallback(
      (itemValue: string) => {
        if (disabled) return
        let next: string[]
        if (type === "single") {
          next = value.includes(itemValue) ? [] : [itemValue]
        } else {
          next = value.includes(itemValue)
            ? value.filter((v) => v !== itemValue)
            : [...value, itemValue]
        }
        if (!isControlled) setUncontrolledValue(next)
        onValueChange?.(type === "single" ? (next[0] ?? "") : next)
      },
      [disabled, isControlled, onValueChange, type, value]
    )

    return (
      <ToggleGroupContext.Provider
        value={{ type, value, toggleItem, variant, size, disabled }}
      >
        <div
          ref={ref}
          role="group"
          data-slot="toggle-group"
          data-variant={variant}
          className={cn(
            "inline-flex items-center gap-1 rounded-lg",
            variant === "outline" && "gap-0 -space-x-px",
            className
          )}
          {...props}
        >
          {children}
        </div>
      </ToggleGroupContext.Provider>
    )
  }
)
ToggleGroup.displayName = "ToggleGroup"

export interface ToggleGroupItemProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "value">,
    VariantProps<typeof toggleVariants> {
  value: string
}

const ToggleGroupItem = React.forwardRef<HTMLButtonElement, ToggleGroupItemProps>(
  ({ className, value, variant, size, disabled, onClick, ...props }, ref) => {
    const ctx = useToggleGroup()
    const isPressed = ctx.value.includes(value)
    const resolvedVariant = variant ?? ctx.variant
    const resolvedSize = size ?? ctx.size
    const isDisabled = ctx.disabled || disabled

    return (
      <button
        ref={ref}
        type="button"
        aria-pressed={isPressed}
        data-slot="toggle-group-item"
        data-state={isPressed ? "on" : "off"}
        disabled={isDisabled}
        onClick={(e) => {
          onClick?.(e)
          ctx.toggleItem(value)
        }}
        className={cn(
          toggleVariants({ variant: resolvedVariant, size: resolvedSize }),
          resolvedVariant === "outline" &&
            "rounded-none first:rounded-l-md last:rounded-r-md focus-visible:z-10",
          className
        )}
        {...props}
      />
    )
  }
)
ToggleGroupItem.displayName = "ToggleGroupItem"

export { ToggleGroup, ToggleGroupItem }
