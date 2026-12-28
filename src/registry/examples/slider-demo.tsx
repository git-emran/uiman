import * as React from "react"
import { Slider } from "@/registry/components/ui/slider"

export function SliderDemo() {
  const [value, setValue] = React.useState([40])

  return (
    <div className="flex w-full max-w-sm flex-col gap-3 p-4 mx-auto">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium">Volume</span>
        <span className="tabular-nums text-muted-foreground">{value[0]}%</span>
      </div>
      <Slider value={value} onValueChange={setValue} max={100} step={1} />
    </div>
  )
}
