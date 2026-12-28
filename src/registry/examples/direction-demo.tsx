import * as React from "react"
import { ArrowRight, ArrowLeft, Globe } from "lucide-react"
import {
  DirectionProvider,
  useDirection,
  type DirectionValue,
} from "@/registry/components/ui/direction"

function DirectionPreviewCard() {
  const dir = useDirection()
  const isRtl = dir === "rtl"

  return (
    <div className="w-full max-w-sm rounded-xl border border-border bg-card p-4 text-card-foreground shadow-xs">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-muted text-foreground">
            <Globe className="h-4 w-4" />
          </span>
          <div>
            <p className="text-sm font-semibold">
              {isRtl ? "واجهة المستخدم" : "Adaptive Layout"}
            </p>
            <p className="text-xs text-muted-foreground">
              {isRtl ? "اتجاه من اليمين إلى اليسار" : "Left-to-right flow"}
            </p>
          </div>
        </div>
        <span className="rounded-full border border-border px-2 py-0.5 text-[11px] font-medium uppercase text-muted-foreground">
          {dir}
        </span>
      </div>

      <p className="mt-3 text-sm text-muted-foreground">
        {isRtl
          ? "يتكيّف النص والمحاذاة والأيقونات تلقائيًا عند التبديل إلى الاتجاه من اليمين إلى اليسار."
          : "Text alignment, spacing, and directional cues adapt automatically when switching reading direction."}
      </p>

      <div className="mt-4 flex items-center justify-end gap-2">
        <button
          type="button"
          className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:bg-primary/90 cursor-pointer"
        >
          {isRtl ? "متابعة" : "Continue"}
          {isRtl ? (
            <ArrowLeft className="h-3.5 w-3.5" />
          ) : (
            <ArrowRight className="h-3.5 w-3.5" />
          )}
        </button>
      </div>
    </div>
  )
}

export function DirectionDemo() {
  const [dir, setDir] = React.useState<DirectionValue>("ltr")

  return (
    <div className="flex flex-col items-center gap-4 p-4 w-full">
      <div className="inline-flex rounded-lg border border-border bg-muted/40 p-1">
        {(["ltr", "rtl"] as const).map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setDir(option)}
            className={`rounded-md px-3 py-1 text-xs font-medium uppercase transition-colors cursor-pointer ${
              dir === option
                ? "bg-background text-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {option}
          </button>
        ))}
      </div>

      <DirectionProvider dir={dir} className="w-full flex justify-center">
        <DirectionPreviewCard />
      </DirectionProvider>
    </div>
  )
}
