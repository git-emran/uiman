import { Toaster, toast } from "@/registry/components/ui/toast"

export function ToastDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2 p-4">
      <Toaster />
      <button
        type="button"
        onClick={() =>
          toast({
            title: "Event has been created",
            description: "Sunday, December 28, 2026 at 9:00 AM",
          })
        }
        className="inline-flex h-9 items-center justify-center rounded-md border border-border bg-background px-3.5 text-sm font-medium hover:bg-accent cursor-pointer"
      >
        Default
      </button>
      <button
        type="button"
        onClick={() =>
          toast({
            variant: "success",
            title: "Changes saved",
            description: "Your workspace settings have been updated.",
          })
        }
        className="inline-flex h-9 items-center justify-center rounded-md border border-border bg-background px-3.5 text-sm font-medium hover:bg-accent cursor-pointer"
      >
        Success
      </button>
      <button
        type="button"
        onClick={() =>
          toast({
            variant: "destructive",
            title: "Uh oh! Something went wrong.",
            description: "There was a problem with your request.",
          })
        }
        className="inline-flex h-9 items-center justify-center rounded-md border border-border bg-background px-3.5 text-sm font-medium hover:bg-accent cursor-pointer"
      >
        Destructive
      </button>
    </div>
  )
}
