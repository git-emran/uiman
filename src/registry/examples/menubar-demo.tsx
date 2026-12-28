import * as React from "react"
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "@/registry/components/ui/menubar"

export function MenubarDemo() {
  const [showBookmarks, setShowBookmarks] = React.useState(true)
  const [profile, setProfile] = React.useState("benoit")
  const [lastAction, setLastAction] = React.useState("None")

  return (
    <div className="flex flex-col items-center gap-3 p-4">
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger>File</MenubarTrigger>
          <MenubarContent>
            <MenubarItem onSelect={() => setLastAction("New Tab")}>
              New Tab <MenubarShortcut>⌘T</MenubarShortcut>
            </MenubarItem>
            <MenubarItem onSelect={() => setLastAction("New Window")}>
              New Window <MenubarShortcut>⌘N</MenubarShortcut>
            </MenubarItem>
            <MenubarSeparator />
            <MenubarSub>
              <MenubarSubTrigger>Share</MenubarSubTrigger>
              <MenubarSubContent>
                <MenubarItem onSelect={() => setLastAction("Email Link")}>
                  Email link
                </MenubarItem>
                <MenubarItem onSelect={() => setLastAction("Messages")}>
                  Messages
                </MenubarItem>
              </MenubarSubContent>
            </MenubarSub>
            <MenubarSeparator />
            <MenubarItem onSelect={() => setLastAction("Print")}>
              Print... <MenubarShortcut>⌘P</MenubarShortcut>
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>

        <MenubarMenu>
          <MenubarTrigger>Edit</MenubarTrigger>
          <MenubarContent>
            <MenubarItem onSelect={() => setLastAction("Undo")}>
              Undo <MenubarShortcut>⌘Z</MenubarShortcut>
            </MenubarItem>
            <MenubarItem onSelect={() => setLastAction("Redo")}>
              Redo <MenubarShortcut>⇧⌘Z</MenubarShortcut>
            </MenubarItem>
            <MenubarSeparator />
            <MenubarItem onSelect={() => setLastAction("Cut")}>Cut</MenubarItem>
            <MenubarItem onSelect={() => setLastAction("Copy")}>Copy</MenubarItem>
            <MenubarItem onSelect={() => setLastAction("Paste")}>Paste</MenubarItem>
          </MenubarContent>
        </MenubarMenu>

        <MenubarMenu>
          <MenubarTrigger>View</MenubarTrigger>
          <MenubarContent>
            <MenubarCheckboxItem
              checked={showBookmarks}
              onCheckedChange={(checked) => {
                setShowBookmarks(checked)
                setLastAction(`Bookmarks: ${checked ? "Shown" : "Hidden"}`)
              }}
            >
              Always Show Bookmarks Bar
            </MenubarCheckboxItem>
            <MenubarSeparator />
            <MenubarItem inset onSelect={() => setLastAction("Reload")}>
              Reload <MenubarShortcut>⌘R</MenubarShortcut>
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>

        <MenubarMenu>
          <MenubarTrigger>Profiles</MenubarTrigger>
          <MenubarContent>
            <MenubarRadioGroup
              value={profile}
              onValueChange={(val) => {
                setProfile(val)
                setLastAction(`Profile: ${val}`)
              }}
            >
              <MenubarRadioItem value="andy">Andy</MenubarRadioItem>
              <MenubarRadioItem value="benoit">Benoit</MenubarRadioItem>
              <MenubarRadioItem value="luis">Luis</MenubarRadioItem>
            </MenubarRadioGroup>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>

      <p className="text-xs text-muted-foreground">
        Last action: <span className="font-medium text-foreground">{lastAction}</span>
      </p>
    </div>
  )
}
