import * as React from "react"
import { Input } from "@/registry/components/ui/input"
import { Label } from "@/registry/components/ui/label"

export function InputDemo() {
  const [email, setEmail] = React.useState("")

  return (
    <div className="flex w-full max-w-sm flex-col gap-4 p-4 mx-auto">
      <div className="grid gap-1.5">
        <Label htmlFor="demo-email">Email</Label>
        <Input
          id="demo-email"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className="grid gap-1.5">
        <Label htmlFor="demo-disabled">Disabled</Label>
        <Input
          id="demo-disabled"
          type="text"
          disabled
          placeholder="Disabled input"
        />
      </div>

      <div className="grid gap-1.5">
        <Label htmlFor="demo-file">Picture</Label>
        <Input id="demo-file" type="file" />
      </div>
    </div>
  )
}
