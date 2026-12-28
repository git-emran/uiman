import * as React from "react"
import { Label } from "@/registry/components/ui/label"
import { Switch } from "@/registry/components/ui/switch"

export function SwitchDemo() {
  const [enabled, setEnabled] = React.useState(true)

  return (
    <div className="flex items-center justify-center gap-3 p-4">
      <Switch
        id="airplane-mode"
        checked={enabled}
        onCheckedChange={setEnabled}
      />
      <Label htmlFor="airplane-mode" className="cursor-pointer">
        Airplane Mode ({enabled ? "On" : "Off"})
      </Label>
    </div>
  )
}
