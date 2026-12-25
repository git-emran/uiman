import * as React from "react"
import { ArrowRight, Check, Copy, Terminal } from "lucide-react"
import { CardDemo } from "@/registry/examples/card-demo"
import { AlertDialogDemo } from "@/registry/examples/alert-dialog-demo"
import { AvatarDemo } from "@/registry/examples/avatar-demo"
import { BadgeDemo } from "@/registry/examples/badge-demo"
import { BreadcrumbDemo } from "@/registry/examples/breadcrumb-demo"
import { BubbleDemo } from "@/registry/examples/bubble-demo"
import { AttachmentDemo } from "@/registry/examples/attachment-demo"
import { AspectRatioDemo } from "@/registry/examples/aspect-ratio-demo"
import { cn } from "@/lib/utils"

interface HomeProps {
  setCurrentView: (view: string) => void
}

const SHOWCASE_ITEMS = [
  { id: "card", title: "Card", category: "Data Display", component: CardDemo },
  { id: "bubble", title: "Bubble", category: "Data Display", component: BubbleDemo },
  { id: "attachment", title: "Attachment", category: "Data Display", component: AttachmentDemo },
  { id: "avatar", title: "Avatar", category: "Data Display", component: AvatarDemo },
  { id: "badge", title: "Badge", category: "Data Display", component: BadgeDemo },
  { id: "breadcrumb", title: "Breadcrumb", category: "Navigation", component: BreadcrumbDemo },
  { id: "aspect-ratio", title: "Aspect Ratio", category: "Layout", component: AspectRatioDemo },
  { id: "alert-dialog", title: "Alert Dialog", category: "Overlay", component: AlertDialogDemo },
] as const

const CATEGORIES = ["All", "Data Display", "Navigation", "Layout", "Overlay"] as const

export function Home({ setCurrentView }: HomeProps) {
  const [copiedInit, setCopiedInit] = React.useState(false)
  const [activeCategory, setActiveCategory] = React.useState<string>("All")

  const handleCopyInit = () => {
    navigator.clipboard.writeText("npx uiman init")
    setCopiedInit(true)
    setTimeout(() => setCopiedInit(false), 2000)
  }

  const visibleItems = React.useMemo(() => {
    if (activeCategory === "All") return SHOWCASE_ITEMS
    return SHOWCASE_ITEMS.filter((item) => item.category === activeCategory)
  }, [activeCategory])

  return (
    <div className="container mx-auto max-w-screen-2xl px-4 sm:px-8 pb-16">
      {/* Editorial Hero Section */}
      <section className="mx-auto flex max-w-4xl flex-col items-center gap-4 py-12 text-center md:py-20">
        <button
          type="button"
          onClick={() => setCurrentView("bubble")}
          className="inline-flex items-center gap-2 rounded-lg bg-muted px-3 py-1 text-xs font-medium text-foreground transition-colors hover:bg-muted/80 cursor-pointer"
        >
          <span>New components: Aspect Ratio, Attachment, Avatar, Breadcrumb & Bubble</span>
          <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
        </button>

        <h1 className="text-3xl font-bold leading-tight tracking-tighter md:text-5xl lg:text-6xl lg:leading-[1.08]">
          Build your component library.
        </h1>

        <p className="max-w-[680px] text-base text-muted-foreground sm:text-lg leading-relaxed">
          A set of beautifully-designed, accessible components and a code
          distribution platform. Open Source. Copy and paste into your apps.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => setCurrentView("docs")}
            className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground shadow-xs transition-colors hover:bg-primary/90 cursor-pointer"
          >
            Get Started
          </button>
          <button
            type="button"
            onClick={() => setCurrentView("card")}
            className="inline-flex h-9 items-center justify-center rounded-md border border-input bg-background px-4 text-sm font-medium shadow-xs transition-colors hover:bg-accent hover:text-accent-foreground cursor-pointer"
          >
            Browse Components
          </button>
        </div>

        {/* Minimal CLI Init Strip */}
        <div className="mt-2 inline-flex items-center gap-3 rounded-md border border-border bg-muted/40 px-3 py-1.5 font-mono text-xs text-muted-foreground">
          <Terminal className="h-3.5 w-3.5" />
          <span className="text-foreground">npx uiman init</span>
          <button
            type="button"
            onClick={handleCopyInit}
            className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[11px] hover:bg-background hover:text-foreground transition-colors cursor-pointer"
            aria-label="Copy init command"
          >
            {copiedInit ? (
              <Check className="h-3 w-3 text-emerald-500" />
            ) : (
              <Copy className="h-3 w-3" />
            )}
          </button>
        </div>
      </section>

      {/* Component Examples Showcase */}
      <section className="flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-3">
          <div className="flex items-center gap-1 overflow-x-auto">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "rounded-md px-3 py-1.5 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer",
                  activeCategory === category
                    ? "bg-muted text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {category}
              </button>
            ))}
          </div>

          <span className="text-xs text-muted-foreground">
            {visibleItems.length} component{visibleItems.length === 1 ? "" : "s"}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {visibleItems.map((item) => {
            const Demo = item.component
            return (
              <div
                key={item.id}
                className="flex flex-col overflow-hidden rounded-xl border border-border/80 bg-card transition-colors hover:border-border"
              >
                <div className="flex items-center justify-between border-b border-border/60 px-5 py-3">
                  <div className="flex items-center gap-2.5">
                    <span className="text-sm font-semibold tracking-tight">
                      {item.title}
                    </span>
                    <span className="rounded-md bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                      {item.category}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCurrentView(item.id)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                  >
                    Code
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
                <div className="flex min-h-[280px] flex-1 items-center justify-center bg-background/40 p-6">
                  <Demo />
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
