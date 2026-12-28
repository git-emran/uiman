import { Label } from "@/registry/components/ui/label"
import { Textarea } from "@/registry/components/ui/textarea"

export function TextareaDemo() {
  return (
    <div className="grid w-full max-w-sm gap-2 p-4 mx-auto">
      <Label htmlFor="demo-message">Your message</Label>
      <Textarea id="demo-message" placeholder="Type your message here." />
      <p className="text-xs text-muted-foreground">
        Your message will be copied to the support team.
      </p>
    </div>
  )
}
