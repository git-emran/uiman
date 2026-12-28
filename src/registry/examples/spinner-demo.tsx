import { Spinner } from "@/registry/components/ui/spinner"

export function SpinnerDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6 p-4">
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <Spinner size="sm" />
        <span>Small</span>
      </div>
      <div className="flex items-center gap-2 text-sm text-foreground">
        <Spinner size="default" />
        <span>Default</span>
      </div>
      <div className="flex items-center gap-2 text-sm text-foreground">
        <Spinner size="lg" className="text-primary" />
        <span>Large</span>
      </div>
    </div>
  )
}
