import * as React from "react"
import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
} from "@/registry/components/ui/native-select"

export function NativeSelectDemo() {
  const [status, setStatus] = React.useState("in-progress")

  return (
    <div className="flex flex-col items-center gap-4 p-4">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <NativeSelect
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          aria-label="Task status"
        >
          <NativeSelectOptGroup label="Active">
            <NativeSelectOption value="todo">Todo</NativeSelectOption>
            <NativeSelectOption value="in-progress">In Progress</NativeSelectOption>
            <NativeSelectOption value="in-review">In Review</NativeSelectOption>
          </NativeSelectOptGroup>
          <NativeSelectOptGroup label="Closed">
            <NativeSelectOption value="done">Done</NativeSelectOption>
            <NativeSelectOption value="cancelled">Cancelled</NativeSelectOption>
          </NativeSelectOptGroup>
        </NativeSelect>

        <NativeSelect size="sm" defaultValue="react" aria-label="Framework">
          <NativeSelectOption value="react">React</NativeSelectOption>
          <NativeSelectOption value="vue">Vue</NativeSelectOption>
          <NativeSelectOption value="svelte">Svelte</NativeSelectOption>
        </NativeSelect>
      </div>

      <p className="text-xs text-muted-foreground">
        Selected status: <span className="font-medium text-foreground">{status}</span>
      </p>
    </div>
  )
}
