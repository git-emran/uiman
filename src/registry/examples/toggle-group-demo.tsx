import * as React from "react"
import { Bold, Italic, Underline } from "lucide-react"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/registry/components/ui/toggle-group"

export function ToggleGroupDemo() {
  const [formats, setFormats] = React.useState<string[]>(["bold"])

  return (
    <div className="flex flex-col items-center gap-3 p-4">
      <ToggleGroup
        type="multiple"
        variant="outline"
        value={formats}
        onValueChange={setFormats}
      >
        <ToggleGroupItem value="bold" aria-label="Toggle bold">
          <Bold />
        </ToggleGroupItem>
        <ToggleGroupItem value="italic" aria-label="Toggle italic">
          <Italic />
        </ToggleGroupItem>
        <ToggleGroupItem value="underline" aria-label="Toggle underline">
          <Underline />
        </ToggleGroupItem>
      </ToggleGroup>

      <p className="text-xs text-muted-foreground">
        Active: <span className="font-medium text-foreground">{formats.join(", ") || "none"}</span>
      </p>
    </div>
  )
}
