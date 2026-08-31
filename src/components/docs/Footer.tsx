import { Layers } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-background py-8 text-center text-xs text-muted-foreground">
      <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 px-6">
        <div className="flex items-center gap-2 font-semibold text-foreground">
          <Layers className="h-4 w-4 text-primary" />
          <span>uiman</span>
          <span className="text-muted-foreground font-normal">
            — Built for modern React & Tailwind CSS
          </span>
        </div>
        <p className="text-muted-foreground">
          Code belongs to you. Zero runtime lock-in. Fully open source.
        </p>
      </div>
    </footer>
  )
}
