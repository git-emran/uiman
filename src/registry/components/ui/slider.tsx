import * as React from "react"
import { cn } from "@/lib/utils"

export interface SliderProps
  extends Omit<
    React.HTMLAttributes<HTMLDivElement>,
    "defaultValue" | "onChange"
  > {
  value?: number[]
  defaultValue?: number[]
  min?: number
  max?: number
  step?: number
  disabled?: boolean
  onValueChange?: (value: number[]) => void
}

const Slider = React.forwardRef<HTMLDivElement, SliderProps>(
  (
    {
      className,
      value: controlledValue,
      defaultValue = [50],
      min = 0,
      max = 100,
      step = 1,
      disabled = false,
      onValueChange,
      ...props
    },
    ref
  ) => {
    const [uncontrolledValue, setUncontrolledValue] =
      React.useState<number[]>(defaultValue)
    const isControlled = controlledValue !== undefined
    const values = isControlled ? controlledValue : uncontrolledValue
    const current = values[0] ?? min

    const trackRef = React.useRef<HTMLDivElement | null>(null)

    const clampAndStep = React.useCallback(
      (raw: number) => {
        const stepped = Math.round((raw - min) / step) * step + min
        return Math.min(max, Math.max(min, Number(stepped.toFixed(6))))
      },
      [max, min, step]
    )

    const updateFromClientX = React.useCallback(
      (clientX: number) => {
        const track = trackRef.current
        if (!track || disabled) return
        const rect = track.getBoundingClientRect()
        if (rect.width <= 0) return
        const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width))
        const nextVal = clampAndStep(min + ratio * (max - min))
        const next = [nextVal]
        if (!isControlled) setUncontrolledValue(next)
        onValueChange?.(next)
      },
      [clampAndStep, disabled, isControlled, max, min, onValueChange]
    )

    const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
      if (disabled) return
      e.preventDefault()
      updateFromClientX(e.clientX)

      const onMove = (ev: PointerEvent) => updateFromClientX(ev.clientX)
      const onUp = () => {
        document.removeEventListener("pointermove", onMove)
        document.removeEventListener("pointerup", onUp)
      }
      document.addEventListener("pointermove", onMove)
      document.addEventListener("pointerup", onUp)
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (disabled) return
      let nextVal = current
      if (e.key === "ArrowRight" || e.key === "ArrowUp") {
        nextVal = clampAndStep(current + step)
      } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
        nextVal = clampAndStep(current - step)
      } else if (e.key === "Home") {
        nextVal = min
      } else if (e.key === "End") {
        nextVal = max
      } else {
        return
      }
      e.preventDefault()
      const next = [nextVal]
      if (!isControlled) setUncontrolledValue(next)
      onValueChange?.(next)
    }

    const percentage = max > min ? ((current - min) / (max - min)) * 100 : 0

    return (
      <div
        ref={ref}
        data-slot="slider"
        data-disabled={disabled ? "true" : undefined}
        className={cn(
          "relative flex w-full touch-none select-none items-center py-2 data-[disabled=true]:opacity-50",
          className
        )}
        {...props}
      >
        <div
          ref={trackRef}
          onPointerDown={handlePointerDown}
          className="relative h-1.5 w-full grow cursor-pointer overflow-hidden rounded-full bg-primary/20"
        >
          <div
            data-slot="slider-range"
            style={{ width: `${percentage}%` }}
            className="absolute h-full bg-primary"
          />
        </div>
        <div
          role="slider"
          tabIndex={disabled ? -1 : 0}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={current}
          aria-disabled={disabled}
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
          style={{ left: `calc(${percentage}% - 8px)` }}
          className="absolute block h-4 w-4 cursor-pointer rounded-full border border-primary/50 bg-background shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      </div>
    )
  }
)
Slider.displayName = "Slider"

export { Slider }
