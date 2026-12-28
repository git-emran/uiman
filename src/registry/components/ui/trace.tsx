import * as React from "react"
import {
  CheckCircle2,
  ChevronRight,
  CircleDot,
  Clock,
  XCircle,
} from "lucide-react"
import { cn } from "@/lib/utils"

export type TraceStepStatus = "pending" | "running" | "success" | "error"

const Trace = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="trace"
    className={cn(
      "flex w-full flex-col rounded-xl border border-border bg-card text-card-foreground shadow-xs",
      className
    )}
    {...props}
  />
))
Trace.displayName = "Trace"

const TraceHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="trace-header"
    className={cn(
      "flex items-center justify-between gap-2 border-b border-border px-4 py-3",
      className
    )}
    {...props}
  />
))
TraceHeader.displayName = "TraceHeader"

const TraceTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    data-slot="trace-title"
    className={cn("text-sm font-semibold tracking-tight", className)}
    {...props}
  />
))
TraceTitle.displayName = "TraceTitle"

const TraceSummary = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(({ className, ...props }, ref) => (
  <span
    ref={ref}
    data-slot="trace-summary"
    className={cn("text-xs text-muted-foreground tabular-nums", className)}
    {...props}
  />
))
TraceSummary.displayName = "TraceSummary"

const TraceList = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="trace-list"
    className={cn("flex flex-col divide-y divide-border", className)}
    {...props}
  />
))
TraceList.displayName = "TraceList"

interface TraceStepContextValue {
  open: boolean
  setOpen: (open: boolean) => void
  status: TraceStepStatus
}

const TraceStepContext = React.createContext<TraceStepContextValue | null>(null)

function useTraceStep() {
  const context = React.useContext(TraceStepContext)
  if (!context) {
    throw new Error("TraceStep subcomponents must be used within <TraceStep />")
  }
  return context
}

export interface TraceStepProps extends React.HTMLAttributes<HTMLDivElement> {
  defaultOpen?: boolean
  status?: TraceStepStatus
}

const TraceStep = React.forwardRef<HTMLDivElement, TraceStepProps>(
  ({ className, defaultOpen = false, status = "success", children, ...props }, ref) => {
    const [open, setOpen] = React.useState(defaultOpen)
    return (
      <TraceStepContext.Provider value={{ open, setOpen, status }}>
        <div
          ref={ref}
          data-slot="trace-step"
          data-status={status}
          className={cn("flex flex-col", className)}
          {...props}
        >
          {children}
        </div>
      </TraceStepContext.Provider>
    )
  }
)
TraceStep.displayName = "TraceStep"

const statusIcons: Record<TraceStepStatus, React.ReactNode> = {
  pending: <Clock className="h-3.5 w-3.5 text-muted-foreground" />,
  running: <CircleDot className="h-3.5 w-3.5 animate-pulse text-amber-500" />,
  success: <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />,
  error: <XCircle className="h-3.5 w-3.5 text-destructive" />,
}

const TraceStepTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & { duration?: string }
>(({ className, duration, children, onClick, ...props }, ref) => {
  const { open, setOpen, status } = useTraceStep()

  return (
    <button
      ref={ref}
      type="button"
      aria-expanded={open}
      onClick={(e) => {
        onClick?.(e)
        setOpen(!open)
      }}
      className={cn(
        "flex w-full cursor-pointer items-center gap-2.5 px-4 py-2.5 text-left text-sm transition-colors hover:bg-muted/40",
        className
      )}
      {...props}
    >
      <ChevronRight
        className={cn(
          "h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform",
          open && "rotate-90"
        )}
      />
      <span className="shrink-0">{statusIcons[status]}</span>
      <span className="flex-1 truncate font-medium text-foreground">
        {children}
      </span>
      {duration && (
        <span className="text-xs tabular-nums text-muted-foreground">
          {duration}
        </span>
      )}
    </button>
  )
})
TraceStepTrigger.displayName = "TraceStepTrigger"

const TraceStepContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => {
  const { open } = useTraceStep()
  if (!open) return null

  return (
    <div
      ref={ref}
      data-slot="trace-step-content"
      className={cn(
        "border-t border-border/60 bg-muted/20 px-4 py-2.5 pl-10 text-xs text-muted-foreground",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
})
TraceStepContent.displayName = "TraceStepContent"

export {
  Trace,
  TraceHeader,
  TraceList,
  TraceStep,
  TraceStepContent,
  TraceStepTrigger,
  TraceSummary,
  TraceTitle,
}
