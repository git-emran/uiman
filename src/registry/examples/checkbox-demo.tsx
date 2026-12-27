import * as React from "react"
import { Checkbox, type CheckedState } from "@/registry/components/ui/checkbox"

const PERMISSIONS = [
  { id: "read", label: "Read repository contents" },
  { id: "write", label: "Push commits and branches" },
  { id: "admin", label: "Manage webhooks and settings" },
]

export function CheckboxDemo() {
  const [termsAccepted, setTermsAccepted] = React.useState(true)
  const [selected, setSelected] = React.useState<Record<string, boolean>>({
    read: true,
    write: false,
    admin: false,
  })

  const checkedCount = Object.values(selected).filter(Boolean).length
  const allState: CheckedState =
    checkedCount === 0
      ? false
      : checkedCount === PERMISSIONS.length
      ? true
      : "indeterminate"

  const toggleAll = (next: boolean) => {
    setSelected({
      read: next,
      write: next,
      admin: next,
    })
  }

  return (
    <div className="flex flex-col gap-6 p-4 w-full max-w-md mx-auto">
      {/* Basic with description */}
      <div className="rounded-xl border border-border bg-card p-4 shadow-xs space-y-4">
        <div className="flex items-start gap-3">
          <Checkbox
            id="terms"
            checked={termsAccepted}
            onCheckedChange={setTermsAccepted}
            className="mt-0.5"
          />
          <div className="grid gap-1 leading-none">
            <label
              htmlFor="terms"
              className="text-sm font-medium text-foreground cursor-pointer"
            >
              Accept terms and conditions
            </label>
            <p className="text-xs text-muted-foreground">
              You agree to our Terms of Service and Privacy Policy.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 opacity-60">
          <Checkbox id="disabled-check" disabled defaultChecked />
          <label
            htmlFor="disabled-check"
            className="text-sm font-medium text-muted-foreground cursor-not-allowed"
          >
            Disabled checked option
          </label>
        </div>
      </div>

      {/* Indeterminate Parent / Child Group */}
      <div className="rounded-xl border border-border bg-card p-4 shadow-xs space-y-3">
        <div className="flex items-center gap-3 pb-2 border-b border-border">
          <Checkbox
            id="select-all"
            checked={allState}
            onCheckedChange={toggleAll}
          />
          <label
            htmlFor="select-all"
            className="text-sm font-semibold text-foreground cursor-pointer"
          >
            Token Permissions ({checkedCount}/{PERMISSIONS.length})
          </label>
        </div>

        <div className="flex flex-col gap-2.5 pl-6">
          {PERMISSIONS.map((perm) => (
            <div key={perm.id} className="flex items-center gap-3">
              <Checkbox
                id={perm.id}
                checked={selected[perm.id]}
                onCheckedChange={(val) =>
                  setSelected((prev) => ({ ...prev, [perm.id]: val }))
                }
              />
              <label
                htmlFor={perm.id}
                className="text-sm text-foreground cursor-pointer"
              >
                {perm.label}
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
