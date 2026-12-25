import * as React from "react"
import { AspectRatio } from "@/registry/components/ui/aspect-ratio"
import { Button } from "@/registry/components/ui/button"

const RATIOS = [
  { label: "16 : 9", value: 16 / 9, desc: "Widescreen" },
  { label: "4 : 3", value: 4 / 3, desc: "Standard" },
  { label: "1 : 1", value: 1, desc: "Square" },
  { label: "21 : 9", value: 21 / 9, desc: "Ultrawide" },
]

export function AspectRatioDemo() {
  const [selected, setSelected] = React.useState(RATIOS[0])

  return (
    <div className="flex w-full max-w-lg flex-col gap-4 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {RATIOS.map((item) => (
            <Button
              key={item.label}
              size="sm"
              variant={selected.label === item.label ? "default" : "outline"}
              onClick={() => setSelected(item)}
            >
              {item.label}
            </Button>
          ))}
        </div>
        <span className="text-xs font-medium text-muted-foreground">
          {selected.desc}
        </span>
      </div>

      <AspectRatio
        ratio={selected.value}
        className="rounded-xl border border-border bg-muted shadow-sm transition-all duration-300"
      >
        <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-6 text-center text-white">
          <div className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-indigo-500/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-sky-500/20 blur-3xl" />
          <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium backdrop-blur-sm">
            {selected.label} · {selected.desc}
          </span>
          <h4 className="mt-3 text-lg font-semibold tracking-tight">
            Responsive Aspect Container
          </h4>
          <p className="mt-1 max-w-xs text-xs text-white/70">
            Maintains exact proportions across viewports without layout shift.
          </p>
        </div>
      </AspectRatio>
    </div>
  )
}
