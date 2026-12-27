import * as React from "react"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/registry/components/ui/command"
import {
  Calculator,
  Calendar,
  CreditCard,
  Settings,
  Smile,
  User,
} from "lucide-react"

export function CommandDemo() {
  const [lastAction, setLastAction] = React.useState<string | null>(null)
  const [dialogOpen, setDialogOpen] = React.useState(false)

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setDialogOpen((open) => !open)
      }
    }
    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  const handleSelect = (label: string) => {
    setLastAction(label)
    setDialogOpen(false)
  }

  return (
    <div className="flex flex-col gap-5 p-4 w-full max-w-md mx-auto">
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <button
          type="button"
          onClick={() => setDialogOpen(true)}
          className="inline-flex items-center gap-2 rounded-md border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground shadow-xs hover:bg-accent cursor-pointer"
        >
          Open Command Palette
          <kbd className="rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
            ⌘K
          </kbd>
        </button>
        {lastAction && (
          <span>
            Selected: <strong className="text-foreground">{lastAction}</strong>
          </span>
        )}
      </div>

      <Command>
        <CommandInput placeholder="Type a command or search..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Suggestions">
            <CommandItem value="Calendar" onSelect={handleSelect}>
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span>Calendar</span>
            </CommandItem>
            <CommandItem value="Search Emoji" onSelect={handleSelect}>
              <Smile className="h-4 w-4 text-muted-foreground" />
              <span>Search Emoji</span>
            </CommandItem>
            <CommandItem value="Calculator" disabled onSelect={handleSelect}>
              <Calculator className="h-4 w-4 text-muted-foreground" />
              <span>Calculator</span>
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Settings">
            <CommandItem value="Profile" onSelect={handleSelect}>
              <User className="h-4 w-4 text-muted-foreground" />
              <span>Profile</span>
              <CommandShortcut>⌘P</CommandShortcut>
            </CommandItem>
            <CommandItem value="Billing" onSelect={handleSelect}>
              <CreditCard className="h-4 w-4 text-muted-foreground" />
              <span>Billing</span>
              <CommandShortcut>⌘B</CommandShortcut>
            </CommandItem>
            <CommandItem value="Settings" onSelect={handleSelect}>
              <Settings className="h-4 w-4 text-muted-foreground" />
              <span>Settings</span>
              <CommandShortcut>⌘S</CommandShortcut>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>

      <CommandDialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <CommandInput placeholder="Type a command or search..." autoFocus />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Quick Actions">
            <CommandItem value="Calendar" onSelect={handleSelect}>
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span>Open Calendar</span>
            </CommandItem>
            <CommandItem value="Profile" onSelect={handleSelect}>
              <User className="h-4 w-4 text-muted-foreground" />
              <span>View Profile</span>
              <CommandShortcut>⌘P</CommandShortcut>
            </CommandItem>
            <CommandItem value="Settings" onSelect={handleSelect}>
              <Settings className="h-4 w-4 text-muted-foreground" />
              <span>Open Settings</span>
              <CommandShortcut>⌘S</CommandShortcut>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </div>
  )
}
