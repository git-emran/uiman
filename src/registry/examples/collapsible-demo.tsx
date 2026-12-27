import * as React from "react"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/registry/components/ui/collapsible"
import { ChevronsUpDown, Package } from "lucide-react"

export function CollapsibleDemo() {
  const [isOpen, setIsOpen] = React.useState(false)

  return (
    <div className="flex flex-col gap-6 p-4 w-full max-w-md mx-auto">
      <Collapsible
        open={isOpen}
        onOpenChange={setIsOpen}
        className="rounded-xl border border-border bg-card p-4 shadow-xs space-y-2"
      >
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Package className="h-4 w-4 text-muted-foreground" />
            <span>3 dependencies installed</span>
          </div>
          <CollapsibleTrigger className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-muted-foreground hover:bg-accent hover:text-foreground transition-colors">
            <ChevronsUpDown className="h-4 w-4" />
            <span className="sr-only">Toggle dependencies</span>
          </CollapsibleTrigger>
        </div>

        <div className="rounded-md border border-border bg-muted/40 px-3 py-2 font-mono text-xs text-foreground">
          lucide-react@^1.37.0
        </div>

        <CollapsibleContent className="space-y-2">
          <div className="flex flex-col gap-2 pt-0.5">
            <div className="rounded-md border border-border bg-muted/40 px-3 py-2 font-mono text-xs text-foreground">
              clsx@^2.1.1
            </div>
            <div className="rounded-md border border-border bg-muted/40 px-3 py-2 font-mono text-xs text-foreground">
              tailwind-merge@^3.6.0
            </div>
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  )
}
