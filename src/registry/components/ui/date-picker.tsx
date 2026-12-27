import * as React from "react"
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, X } from "lucide-react"
import { cn } from "@/lib/utils"

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"]

function isSameDay(a?: Date | null, b?: Date | null): boolean {
  if (!a || !b) return false
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

function startOfDay(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate())
}

function formatDate(date: Date, locale = "en-US"): string {
  return new Intl.DateTimeFormat(locale, {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date)
}

function getMonthGrid(year: number, month: number): Array<{ date: Date; outside: boolean }> {
  const firstDay = new Date(year, month, 1)
  const startOffset = firstDay.getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const daysInPrevMonth = new Date(year, month, 0).getDate()

  const cells: Array<{ date: Date; outside: boolean }> = []

  for (let i = startOffset - 1; i >= 0; i--) {
    cells.push({
      date: new Date(year, month - 1, daysInPrevMonth - i),
      outside: true,
    })
  }

  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({
      date: new Date(year, month, d),
      outside: false,
    })
  }

  const remaining = 42 - cells.length
  for (let d = 1; d <= remaining; d++) {
    cells.push({
      date: new Date(year, month + 1, d),
      outside: true,
    })
  }

  return cells
}

export interface DateRange {
  from?: Date
  to?: Date
}

export interface DatePickerCalendarProps {
  mode?: "single" | "range"
  selected?: Date
  selectedRange?: DateRange
  onSelectDate?: (date: Date) => void
  onSelectRange?: (range: DateRange) => void
  minDate?: Date
  maxDate?: Date
  disabled?: (date: Date) => boolean
  locale?: string
  className?: string
}

function DatePickerCalendar({
  mode = "single",
  selected,
  selectedRange,
  onSelectDate,
  onSelectRange,
  minDate,
  maxDate,
  disabled,
  locale = "en-US",
  className,
}: DatePickerCalendarProps) {
  const initialDate =
    (mode === "single" ? selected : selectedRange?.from) ?? new Date()
  const [viewMonth, setViewMonth] = React.useState(
    () => new Date(initialDate.getFullYear(), initialDate.getMonth(), 1)
  )
  const [hoverDate, setHoverDate] = React.useState<Date | null>(null)

  const year = viewMonth.getFullYear()
  const month = viewMonth.getMonth()
  const cells = React.useMemo(() => getMonthGrid(year, month), [year, month])
  const today = React.useMemo(() => startOfDay(new Date()), [])

  const monthLabel = new Intl.DateTimeFormat(locale, {
    month: "long",
    year: "numeric",
  }).format(viewMonth)

  const isDateDisabled = (date: Date) => {
    const day = startOfDay(date)
    if (minDate && day < startOfDay(minDate)) return true
    if (maxDate && day > startOfDay(maxDate)) return true
    return disabled ? disabled(date) : false
  }

  const handleDayClick = (date: Date) => {
    if (isDateDisabled(date)) return
    if (mode === "single") {
      onSelectDate?.(date)
      return
    }

    const from = selectedRange?.from
    const to = selectedRange?.to
    if (!from || (from && to)) {
      onSelectRange?.({ from: date, to: undefined })
    } else if (startOfDay(date) < startOfDay(from)) {
      onSelectRange?.({ from: date, to: from })
    } else {
      onSelectRange?.({ from, to: date })
    }
  }

  return (
    <div className={cn("w-[280px] p-3 select-none", className)}>
      {/* Month Header */}
      <div className="mb-3 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setViewMonth(new Date(year, month - 1, 1))}
          aria-label="Previous month"
          className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border bg-background text-muted-foreground hover:bg-accent hover:text-foreground cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <span className="text-sm font-semibold text-foreground">
          {monthLabel}
        </span>
        <button
          type="button"
          onClick={() => setViewMonth(new Date(year, month + 1, 1))}
          aria-label="Next month"
          className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border bg-background text-muted-foreground hover:bg-accent hover:text-foreground cursor-pointer"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Weekday Labels */}
      <div className="mb-1 grid grid-cols-7 text-center">
        {WEEKDAYS.map((day) => (
          <div
            key={day}
            className="py-1 text-[11px] font-medium text-muted-foreground"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Days Grid */}
      <div role="grid" className="grid grid-cols-7 gap-y-0.5">
        {cells.map(({ date, outside }, idx) => {
          const dayDisabled = isDateDisabled(date)
          const isToday = isSameDay(date, today)
          const isSingleSelected =
            mode === "single" && isSameDay(date, selected)

          const rangeStart = selectedRange?.from
          const rangeEnd = selectedRange?.to ?? (rangeStart && hoverDate ? hoverDate : undefined)
          const normalizedStart =
            rangeStart && rangeEnd && startOfDay(rangeEnd) < startOfDay(rangeStart)
              ? rangeEnd
              : rangeStart
          const normalizedEnd =
            rangeStart && rangeEnd && startOfDay(rangeEnd) < startOfDay(rangeStart)
              ? rangeStart
              : rangeEnd

          const isRangeStart =
            mode === "range" && isSameDay(date, normalizedStart)
          const isRangeEnd = mode === "range" && isSameDay(date, normalizedEnd)
          const isInRange =
            mode === "range" &&
            normalizedStart &&
            normalizedEnd &&
            startOfDay(date) > startOfDay(normalizedStart) &&
            startOfDay(date) < startOfDay(normalizedEnd)

          const isEndpoint = isSingleSelected || isRangeStart || isRangeEnd

          return (
            <button
              key={idx}
              type="button"
              disabled={dayDisabled}
              onClick={() => handleDayClick(date)}
              onMouseEnter={() => mode === "range" && setHoverDate(date)}
              onMouseLeave={() => mode === "range" && setHoverDate(null)}
              aria-selected={isEndpoint}
              className={cn(
                "relative flex h-8 w-full items-center justify-center rounded-md text-xs transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-35",
                outside && !isEndpoint && "text-muted-foreground/50",
                !isEndpoint && !isInRange && "hover:bg-accent hover:text-accent-foreground",
                isToday && !isEndpoint && "font-semibold text-primary ring-1 ring-primary/30",
                isInRange && "rounded-none bg-primary/15 text-foreground",
                isEndpoint &&
                  "bg-primary text-primary-foreground font-medium hover:bg-primary/90"
              )}
            >
              {date.getDate()}
            </button>
          )
        })}
      </div>

      {/* Footer Quick Jump */}
      <div className="mt-3 flex items-center justify-between border-t border-border pt-2.5">
        <button
          type="button"
          onClick={() => {
            const now = new Date()
            setViewMonth(new Date(now.getFullYear(), now.getMonth(), 1))
            if (!isDateDisabled(now)) {
              handleDayClick(now)
            }
          }}
          className="text-xs font-medium text-primary hover:underline cursor-pointer"
        >
          Today
        </button>
        <span className="text-[11px] text-muted-foreground">
          {mode === "range" ? "Select start & end" : "Click a date"}
        </span>
      </div>
    </div>
  )
}

export interface DatePickerProps {
  value?: Date
  defaultValue?: Date
  onChange?: (date: Date | undefined) => void
  placeholder?: string
  minDate?: Date
  maxDate?: Date
  disabled?: (date: Date) => boolean
  clearable?: boolean
  locale?: string
  className?: string
}

function DatePicker({
  value: controlledValue,
  defaultValue,
  onChange,
  placeholder = "Pick a date",
  minDate,
  maxDate,
  disabled,
  clearable = true,
  locale = "en-US",
  className,
}: DatePickerProps) {
  const [uncontrolledValue, setUncontrolledValue] = React.useState<
    Date | undefined
  >(defaultValue)
  const [open, setOpen] = React.useState(false)
  const containerRef = React.useRef<HTMLDivElement | null>(null)

  const value =
    controlledValue !== undefined ? controlledValue : uncontrolledValue

  const setValue = (next: Date | undefined) => {
    if (controlledValue === undefined) {
      setUncontrolledValue(next)
    }
    onChange?.(next)
  }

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
      if (e.key === "Escape") setOpen(false)
    }
    document.addEventListener("pointerdown", handlePointerDown)
    document.addEventListener("keydown", handleKeyDown)
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [open])

  return (
    <div ref={containerRef} className={cn("relative inline-block w-full", className)}>
      <div className="relative flex items-center">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className={cn(
            "flex h-9 w-full items-center justify-start gap-2 rounded-md border border-input bg-background px-3 py-2 text-left text-sm shadow-xs transition-colors hover:bg-accent/50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring cursor-pointer",
            !value && "text-muted-foreground"
          )}
        >
          <CalendarIcon className="h-4 w-4 shrink-0 text-muted-foreground" />
          <span className="truncate flex-1">
            {value ? formatDate(value, locale) : placeholder}
          </span>
        </button>
        {clearable && value && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setValue(undefined)
            }}
            aria-label="Clear date"
            className="absolute right-2.5 rounded-sm p-0.5 text-muted-foreground hover:bg-accent hover:text-foreground cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {open && (
        <div className="absolute left-0 top-full z-50 mt-1.5 rounded-xl border border-border bg-popover text-popover-foreground shadow-md animate-content-show">
          <DatePickerCalendar
            mode="single"
            selected={value}
            minDate={minDate}
            maxDate={maxDate}
            disabled={disabled}
            locale={locale}
            onSelectDate={(date) => {
              setValue(date)
              setOpen(false)
            }}
          />
        </div>
      )}
    </div>
  )
}

export interface DateRangePickerProps {
  value?: DateRange
  defaultValue?: DateRange
  onChange?: (range: DateRange | undefined) => void
  placeholder?: string
  minDate?: Date
  maxDate?: Date
  disabled?: (date: Date) => boolean
  locale?: string
  className?: string
}

function DateRangePicker({
  value: controlledValue,
  defaultValue,
  onChange,
  placeholder = "Pick a date range",
  minDate,
  maxDate,
  disabled,
  locale = "en-US",
  className,
}: DateRangePickerProps) {
  const [uncontrolledValue, setUncontrolledValue] = React.useState<
    DateRange | undefined
  >(defaultValue)
  const [open, setOpen] = React.useState(false)
  const containerRef = React.useRef<HTMLDivElement | null>(null)

  const value =
    controlledValue !== undefined ? controlledValue : uncontrolledValue

  const setValue = (next: DateRange | undefined) => {
    if (controlledValue === undefined) {
      setUncontrolledValue(next)
    }
    onChange?.(next)
  }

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
      if (e.key === "Escape") setOpen(false)
    }
    document.addEventListener("pointerdown", handlePointerDown)
    document.addEventListener("keydown", handleKeyDown)
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [open])

  const displayLabel = React.useMemo(() => {
    if (!value?.from) return placeholder
    if (!value.to) return `${formatDate(value.from, locale)} – ...`
    return `${formatDate(value.from, locale)} – ${formatDate(value.to, locale)}`
  }, [locale, placeholder, value])

  return (
    <div ref={containerRef} className={cn("relative inline-block w-full", className)}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className={cn(
          "flex h-9 w-full items-center justify-start gap-2 rounded-md border border-input bg-background px-3 py-2 text-left text-sm shadow-xs transition-colors hover:bg-accent/50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring cursor-pointer",
          !value?.from && "text-muted-foreground"
        )}
      >
        <CalendarIcon className="h-4 w-4 shrink-0 text-muted-foreground" />
        <span className="truncate">{displayLabel}</span>
      </button>

      {open && (
        <div className="absolute left-0 top-full z-50 mt-1.5 rounded-xl border border-border bg-popover text-popover-foreground shadow-md animate-content-show">
          <DatePickerCalendar
            mode="range"
            selectedRange={value}
            minDate={minDate}
            maxDate={maxDate}
            disabled={disabled}
            locale={locale}
            onSelectRange={(range) => {
              setValue(range)
              if (range.from && range.to) {
                setOpen(false)
              }
            }}
          />
        </div>
      )}
    </div>
  )
}

export { DatePicker, DateRangePicker, DatePickerCalendar }
