import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/registry/components/ui/tooltip"

export function TooltipDemo() {
  return (
    <div className="flex items-center justify-center p-8">
      <TooltipProvider delayDuration={150}>
        <Tooltip>
          <TooltipTrigger className="inline-flex h-9 items-center justify-center rounded-md border border-border bg-background px-4 py-2 text-sm font-medium text-foreground shadow-xs hover:bg-accent cursor-pointer">
            Hover me
          </TooltipTrigger>
          <TooltipContent>
            <p>Add to library</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </div>
  )
}
