import * as React from "react"
import { createPortal } from "react-dom"
import { cva, type VariantProps } from "class-variance-authority"
import { AlertCircle, CheckCircle2, Info, X, AlertTriangle } from "lucide-react"
import { cn } from "@/lib/utils"

export type ToastVariant = "default" | "success" | "warning" | "destructive"

export interface ToastItem {
  id: string
  title?: React.ReactNode
  description?: React.ReactNode
  variant?: ToastVariant
  duration?: number
  action?: React.ReactNode
}

type ToastListener = (toasts: ToastItem[]) => void

let toastMemory: ToastItem[] = []
const listeners = new Set<ToastListener>()

function notify() {
  for (const listener of listeners) {
    listener([...toastMemory])
  }
}

function dismissToast(id?: string) {
  toastMemory = id ? toastMemory.filter((t) => t.id !== id) : []
  notify()
}

function toast({
  duration = 4000,
  variant = "default",
  ...props
}: Omit<ToastItem, "id">) {
  const id = Math.random().toString(36).slice(2, 10)
  const item: ToastItem = { id, variant, duration, ...props }
  toastMemory = [...toastMemory, item]
  notify()

  if (duration > 0 && typeof window !== "undefined") {
    window.setTimeout(() => dismissToast(id), duration)
  }

  return {
    id,
    dismiss: () => dismissToast(id),
  }
}

function useToast() {
  const [toasts, setToasts] = React.useState<ToastItem[]>(toastMemory)

  React.useEffect(() => {
    listeners.add(setToasts)
    return () => {
      listeners.delete(setToasts)
    }
  }, [])

  return {
    toasts,
    toast,
    dismiss: dismissToast,
  }
}

const toastVariants = cva(
  "pointer-events-auto relative flex w-full items-start gap-3 overflow-hidden rounded-xl border p-4 pr-8 shadow-lg transition-all animate-content-show",
  {
    variants: {
      variant: {
        default: "border-border bg-background text-foreground",
        success:
          "border-emerald-500/30 bg-background text-foreground [&>[data-slot=toast-icon]]:text-emerald-600",
        warning:
          "border-amber-500/30 bg-background text-foreground [&>[data-slot=toast-icon]]:text-amber-600",
        destructive:
          "border-destructive/40 bg-destructive text-destructive-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface ToastProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof toastVariants> {
  onDismiss?: () => void
}

const variantIcons: Record<ToastVariant, React.ReactNode> = {
  default: <Info className="h-4 w-4" />,
  success: <CheckCircle2 className="h-4 w-4" />,
  warning: <AlertTriangle className="h-4 w-4" />,
  destructive: <AlertCircle className="h-4 w-4" />,
}

const Toast = React.forwardRef<HTMLDivElement, ToastProps>(
  ({ className, variant = "default", onDismiss, children, ...props }, ref) => (
    <div
      ref={ref}
      role="status"
      data-slot="toast"
      className={cn(toastVariants({ variant }), className)}
      {...props}
    >
      <span data-slot="toast-icon" className="mt-0.5 shrink-0">
        {variantIcons[variant ?? "default"]}
      </span>
      <div className="flex flex-1 flex-col gap-1">{children}</div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="absolute right-2.5 top-2.5 rounded-sm p-1 opacity-70 transition-opacity hover:opacity-100 cursor-pointer"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  )
)
Toast.displayName = "Toast"

const ToastTitle = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("text-sm font-semibold leading-none", className)}
    {...props}
  />
))
ToastTitle.displayName = "ToastTitle"

const ToastDescription = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("text-xs opacity-85", className)}
    {...props}
  />
))
ToastDescription.displayName = "ToastDescription"

function Toaster() {
  const { toasts, dismiss } = useToast()

  if (typeof document === "undefined" || toasts.length === 0) return null

  return createPortal(
    <div
      aria-live="polite"
      className="pointer-events-none fixed right-4 bottom-4 z-[100] flex w-full max-w-sm flex-col gap-2"
    >
      {toasts.map((item) => (
        <Toast
          key={item.id}
          variant={item.variant}
          onDismiss={() => dismiss(item.id)}
        >
          {item.title && <ToastTitle>{item.title}</ToastTitle>}
          {item.description && (
            <ToastDescription>{item.description}</ToastDescription>
          )}
          {item.action && <div className="mt-1">{item.action}</div>}
        </Toast>
      ))}
    </div>,
    document.body
  )
}

export { Toast, ToastDescription, ToastTitle, Toaster, toast, useToast }
