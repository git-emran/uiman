import * as React from "react"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@/registry/components/ui/field"

export function FieldDemo() {
  const [username, setUsername] = React.useState("shadcn")
  const [email, setEmail] = React.useState("invalid-email")
  const [notifications, setNotifications] = React.useState(true)

  const isEmailInvalid = !email.includes("@")

  return (
    <div className="w-full max-w-md mx-auto p-4">
      <form
        onSubmit={(e) => e.preventDefault()}
        className="rounded-xl border border-border bg-card p-6 text-card-foreground shadow-xs"
      >
        <FieldSet>
          <FieldLegend>Profile Settings</FieldLegend>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="field-username">Username</FieldLabel>
              <input
                id="field-username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs outline-none focus-visible:ring-1 focus-visible:ring-ring"
              />
              <FieldDescription>
                This is your public display name across the platform.
              </FieldDescription>
            </Field>

            <Field invalid={isEmailInvalid}>
              <FieldLabel htmlFor="field-email">Email</FieldLabel>
              <input
                id="field-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={isEmailInvalid}
                placeholder="you@example.com"
                className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs outline-none focus-visible:ring-1 focus-visible:ring-ring data-[invalid=true]:border-destructive"
                data-invalid={isEmailInvalid ? "true" : undefined}
              />
              <FieldError
                errors={
                  isEmailInvalid
                    ? [{ message: "Please enter a valid email address." }]
                    : undefined
                }
              />
            </Field>

            <FieldSeparator>Preferences</FieldSeparator>

            <Field orientation="horizontal">
              <input
                id="field-notifications"
                type="checkbox"
                checked={notifications}
                onChange={(e) => setNotifications(e.target.checked)}
                className="h-4 w-4 rounded border-input accent-primary cursor-pointer"
              />
              <FieldContent>
                <FieldLabel htmlFor="field-notifications" className="cursor-pointer">
                  Product updates
                </FieldLabel>
                <FieldDescription>
                  Receive occasional emails about new components and releases.
                </FieldDescription>
              </FieldContent>
            </Field>
          </FieldGroup>
        </FieldSet>
      </form>
    </div>
  )
}
