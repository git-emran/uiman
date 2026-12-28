import * as React from "react"
import { Label } from "@/registry/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/registry/components/ui/radio-group"

export function RadioGroupDemo() {
  const [value, setValue] = React.useState("comfortable")

  return (
    <div className="flex flex-col items-center gap-4 p-4">
      <RadioGroup value={value} onValueChange={setValue}>
        <div className="flex items-center gap-2.5">
          <RadioGroupItem value="default" id="radio-default" />
          <Label htmlFor="radio-default" className="cursor-pointer">
            Default
          </Label>
        </div>
        <div className="flex items-center gap-2.5">
          <RadioGroupItem value="comfortable" id="radio-comfortable" />
          <Label htmlFor="radio-comfortable" className="cursor-pointer">
            Comfortable
          </Label>
        </div>
        <div className="flex items-center gap-2.5">
          <RadioGroupItem value="compact" id="radio-compact" />
          <Label htmlFor="radio-compact" className="cursor-pointer">
            Compact
          </Label>
        </div>
      </RadioGroup>

      <p className="text-xs text-muted-foreground">
        Selected density: <span className="font-medium text-foreground">{value}</span>
      </p>
    </div>
  )
}
