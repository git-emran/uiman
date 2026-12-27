import * as React from "react"
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@/registry/components/ui/context-menu"

export function ContextMenuDemo() {
  const [showBookmarks, setShowBookmarks] = React.useState(true)
  const [showFullUrls, setShowFullUrls] = React.useState(false)
  const [person, setPerson] = React.useState("pedro")
  const [lastAction, setLastAction] = React.useState<string>("None")

  return (
    <div className="flex flex-col items-center gap-3 p-4 w-full max-w-md mx-auto">
      <ContextMenu>
        <ContextMenuTrigger className="flex h-40 w-full items-center justify-center rounded-xl border border-dashed border-border bg-muted/30 text-sm font-medium text-muted-foreground select-none transition-colors hover:bg-muted/50">
          Right click anywhere in this box
        </ContextMenuTrigger>

        <ContextMenuContent className="w-56">
          <ContextMenuItem inset onSelect={() => setLastAction("Back")}>
            Back
            <ContextMenuShortcut>⌘[</ContextMenuShortcut>
          </ContextMenuItem>
          <ContextMenuItem inset disabled>
            Forward
            <ContextMenuShortcut>⌘]</ContextMenuShortcut>
          </ContextMenuItem>
          <ContextMenuItem inset onSelect={() => setLastAction("Reload")}>
            Reload
            <ContextMenuShortcut>⌘R</ContextMenuShortcut>
          </ContextMenuItem>

          <ContextMenuSub>
            <ContextMenuSubTrigger inset>More Tools</ContextMenuSubTrigger>
            <ContextMenuSubContent>
              <ContextMenuItem onSelect={() => setLastAction("Save Page As...")}>
                Save Page As...
                <ContextMenuShortcut>⌘S</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuItem onSelect={() => setLastAction("Create Shortcut")}>
                Create Shortcut...
              </ContextMenuItem>
              <ContextMenuSeparator />
              <ContextMenuItem onSelect={() => setLastAction("Developer Tools")}>
                Developer Tools
              </ContextMenuItem>
            </ContextMenuSubContent>
          </ContextMenuSub>

          <ContextMenuSeparator />

          <ContextMenuCheckboxItem
            checked={showBookmarks}
            onCheckedChange={(checked) => {
              setShowBookmarks(checked)
              setLastAction(`Bookmarks: ${checked ? "Shown" : "Hidden"}`)
            }}
          >
            Show Bookmarks Bar
          </ContextMenuCheckboxItem>
          <ContextMenuCheckboxItem
            checked={showFullUrls}
            onCheckedChange={(checked) => {
              setShowFullUrls(checked)
              setLastAction(`Full URLs: ${checked ? "Shown" : "Hidden"}`)
            }}
          >
            Show Full URLs
          </ContextMenuCheckboxItem>

          <ContextMenuSeparator />
          <ContextMenuLabel inset>Profile</ContextMenuLabel>
          <ContextMenuRadioGroup
            value={person}
            onValueChange={(val) => {
              setPerson(val)
              setLastAction(`Switched to ${val}`)
            }}
          >
            <ContextMenuRadioItem value="pedro">
              Pedro Duarte
            </ContextMenuRadioItem>
            <ContextMenuRadioItem value="colm">
              Colm Tuite
            </ContextMenuRadioItem>
          </ContextMenuRadioGroup>

          <ContextMenuSeparator />
          <ContextMenuItem
            inset
            variant="destructive"
            onSelect={() => setLastAction("Delete")}
          >
            Delete
            <ContextMenuShortcut>⌫</ContextMenuShortcut>
          </ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>

      <p className="text-xs text-muted-foreground">
        Last action: <span className="font-medium text-foreground">{lastAction}</span>
      </p>
    </div>
  )
}
