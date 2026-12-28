import * as React from "react"
import { Minus } from "lucide-react"
import { cn } from "@/lib/utils"

interface InputOTPContextValue {
  value: string
  maxLength: number
  isFocused: boolean
  activeIndex: number
  disabled?: boolean
  focusInput: () => void
}

const InputOTPContext = React.createContext<InputOTPContextValue | null>(null)

function useInputOTP() {
  const context = React.useContext(InputOTPContext)
  if (!context) {
    throw new Error("useInputOTP must be used within an <InputOTP />")
  }
  return context
}

export interface InputOTPProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  maxLength: number
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  onComplete?: (value: string) => void
  pattern?: RegExp
  disabled?: boolean
  containerClassName?: string
}

const InputOTP = React.forwardRef<HTMLInputElement, InputOTPProps>(
  (
    {
      maxLength,
      value: controlledValue,
      defaultValue = "",
      onChange,
      onComplete,
      pattern = /^[a-zA-Z0-9]*$/,
      disabled = false,
      className,
      containerClassName,
      children,
      ...props
    },
    ref
  ) => {
    const [uncontrolledValue, setUncontrolledValue] =
      React.useState(defaultValue)
    const [isFocused, setIsFocused] = React.useState(false)
    const inputRef = React.useRef<HTMLInputElement | null>(null)

    const isControlled = controlledValue !== undefined
    const value = (isControlled ? controlledValue : uncontrolledValue).slice(
      0,
      maxLength
    )

    const activeIndex = Math.min(value.length, maxLength - 1)

    const setRefs = React.useCallback(
      (node: HTMLInputElement | null) => {
        inputRef.current = node
        if (typeof ref === "function") ref(node)
        else if (ref) ref.current = node
      },
      [ref]
    )

    const focusInput = React.useCallback(() => {
      if (!disabled) {
        inputRef.current?.focus()
      }
    }, [disabled])

    const updateValue = React.useCallback(
      (raw: string) => {
        const filtered = raw
          .split("")
          .filter((ch) => pattern.test(ch))
          .join("")
          .slice(0, maxLength)

        if (!isControlled) {
          setUncontrolledValue(filtered)
        }
        onChange?.(filtered)
        if (filtered.length === maxLength) {
          onComplete?.(filtered)
        }
      },
      [isControlled, maxLength, onChange, onComplete, pattern]
    )

    return (
      <InputOTPContext.Provider
        value={{
          value,
          maxLength,
          isFocused,
          activeIndex,
          disabled,
          focusInput,
        }}
      >
        <div
          data-slot="input-otp"
          onClick={focusInput}
          className={cn(
            "relative flex items-center gap-2 select-none",
            disabled && "cursor-not-allowed opacity-50",
            containerClassName
          )}
          {...props}
        >
          <input
            ref={setRefs}
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={maxLength}
            disabled={disabled}
            value={value}
            onChange={(e) => updateValue(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            aria-label="One-time password"
            className="sr-only"
          />
          <div className={cn("flex items-center gap-2", className)}>
            {children}
          </div>
        </div>
      </InputOTPContext.Provider>
    )
  }
)
InputOTP.displayName = "InputOTP"

const InputOTPGroup = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="input-otp-group"
    className={cn("flex items-center", className)}
    {...props}
  />
))
InputOTPGroup.displayName = "InputOTPGroup"

export interface InputOTPSlotProps
  extends React.HTMLAttributes<HTMLDivElement> {
  index: number
}

const InputOTPSlot = React.forwardRef<HTMLDivElement, InputOTPSlotProps>(
  ({ index, className, ...props }, ref) => {
    const { value, isFocused, activeIndex, focusInput } = useInputOTP()
    const char = value[index] ?? ""
    const isActive = isFocused && activeIndex === index
    const hasFakeCaret = isActive && !char

    return (
      <div
        ref={ref}
        data-slot="input-otp-slot"
        data-active={isActive ? "true" : undefined}
        onClick={focusInput}
        className={cn(
          "relative flex h-10 w-10 cursor-text items-center justify-center border-y border-r border-input bg-background text-sm font-medium shadow-xs transition-all first:rounded-l-md first:border-l last:rounded-r-md",
          isActive && "z-10 border-ring ring-1 ring-ring",
          className
        )}
        {...props}
      >
        {char}
        {hasFakeCaret && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="h-4 w-px animate-pulse bg-foreground" />
          </div>
        )}
      </div>
    )
  }
)
InputOTPSlot.displayName = "InputOTPSlot"

const InputOTPSeparator = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => (
  <div
    ref={ref}
    role="separator"
    data-slot="input-otp-separator"
    className={cn("flex items-center text-muted-foreground", className)}
    {...props}
  >
    {children ?? <Minus className="h-4 w-4" />}
  </div>
))
InputOTPSeparator.displayName = "InputOTPSeparator"

export { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot }
