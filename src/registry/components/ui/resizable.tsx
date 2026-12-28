import * as React from "react"
import { GripVertical } from "lucide-react"
import { cn } from "@/lib/utils"

export type ResizableDirection = "horizontal" | "vertical"

interface ResizableContextValue {
  direction: ResizableDirection
  sizes: number[]
  registerPanel: (index: number, defaultSize: number, minSize: number) => void
  startDrag: (handleIndex: number, clientPos: number) => void
}

const ResizableContext = React.createContext<ResizableContextValue | null>(null)

function useResizable() {
  const context = React.useContext(ResizableContext)
  if (!context) {
    throw new Error(
      "ResizablePanel and ResizableHandle must be used within a <ResizablePanelGroup />"
    )
  }
  return context
}

export interface ResizablePanelGroupProps
  extends React.HTMLAttributes<HTMLDivElement> {
  direction?: ResizableDirection
}

const ResizablePanelGroup = React.forwardRef<
  HTMLDivElement,
  ResizablePanelGroupProps
>(({ className, direction = "horizontal", children, ...props }, ref) => {
  const groupRef = React.useRef<HTMLDivElement | null>(null)
  const [sizes, setSizes] = React.useState<number[]>([])
  const minSizesRef = React.useRef<Record<number, number>>({})

  const setRefs = React.useCallback(
    (node: HTMLDivElement | null) => {
      groupRef.current = node
      if (typeof ref === "function") ref(node)
      else if (ref) ref.current = node
    },
    [ref]
  )

  const registerPanel = React.useCallback(
    (index: number, defaultSize: number, minSize: number) => {
      minSizesRef.current[index] = minSize
      setSizes((prev) => {
        if (prev[index] !== undefined) return prev
        const next = [...prev]
        next[index] = defaultSize
        return next
      })
    },
    []
  )

  const startDrag = React.useCallback(
    (handleIndex: number, startPos: number) => {
      const groupEl = groupRef.current
      if (!groupEl) return

      const rect = groupEl.getBoundingClientRect()
      const totalPx = direction === "horizontal" ? rect.width : rect.height
      if (totalPx <= 0) return

      const initialSizes = [...sizes]
      const leftIdx = handleIndex
      const rightIdx = handleIndex + 1
      const leftStart = initialSizes[leftIdx] ?? 50
      const rightStart = initialSizes[rightIdx] ?? 50
      const combined = leftStart + rightStart
      const leftMin = minSizesRef.current[leftIdx] ?? 15
      const rightMin = minSizesRef.current[rightIdx] ?? 15

      const handlePointerMove = (e: PointerEvent) => {
        const currentPos =
          direction === "horizontal" ? e.clientX : e.clientY
        const deltaPct = ((currentPos - startPos) / totalPx) * 100

        const nextLeft = Math.max(
          leftMin,
          Math.min(combined - rightMin, leftStart + deltaPct)
        )
        const nextRight = combined - nextLeft

        setSizes((prev) => {
          const next = [...prev]
          next[leftIdx] = nextLeft
          next[rightIdx] = nextRight
          return next
        })
      }

      const handlePointerUp = () => {
        document.removeEventListener("pointermove", handlePointerMove)
        document.removeEventListener("pointerup", handlePointerUp)
      }

      document.addEventListener("pointermove", handlePointerMove)
      document.addEventListener("pointerup", handlePointerUp)
    },
    [direction, sizes]
  )

  let panelIdx = 0
  let handleIdx = 0
  const enhancedChildren = React.Children.map(children, (child) => {
    if (!React.isValidElement<Record<string, unknown>>(child)) return child
    if (child.type === ResizablePanel) {
      const idx = panelIdx++
      return React.cloneElement(child, { _panelIndex: idx })
    }
    if (child.type === ResizableHandle) {
      const idx = handleIdx++
      return React.cloneElement(child, { _handleIndex: idx })
    }
    return child
  })

  return (
    <ResizableContext.Provider
      value={{ direction, sizes, registerPanel, startDrag }}
    >
      <div
        ref={setRefs}
        data-slot="resizable-panel-group"
        data-panel-group-direction={direction}
        className={cn(
          "flex h-full w-full overflow-hidden",
          direction === "vertical" ? "flex-col" : "flex-row",
          className
        )}
        {...props}
      >
        {enhancedChildren}
      </div>
    </ResizableContext.Provider>
  )
})
ResizablePanelGroup.displayName = "ResizablePanelGroup"

export interface ResizablePanelProps
  extends React.HTMLAttributes<HTMLDivElement> {
  defaultSize?: number
  minSize?: number
  _panelIndex?: number
}

const ResizablePanel = React.forwardRef<HTMLDivElement, ResizablePanelProps>(
  (
    {
      className,
      defaultSize = 50,
      minSize = 15,
      _panelIndex = 0,
      style,
      ...props
    },
    ref
  ) => {
    const { sizes, registerPanel } = useResizable()

    React.useEffect(() => {
      registerPanel(_panelIndex, defaultSize, minSize)
    }, [_panelIndex, defaultSize, minSize, registerPanel])

    const size = sizes[_panelIndex] ?? defaultSize

    return (
      <div
        ref={ref}
        data-slot="resizable-panel"
        style={{
          flexBasis: `${size}%`,
          flexGrow: 0,
          flexShrink: 0,
          ...style,
        }}
        className={cn("overflow-auto", className)}
        {...props}
      />
    )
  }
)
ResizablePanel.displayName = "ResizablePanel"

export interface ResizableHandleProps
  extends React.HTMLAttributes<HTMLDivElement> {
  withHandle?: boolean
  _handleIndex?: number
}

const ResizableHandle = React.forwardRef<HTMLDivElement, ResizableHandleProps>(
  ({ className, withHandle = false, _handleIndex = 0, ...props }, ref) => {
    const { direction, startDrag } = useResizable()

    return (
      <div
        ref={ref}
        role="separator"
        aria-orientation={direction === "horizontal" ? "vertical" : "horizontal"}
        data-slot="resizable-handle"
        onPointerDown={(e) => {
          e.preventDefault()
          startDrag(
            _handleIndex,
            direction === "horizontal" ? e.clientX : e.clientY
          )
        }}
        className={cn(
          "relative flex shrink-0 items-center justify-center bg-border select-none touch-none transition-colors hover:bg-primary/40",
          direction === "horizontal"
            ? "w-px cursor-col-resize after:absolute after:inset-y-0 after:left-1/2 after:w-2 after:-translate-x-1/2"
            : "h-px cursor-row-resize after:absolute after:inset-x-0 after:top-1/2 after:h-2 after:-translate-y-1/2",
          className
        )}
        {...props}
      >
        {withHandle && (
          <div
            className={cn(
              "z-10 flex h-6 w-3.5 items-center justify-center rounded-sm border border-border bg-background shadow-xs",
              direction === "vertical" && "rotate-90"
            )}
          >
            <GripVertical className="h-3 w-3 text-muted-foreground" />
          </div>
        )}
      </div>
    )
  }
)
ResizableHandle.displayName = "ResizableHandle"

export { ResizableHandle, ResizablePanel, ResizablePanelGroup }
