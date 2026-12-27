import * as React from "react"
import {
  Carousel,
  CarouselContent,
  CarouselDots,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/registry/components/ui/carousel"
import { Layers, Sparkles, Zap, Shield, Palette } from "lucide-react"

const featuredSlides = [
  {
    title: "Composable Architecture",
    description: "Build accessible interfaces with clean, unstyled-first primitives.",
    badge: "01",
    icon: Layers,
  },
  {
    title: "Design Token Ready",
    description: "Semantic CSS variables adapt seamlessly between light and dark modes.",
    badge: "02",
    icon: Palette,
  },
  {
    title: "Zero Bloat",
    description: "Lightweight components with minimal runtime dependencies.",
    badge: "03",
    icon: Zap,
  },
  {
    title: "Keyboard Accessible",
    description: "Navigate slides effortlessly with Arrow keys or dot indicators.",
    badge: "04",
    icon: Shield,
  },
]

export function CarouselDemo() {
  const [activeSlide, setActiveSlide] = React.useState(0)

  return (
    <div className="flex flex-col gap-8 p-4 w-full max-w-2xl mx-auto">
      {/* Single-slide Carousel with Dots */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Featured Highlights</span>
          <span>
            Slide {activeSlide + 1} of {featuredSlides.length}
          </span>
        </div>
        <Carousel opts={{ loop: true }} onSlideChange={setActiveSlide}>
          <CarouselContent>
            {featuredSlides.map((slide) => {
              const Icon = slide.icon
              return (
                <CarouselItem key={slide.badge}>
                  <div className="flex flex-col justify-between rounded-xl border border-border bg-card p-6 h-44 shadow-xs">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="text-xs font-mono text-muted-foreground">
                        {slide.badge}
                      </span>
                    </div>
                    <div>
                      <h4 className="text-base font-semibold text-foreground">
                        {slide.title}
                      </h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        {slide.description}
                      </p>
                    </div>
                  </div>
                </CarouselItem>
              )
            })}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
          <CarouselDots />
        </Carousel>
      </div>

      {/* Multi-item Responsive Carousel */}
      <div className="space-y-2">
        <span className="text-xs text-muted-foreground flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5" />
          Multi-column Responsive Track
        </span>
        <Carousel opts={{ align: "start" }}>
          <CarouselContent>
            {[1, 2, 3, 4, 5, 6].map((num) => (
              <CarouselItem key={num} className="basis-1/2 sm:basis-1/3">
                <div className="flex aspect-square items-center justify-center rounded-xl border border-border bg-muted/40 p-4">
                  <span className="text-2xl font-bold text-foreground">
                    {num}
                  </span>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-2" />
          <CarouselNext className="right-2" />
        </Carousel>
      </div>
    </div>
  )
}
