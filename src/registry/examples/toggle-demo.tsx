import { Bold, Italic, Underline } from "lucide-react"
import { Toggle } from "@/registry/components/ui/toggle"

export function ToggleDemo() {
  return (
    <div className="flex items-center justify-center gap-2 p-4">
      <Toggle aria-label="Toggle bold" defaultPressed>
        <Bold />
      </Toggle>
      <Toggle aria-label="Toggle italic" variant="outline">
        <Italic />
      </Toggle>
      <Toggle aria-label="Toggle underline" variant="outline">
        <Underline />
        <span>Underline</span>
      </Toggle>
    </div>
  )
}
