import * as React from "react"
import { cn } from "@/lib/utils"

export type DirectionValue = "ltr" | "rtl"

interface DirectionContextValue {
  dir: DirectionValue
  setDir?: (dir: DirectionValue) => void
}

const DirectionContext = React.createContext<DirectionContextValue>({
  dir: "ltr",
})

/**
 * Returns the active text direction (`"ltr"` or `"rtl"`) from the nearest
 * `<DirectionProvider>` or `<Direction>` ancestor.
 */
function useDirection(): DirectionValue {
  const context = React.useContext(DirectionContext)
  return context.dir
}

/**
 * Returns both the active direction and optional setter when controlled by
 * `<DirectionProvider>`.
 */
function useDirectionState(): DirectionContextValue {
  return React.useContext(DirectionContext)
}

export interface DirectionProviderProps
  extends React.HTMLAttributes<HTMLDivElement> {
  /** Initial or controlled reading direction. Defaults to `"ltr"`. */
  dir?: DirectionValue
  /** Uncontrolled initial direction when `dir` is not provided. */
  defaultDir?: DirectionValue
  /** Callback invoked when direction changes via context setter. */
  onDirChange?: (dir: DirectionValue) => void
  /** When true, renders only the context provider without a wrapper `<div>`. */
  asFragment?: boolean
}

const DirectionProvider = React.forwardRef<
  HTMLDivElement,
  DirectionProviderProps
>(
  (
    {
      dir: controlledDir,
      defaultDir = "ltr",
      onDirChange,
      asFragment = false,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const [uncontrolledDir, setUncontrolledDir] =
      React.useState<DirectionValue>(defaultDir)
    const isControlled = controlledDir !== undefined
    const dir = isControlled ? controlledDir : uncontrolledDir

    const setDir = React.useCallback(
      (nextDir: DirectionValue) => {
        if (!isControlled) {
          setUncontrolledDir(nextDir)
        }
        onDirChange?.(nextDir)
      },
      [isControlled, onDirChange]
    )

    const value = React.useMemo(() => ({ dir, setDir }), [dir, setDir])

    if (asFragment) {
      return (
        <DirectionContext.Provider value={value}>
          {children}
        </DirectionContext.Provider>
      )
    }

    return (
      <DirectionContext.Provider value={value}>
        <div
          ref={ref}
          dir={dir}
          data-dir={dir}
          className={cn(className)}
          {...props}
        >
          {children}
        </div>
      </DirectionContext.Provider>
    )
  }
)
DirectionProvider.displayName = "DirectionProvider"

const Direction = DirectionProvider

export { Direction, DirectionProvider, useDirection, useDirectionState }
