import * as React from "react"
import { ArrowDown } from "lucide-react"
import { cn } from "@/lib/utils"

interface MessageScrollerContextValue {
  isAtBottom: boolean
  scrollToBottom: (behavior?: ScrollBehavior) => void
}

const MessageScrollerContext =
  React.createContext<MessageScrollerContextValue>({
    isAtBottom: true,
    scrollToBottom: () => {},
  })

function useMessageScroller() {
  return React.useContext(MessageScrollerContext)
}

export interface MessageScrollerProps
  extends React.HTMLAttributes<HTMLDivElement> {
  /** Distance from bottom in pixels considered "at bottom". Defaults to 48. */
  threshold?: number
  /** Automatically scroll to bottom when children change and user is near bottom. */
  autoScroll?: boolean
}

const MessageScroller = React.forwardRef<HTMLDivElement, MessageScrollerProps>(
  (
    {
      className,
      children,
      threshold = 48,
      autoScroll = true,
      ...props
    },
    ref
  ) => {
    const containerRef = React.useRef<HTMLDivElement | null>(null)
    const [isAtBottom, setIsAtBottom] = React.useState(true)

    const setRefs = React.useCallback(
      (node: HTMLDivElement | null) => {
        containerRef.current = node
        if (typeof ref === "function") ref(node)
        else if (ref) ref.current = node
      },
      [ref]
    )

    const checkIsAtBottom = React.useCallback(() => {
      const el = containerRef.current
      if (!el) return true
      return el.scrollHeight - el.scrollTop - el.clientHeight <= threshold
    }, [threshold])

    const scrollToBottom = React.useCallback((behavior: ScrollBehavior = "smooth") => {
      const el = containerRef.current
      if (!el) return
      el.scrollTo({ top: el.scrollHeight, behavior })
      setIsAtBottom(true)
    }, [])

    React.useEffect(() => {
      if (!autoScroll || !isAtBottom) return
      const el = containerRef.current
      if (!el) return
      el.scrollTop = el.scrollHeight
    }, [autoScroll, children, isAtBottom])

    return (
      <MessageScrollerContext.Provider value={{ isAtBottom, scrollToBottom }}>
        <div className={cn("relative flex flex-col overflow-hidden", className)}>
          <div
            ref={setRefs}
            data-slot="message-scroller"
            onScroll={() => setIsAtBottom(checkIsAtBottom())}
            className="flex-1 overflow-y-auto scroll-smooth"
            {...props}
          >
            {children}
          </div>
        </div>
      </MessageScrollerContext.Provider>
    )
  }
)
MessageScroller.displayName = "MessageScroller"

const MessageScrollerContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="message-scroller-content"
    className={cn("flex flex-col gap-4 p-4", className)}
    {...props}
  />
))
MessageScrollerContent.displayName = "MessageScrollerContent"

const MessageScrollerButton = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, children, onClick, ...props }, ref) => {
  const { isAtBottom, scrollToBottom } = useMessageScroller()

  if (isAtBottom) return null

  return (
    <button
      ref={ref}
      type="button"
      aria-label="Scroll to bottom"
      onClick={(e) => {
        onClick?.(e)
        scrollToBottom("smooth")
      }}
      className={cn(
        "absolute bottom-3 left-1/2 z-10 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-border bg-background/95 px-3 py-1.5 text-xs font-medium text-foreground shadow-md backdrop-blur-xs transition-all hover:bg-accent cursor-pointer",
        className
      )}
      {...props}
    >
      {children ?? (
        <>
          <ArrowDown className="h-3.5 w-3.5" />
          <span>Scroll to bottom</span>
        </>
      )}
    </button>
  )
})
MessageScrollerButton.displayName = "MessageScrollerButton"

export {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  useMessageScroller,
}
