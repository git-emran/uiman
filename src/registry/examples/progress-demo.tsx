import * as React from "react"
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/registry/components/ui/progress"

export function ProgressDemo() {
  const [value, setValue] = React.useState(66)

  return (
    <div className="flex w-full max-w-sm flex-col gap-4 p-4 mx-auto">
      <Progress value={value}>
        <div className="flex items-center justify-between">
          <ProgressLabel>Upload progress</ProgressLabel>
          <ProgressValue>{value}%</ProgressValue>
        </div>
      </Progress>

      <div className="flex items-center justify-center gap-2">
        {[25, 66, 100].map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() => setValue(preset)}
            className="rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground hover:bg-accent cursor-pointer"
          >
            {preset}%
          </button>
        ))}
      </div>
    </div>
  )
}
