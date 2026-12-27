import * as React from "react"
import { ArrowLeft, ArrowRight, ArrowUp, ArrowDown } from "lucide-react"
import { cn } from "@/lib/utils"

export interface CarouselOptions {
  loop?: boolean
  align?: "start" | "center"
}

export interface CarouselProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical"
  opts?: CarouselOptions
  autoPlay?: boolean | number
  onSlideChange?: (index: number) => void
}

interface CarouselContextValue {
  orientation: "horizontal" | "vertical"
  loop: boolean
  align: "start" | "center"
  viewportRef: React.RefObject<HTMLDivElement | null>
  selectedIndex: number
  slideCount: number
  canScrollPrev: boolean
  canScrollNext: boolean
  scrollPrev: () => void
  scrollNext: () => void
  scrollTo: (index: number) => void
  registerSlideCount: (count: number) => void
}

const CarouselContext = React.createContext<CarouselContextValue | null>(null)

function useCarousel() {
  const context = React.useContext(CarouselContext)
  if (!context) {
    throw new Error("useCarousel must be used within a <Carousel />")
  }
  return context
}

const Carousel = React.forwardRef<HTMLDivElement, CarouselProps>(
  (
    {
      orientation = "horizontal",
      opts,
      autoPlay = false,
      onSlideChange,
      className,
      children,
      onKeyDown,
      ...props
    },
    ref
  ) => {
    const loop = opts?.loop ?? false
    const align = opts?.align ?? "start"
    const viewportRef = React.useRef<HTMLDivElement | null>(null)

    const [selectedIndex, setSelectedIndex] = React.useState(0)
    const [slideCount, setSlideCount] = React.useState(0)
    const [canScrollPrev, setCanScrollPrev] = React.useState(false)
    const [canScrollNext, setCanScrollNext] = React.useState(false)

    const getSlides = React.useCallback(() => {
      const viewport = viewportRef.current
      if (!viewport) return [] as HTMLElement[]
      const track = viewport.firstElementChild as HTMLElement | null
      if (!track) return [] as HTMLElement[]
      return Array.from(track.children) as HTMLElement[]
    }, [])

    const updateScrollState = React.useCallback(() => {
      const viewport = viewportRef.current
      if (!viewport) return

      const slides = getSlides()
      if (slides.length === 0) {
        setCanScrollPrev(false)
        setCanScrollNext(false)
        return
      }

      const isHorizontal = orientation === "horizontal"
      const scrollPos = isHorizontal ? viewport.scrollLeft : viewport.scrollTop
      const viewportSize = isHorizontal ? viewport.clientWidth : viewport.clientHeight
      const scrollSize = isHorizontal ? viewport.scrollWidth : viewport.scrollHeight

      setCanScrollPrev(scrollPos > 2)
      setCanScrollNext(scrollPos + viewportSize < scrollSize - 2)

      // Determine closest slide index
      let closestIdx = 0
      let minDist = Infinity
      const viewportCenter = scrollPos + (align === "center" ? viewportSize / 2 : 0)

      slides.forEach((slide, idx) => {
        const slideStart = isHorizontal ? slide.offsetLeft : slide.offsetTop
        const slideSize = isHorizontal ? slide.offsetWidth : slide.offsetHeight
        const slidePoint = align === "center" ? slideStart + slideSize / 2 : slideStart
        const dist = Math.abs(slidePoint - viewportCenter)
        if (dist < minDist) {
          minDist = dist
          closestIdx = idx
        }
      })

      setSelectedIndex((prev) => {
        if (prev !== closestIdx) {
          onSlideChange?.(closestIdx)
        }
        return closestIdx
      })
    }, [align, getSlides, onSlideChange, orientation])

    const scrollTo = React.useCallback(
      (index: number) => {
        const viewport = viewportRef.current
        const slides = getSlides()
        if (!viewport || slides.length === 0) return

        const clamped = loop
          ? ((index % slides.length) + slides.length) % slides.length
          : Math.max(0, Math.min(index, slides.length - 1))

        const target = slides[clamped]
        if (!target) return

        const isHorizontal = orientation === "horizontal"
        const targetPos = isHorizontal ? target.offsetLeft : target.offsetTop
        const targetSize = isHorizontal ? target.offsetWidth : target.offsetHeight
        const viewportSize = isHorizontal ? viewport.clientWidth : viewport.clientHeight

        const offset =
          align === "center" ? targetPos - (viewportSize - targetSize) / 2 : targetPos

        viewport.scrollTo({
          left: isHorizontal ? Math.max(0, offset) : 0,
          top: isHorizontal ? 0 : Math.max(0, offset),
          behavior: "smooth",
        })
      },
      [align, getSlides, loop, orientation]
    )

    const scrollPrev = React.useCallback(() => {
      if (selectedIndex > 0) {
        scrollTo(selectedIndex - 1)
      } else if (loop && slideCount > 0) {
        scrollTo(slideCount - 1)
      }
    }, [loop, scrollTo, selectedIndex, slideCount])

    const scrollNext = React.useCallback(() => {
      if (selectedIndex < slideCount - 1) {
        scrollTo(selectedIndex + 1)
      } else if (loop && slideCount > 0) {
        scrollTo(0)
      }
    }, [loop, scrollTo, selectedIndex, slideCount])

    React.useEffect(() => {
      const viewport = viewportRef.current
      if (!viewport) return

      updateScrollState()
      const handleScroll = () => updateScrollState()
      viewport.addEventListener("scroll", handleScroll, { passive: true })

      const resizeObserver = new ResizeObserver(() => updateScrollState())
      resizeObserver.observe(viewport)

      return () => {
        viewport.removeEventListener("scroll", handleScroll)
        resizeObserver.disconnect()
      }
    }, [slideCount, updateScrollState])

    React.useEffect(() => {
      if (!autoPlay || slideCount <= 1) return
      const intervalMs = typeof autoPlay === "number" ? autoPlay : 4000
      const timer = window.setInterval(() => {
        if (selectedIndex < slideCount - 1) {
          scrollTo(selectedIndex + 1)
        } else {
          scrollTo(0)
        }
      }, intervalMs)
      return () => window.clearInterval(timer)
    }, [autoPlay, scrollTo, selectedIndex, slideCount])

    const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
      onKeyDown?.(event)
      if (event.defaultPrevented) return

      if (orientation === "horizontal") {
        if (event.key === "ArrowLeft") {
          event.preventDefault()
          scrollPrev()
        } else if (event.key === "ArrowRight") {
          event.preventDefault()
          scrollNext()
        }
      } else {
        if (event.key === "ArrowUp") {
          event.preventDefault()
          scrollPrev()
        } else if (event.key === "ArrowDown") {
          event.preventDefault()
          scrollNext()
        }
      }
    }

    return (
      <CarouselContext.Provider
        value={{
          orientation,
          loop,
          align,
          viewportRef,
          selectedIndex,
          slideCount,
          canScrollPrev: loop ? slideCount > 1 : canScrollPrev,
          canScrollNext: loop ? slideCount > 1 : canScrollNext,
          scrollPrev,
          scrollNext,
          scrollTo,
          registerSlideCount: setSlideCount,
        }}
      >
        <div
          ref={ref}
          role="region"
          aria-roledescription="carousel"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          className={cn(
            "relative focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring rounded-lg",
            className
          )}
          {...props}
        >
          {children}
        </div>
      </CarouselContext.Provider>
    )
  }
)
Carousel.displayName = "Carousel"

const CarouselContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => {
  const { orientation, viewportRef, registerSlideCount } = useCarousel()
  const count = React.Children.count(children)

  React.useEffect(() => {
    registerSlideCount(count)
  }, [count, registerSlideCount])

  return (
    <div
      ref={viewportRef}
      className={cn(
        "overflow-hidden rounded-lg",
        orientation === "horizontal"
          ? "overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          : "overflow-y-auto snap-y snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      )}
    >
      <div
        ref={ref}
        className={cn(
          "flex",
          orientation === "horizontal" ? "-ml-4 flex-row" : "-mt-4 flex-col",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </div>
  )
})
CarouselContent.displayName = "CarouselContent"

const CarouselItem = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const { orientation, align } = useCarousel()

  return (
    <div
      ref={ref}
      role="group"
      aria-roledescription="slide"
      className={cn(
        "min-w-0 shrink-0 grow-0 basis-full",
        align === "center" ? "snap-center" : "snap-start",
        orientation === "horizontal" ? "pl-4" : "pt-4",
        className
      )}
      {...props}
    />
  )
})
CarouselItem.displayName = "CarouselItem"

const CarouselPrevious = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, ...props }, ref) => {
  const { orientation, scrollPrev, canScrollPrev } = useCarousel()

  return (
    <button
      ref={ref}
      type="button"
      onClick={scrollPrev}
      disabled={!canScrollPrev}
      aria-label="Previous slide"
      className={cn(
        "absolute z-10 inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background/90 text-foreground shadow-sm backdrop-blur-xs transition-all hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40 cursor-pointer",
        orientation === "horizontal"
          ? "left-3 top-1/2 -translate-y-1/2"
          : "top-3 left-1/2 -translate-x-1/2",
        className
      )}
      {...props}
    >
      {orientation === "horizontal" ? (
        <ArrowLeft className="h-4 w-4" />
      ) : (
        <ArrowUp className="h-4 w-4" />
      )}
    </button>
  )
})
CarouselPrevious.displayName = "CarouselPrevious"

const CarouselNext = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, ...props }, ref) => {
  const { orientation, scrollNext, canScrollNext } = useCarousel()

  return (
    <button
      ref={ref}
      type="button"
      onClick={scrollNext}
      disabled={!canScrollNext}
      aria-label="Next slide"
      className={cn(
        "absolute z-10 inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background/90 text-foreground shadow-sm backdrop-blur-xs transition-all hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40 cursor-pointer",
        orientation === "horizontal"
          ? "right-3 top-1/2 -translate-y-1/2"
          : "bottom-3 left-1/2 -translate-x-1/2",
        className
      )}
      {...props}
    >
      {orientation === "horizontal" ? (
        <ArrowRight className="h-4 w-4" />
      ) : (
        <ArrowDown className="h-4 w-4" />
      )}
    </button>
  )
})
CarouselNext.displayName = "CarouselNext"

const CarouselDots = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const { slideCount, selectedIndex, scrollTo } = useCarousel()

  if (slideCount <= 1) return null

  return (
    <div
      ref={ref}
      role="tablist"
      aria-label="Slide pagination"
      className={cn("mt-3 flex items-center justify-center gap-1.5", className)}
      {...props}
    >
      {Array.from({ length: slideCount }).map((_, idx) => {
        const isActive = idx === selectedIndex
        return (
          <button
            key={idx}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-label={`Go to slide ${idx + 1}`}
            onClick={() => scrollTo(idx)}
            className={cn(
              "h-2 rounded-full transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
              isActive
                ? "w-6 bg-primary"
                : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/60"
            )}
          />
        )
      })}
    </div>
  )
})
CarouselDots.displayName = "CarouselDots"

export {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  CarouselDots,
  useCarousel,
}
