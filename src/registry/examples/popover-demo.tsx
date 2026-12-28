import * as React from "react"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/registry/components/ui/popover"

export function PopoverDemo() {
  const [width, setWidth] = React.useState("100%")
  const [height, setHeight] = React.useState("25px")

  return (
    <div className="flex items-center justify-center p-8">
      <Popover>
        <PopoverTrigger className="inline-flex h-9 items-center justify-center rounded-md border border-border bg-background px-4 py-2 text-sm font-medium text-foreground shadow-xs transition-colors hover:bg-accent cursor-pointer">
          Open Popover
        </PopoverTrigger>

        <PopoverContent className="w-80">
          <div className="grid gap-4">
            <PopoverHeader>
              <PopoverTitle>Dimensions</PopoverTitle>
              <PopoverDescription>
                Set the dimensions for the layer.
              </PopoverDescription>
            </PopoverHeader>

            <div className="grid gap-2">
              <div className="grid grid-cols-3 items-center gap-4">
                <label htmlFor="popover-width" className="text-xs font-medium">
                  Width
                </label>
                <input
                  id="popover-width"
                  value={width}
                  onChange={(e) => setWidth(e.target.value)}
                  className="col-span-2 h-8 rounded-md border border-input bg-background px-2.5 text-xs outline-none focus-visible:ring-1 focus-visible:ring-ring"
                />
              </div>
              <div className="grid grid-cols-3 items-center gap-4">
                <label htmlFor="popover-height" className="text-xs font-medium">
                  Height
                </label>
                <input
                  id="popover-height"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  className="col-span-2 h-8 rounded-md border border-input bg-background px-2.5 text-xs outline-none focus-visible:ring-1 focus-visible:ring-ring"
                />
              </div>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  )
}
