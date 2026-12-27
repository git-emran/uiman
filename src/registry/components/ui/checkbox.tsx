import * as React from "react"
import { Check, Minus } from "lucide-react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const checkboxVariants = cva(
  "peer inline-flex shrink-0 items-center justify-center rounded-[4px] border border-primary/40 bg-background shadow-xs transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer aria-invalid:border-destructive aria-invalid:ring-destructive/20",
  {
    variants: {
      size: {
        sm: "h-3.5 w-3.5",
        default: "h-4 w-4",
        lg: "h-5 w-5",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
)

export type CheckedState = boolean | "indeterminate"

export interface CheckboxProps
  extends Omit<
      React.ButtonHTMLAttributes<HTMLButtonElement>,
      "checked" | "defaultChecked" | "onChange"
    >,
    VariantProps<typeof checkboxVariants> {
  checked?: CheckedState
  defaultChecked?: boolean
  onCheckedChange?: (checked: boolean) => void
  name?: string
  value?: string
  required?: boolean
}

const Checkbox = React.forwardRef<HTMLButtonElement, CheckboxProps>(
  (
    {
      className,
      size,
      checked: controlledChecked,
      defaultChecked = false,
      onCheckedChange,
      disabled,
      name,
      value = "on",
      required,
      onClick,
      ...props
    },
    ref
  ) => {
    const [uncontrolledChecked, setUncontrolledChecked] =
      React.useState<CheckedState>(defaultChecked)

    const isControlled = controlledChecked !== undefined
    const currentChecked = isControlled ? controlledChecked : uncontrolledChecked
    const isChecked = currentChecked === true
    const isIndeterminate = currentChecked === "indeterminate"
    const isActive = isChecked || isIndeterminate

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
      onClick?.(event)
      if (event.defaultPrevented || disabled) return

      const nextChecked = isIndeterminate ? true : !isChecked
      if (!isControlled) {
        setUncontrolledChecked(nextChecked)
      }
      onCheckedChange?.(nextChecked)
    }

    const iconClass =
      size === "sm" ? "h-2.5 w-2.5" : size === "lg" ? "h-3.5 w-3.5" : "h-3 w-3"

    return (
      <>
        <button
          ref={ref}
          type="button"
          role="checkbox"
          aria-checked={isIndeterminate ? "mixed" : isChecked}
          aria-required={required}
          data-state={
            isIndeterminate
              ? "indeterminate"
              : isChecked
              ? "checked"
              : "unchecked"
          }
          disabled={disabled}
          onClick={handleClick}
          className={cn(
            checkboxVariants({ size }),
            isActive &&
              "border-primary bg-primary text-primary-foreground",
            className
          )}
          {...props}
        >
          {isIndeterminate ? (
            <Minus className={cn(iconClass, "stroke-[3]")} />
          ) : isChecked ? (
            <Check className={cn(iconClass, "stroke-[3]")} />
          ) : null}
        </button>
        {name && (
          <input
            type="checkbox"
            name={name}
            value={value}
            checked={isChecked}
            required={required}
            disabled={disabled}
            onChange={() => {}}
            tabIndex={-1}
            aria-hidden="true"
            className="sr-only"
          />
        )}
      </>
    )
  }
)
Checkbox.displayName = "Checkbox"

export { Checkbox, checkboxVariants }
