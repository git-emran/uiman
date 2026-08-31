import { ArrowRight, Code2, Sparkles, Terminal, Zap, Shield, Layers, Copy, Check } from "lucide-react"
import { useState } from "react"
import { CardDemo } from "@/registry/examples/card-demo"
import { AlertDialogDemo } from "@/registry/examples/alert-dialog-demo"

interface HomeProps {
  setCurrentView: (view: string) => void
}

export function Home({ setCurrentView }: HomeProps) {
  const [copiedInit, setCopiedInit] = useState(false)

  const handleCopyInit = () => {
    navigator.clipboard.writeText("npx uiman init")
    setCopiedInit(true)
    setTimeout(() => setCopiedInit(false), 2000)
  }

  return (
    <div className="flex flex-col gap-16 pb-20 overflow-x-hidden">
      {/* Background Decorative Grids & Glow */}
      <div className="absolute inset-0 -z-10 h-[600px] w-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      {/* Hero Section */}
      <section className="relative pt-12 pb-8 md:pt-24 md:pb-20 text-center">
        <div className="container mx-auto px-4 max-w-4xl flex flex-col items-center gap-6">
          
          {/* Animated Pill Badge */}
          <div
            onClick={() => setCurrentView("alert-dialog")}
            className="group inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-medium text-primary shadow-xs transition-all duration-300 hover:border-primary/40 hover:bg-primary/10 hover:shadow-md cursor-pointer select-none"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-500 animate-pulse" />
            <span>Introducing <strong>UIMAN Component Registry v1.0</strong></span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </div>

          {/* Main Title with Gradient Glow */}
          <h1 className="text-4xl font-black tracking-tight sm:text-6xl md:text-7xl lg:text-7xl max-w-4xl leading-[1.1] text-foreground">
            Build your UI library. <br />
            <span className="bg-gradient-to-r from-violet-600 via-indigo-500 to-sky-400 dark:from-violet-400 dark:via-sky-300 dark:to-teal-300 bg-clip-text text-transparent">
              The code belongs to you.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed font-normal">
            Beautifully crafted, accessible UI primitives copy-pasteable directly into your React codebase. Zero npm dependency lock-in, customizable styling with Tailwind CSS.
          </p>

          {/* Action Bar */}
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-4 w-full sm:w-auto">
            {/* Quick Install Pill */}
            <div className="flex w-full sm:w-auto items-center justify-between gap-3 rounded-xl border border-border/80 bg-card/90 px-4 py-3 font-mono text-xs sm:text-sm shadow-md backdrop-blur-md transition-all hover:border-border">
              <div className="flex items-center gap-2.5">
                <Terminal className="h-4 w-4 text-primary shrink-0" />
                <span className="text-muted-foreground select-none">$</span>
                <span className="font-semibold text-foreground">npx uiman init</span>
              </div>
              <button
                onClick={handleCopyInit}
                className="inline-flex items-center gap-1 rounded-md bg-muted px-2.5 py-1 text-xs font-medium hover:bg-muted/80 transition-colors cursor-pointer"
              >
                {copiedInit ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    <span className="text-emerald-500">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-muted-foreground" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* CTA Button */}
            <button
              onClick={() => setCurrentView("card")}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all duration-200 hover:bg-primary/90 hover:shadow-xl hover:scale-[1.02] cursor-pointer"
            >
              Browse Components
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

        </div>
      </section>

      {/* Feature Highlights Grid */}
      <section className="container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="group relative flex flex-col gap-3 rounded-2xl border border-border/70 bg-card/60 p-6 shadow-xs backdrop-blur-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              <Code2 className="h-5.5 w-5.5" />
            </div>
            <h3 className="text-lg font-bold">100% Code Ownership</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              No bloated npm packages. The component code is copied directly into your project repository. Modify every line as you see fit.
            </p>
          </div>

          <div className="group relative flex flex-col gap-3 rounded-2xl border border-border/70 bg-card/60 p-6 shadow-xs backdrop-blur-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              <Zap className="h-5.5 w-5.5" />
            </div>
            <h3 className="text-lg font-bold">Tailwind CSS & CSS Tokens</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Styled using utility classes and global CSS variable tokens. Switch between dark and light themes effortlessly with zero configuration.
            </p>
          </div>

          <div className="group relative flex flex-col gap-3 rounded-2xl border border-border/70 bg-card/60 p-6 shadow-xs backdrop-blur-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              <Shield className="h-5.5 w-5.5" />
            </div>
            <h3 className="text-lg font-bold">Accessible Primitives</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Built with ARIA dialog semantics, keyboard navigation, focus management, backdrop overlays, and screen-reader friendliness.
            </p>
          </div>
        </div>
      </section>

      {/* Live Interactive Showcase Base Components */}
      <section className="container mx-auto px-4 max-w-6xl flex flex-col gap-8">
        <div className="flex flex-col items-center text-center gap-2">
          <div className="inline-flex items-center gap-1.5 rounded-md bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Foundational Components
          </div>
          <h2 className="text-3xl font-bold tracking-tight">Starting Base Components</h2>
          <p className="text-sm text-muted-foreground max-w-lg">
            Explore our initial production-grade primitives. Click any component to inspect full source code & usage CLI.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card Showcase */}
          <div className="flex flex-col rounded-2xl border border-border bg-card overflow-hidden shadow-sm transition-all hover:shadow-md">
            <div className="flex items-center justify-between border-b border-border/80 bg-muted/30 px-6 py-4">
              <div className="flex items-center gap-2.5 font-bold text-sm">
                <Layers className="h-4.5 w-4.5 text-primary" />
                <span>Card Component</span>
              </div>
              <button
                onClick={() => setCurrentView("card")}
                className="text-xs font-semibold text-primary hover:underline cursor-pointer"
              >
                Inspect Code →
              </button>
            </div>
            <div className="flex min-h-[320px] items-center justify-center p-8 bg-muted/10">
              <CardDemo />
            </div>
          </div>

          {/* AlertDialog Showcase */}
          <div className="flex flex-col rounded-2xl border border-border bg-card overflow-hidden shadow-sm transition-all hover:shadow-md">
            <div className="flex items-center justify-between border-b border-border/80 bg-muted/30 px-6 py-4">
              <div className="flex items-center gap-2.5 font-bold text-sm">
                <Shield className="h-4.5 w-4.5 text-destructive" />
                <span>Alert Dialog Component</span>
              </div>
              <button
                onClick={() => setCurrentView("alert-dialog")}
                className="text-xs font-semibold text-primary hover:underline cursor-pointer"
              >
                Inspect Code →
              </button>
            </div>
            <div className="flex min-h-[320px] items-center justify-center p-8 bg-muted/10">
              <AlertDialogDemo />
            </div>
          </div>
        </div>
      </section>

      {/* Scalable Architecture Banner */}
      <section className="container mx-auto px-4 max-w-6xl">
        <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/10 via-card to-accent/30 p-8 md:p-12 shadow-md">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
            <div className="flex flex-col gap-2 max-w-xl">
              <h3 className="text-2xl md:text-3xl font-bold tracking-tight">
                Architected to scale to 50+ components
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Our registry pattern (`src/registry/`) decouples source code, usage examples, and CLI scripts. Check <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">maintanance.md</code> for full scaling documentation.
              </p>
            </div>
            <button
              onClick={() => setCurrentView("docs")}
              className="shrink-0 rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-md transition-all hover:opacity-90 cursor-pointer"
            >
              Read Architecture Docs
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
