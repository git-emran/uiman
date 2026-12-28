import * as React from "react"
import {
  CreditCard,
  LogOut,
  Plus,
  Settings,
  User,
  Users,
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/registry/components/ui/dropdown-menu"

export function DropdownMenuDemo() {
  const [showStatusBar, setShowStatusBar] = React.useState(true)
  const [position, setPosition] = React.useState("bottom")
  const [lastAction, setLastAction] = React.useState("None")

  return (
    <div className="flex flex-col items-center justify-center gap-3 p-4">
      <DropdownMenu>
        <DropdownMenuTrigger className="inline-flex h-9 items-center justify-center rounded-md border border-border bg-background px-4 py-2 text-sm font-medium text-foreground shadow-xs transition-colors hover:bg-accent cursor-pointer">
          Open Menu
        </DropdownMenuTrigger>

        <DropdownMenuContent className="w-56" align="start">
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuSeparator />

          <DropdownMenuGroup>
            <DropdownMenuItem onSelect={() => setLastAction("Profile")}>
              <User className="h-4 w-4 text-muted-foreground" />
              Profile
              <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => setLastAction("Billing")}>
              <CreditCard className="h-4 w-4 text-muted-foreground" />
              Billing
              <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => setLastAction("Settings")}>
              <Settings className="h-4 w-4 text-muted-foreground" />
              Settings
              <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
            </DropdownMenuItem>
          </DropdownMenuGroup>

          <DropdownMenuSeparator />

          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <Users className="mr-2 h-4 w-4 text-muted-foreground" />
              Invite users
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuItem onSelect={() => setLastAction("Invite via Email")}>
                Email
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => setLastAction("Invite via Link")}>
                Copy invite link
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onSelect={() => setLastAction("More options")}>
                <Plus className="h-4 w-4 text-muted-foreground" />
                More...
              </DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>

          <DropdownMenuSeparator />

          <DropdownMenuCheckboxItem
            checked={showStatusBar}
            onCheckedChange={(checked) => {
              setShowStatusBar(checked)
              setLastAction(`Status Bar: ${checked ? "On" : "Off"}`)
            }}
          >
            Status Bar
          </DropdownMenuCheckboxItem>

          <DropdownMenuSeparator />
          <DropdownMenuLabel>Panel Position</DropdownMenuLabel>
          <DropdownMenuRadioGroup
            value={position}
            onValueChange={(val) => {
              setPosition(val)
              setLastAction(`Position: ${val}`)
            }}
          >
            <DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="bottom">Bottom</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="right">Right</DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>

          <DropdownMenuSeparator />
          <DropdownMenuItem
            variant="destructive"
            onSelect={() => setLastAction("Log out")}
          >
            <LogOut className="h-4 w-4" />
            Log out
            <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <p className="text-xs text-muted-foreground">
        Last action: <span className="font-medium text-foreground">{lastAction}</span>
      </p>
    </div>
  )
}
