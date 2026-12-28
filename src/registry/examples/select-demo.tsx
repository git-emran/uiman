import * as React from "react"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/registry/components/ui/select"

export function SelectDemo() {
  const [fruit, setFruit] = React.useState("apple")

  return (
    <div className="flex flex-col items-center gap-3 p-4">
      <div className="w-56">
        <Select value={fruit} onValueChange={setFruit}>
          <SelectTrigger>
            <SelectValue placeholder="Select a fruit" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Fruits</SelectLabel>
              <SelectItem value="apple">Apple</SelectItem>
              <SelectItem value="banana">Banana</SelectItem>
              <SelectItem value="blueberry">Blueberry</SelectItem>
              <SelectItem value="grapes">Grapes</SelectItem>
              <SelectItem value="pineapple">Pineapple</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <p className="text-xs text-muted-foreground">
        Selected: <span className="font-medium text-foreground">{fruit}</span>
      </p>
    </div>
  )
}
