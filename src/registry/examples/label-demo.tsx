import * as React from "react"
import { Label } from "@/registry/components/ui/label"

export function LabelDemo() {
  const [accepted, setAccepted] = React.useState(false)

  return (
    <div className="flex flex-col gap-4 p-4 w-full max-w-sm mx-auto">
      <div className="flex items-center gap-2">
        <input
          id="label-terms"
          type="checkbox"
          checked={accepted}
          onChange={(e) => setAccepted(e.target.checked)}
          className="h-4 w-4 rounded border-input accent-primary cursor-pointer"
        />
        <Label htmlFor="label-terms" className="cursor-pointer">
          Accept terms and conditions
        </Label>
      </div>

      <div className="grid gap-1.5">
        <Label htmlFor="label-username">Username</Label>
        <input
          id="label-username"
          type="text"
          placeholder="@peduarte"
          className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs outline-none focus-visible:ring-1 focus-visible:ring-ring"
        />
      </div>
    </div>
  )
}
