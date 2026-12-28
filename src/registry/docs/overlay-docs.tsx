import * as React from "react"
import { Button } from "@/components/ui/button"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/registry/components/ui/alert-dialog"
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from "@/registry/components/ui/context-menu"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/components/ui/dialog"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/registry/components/ui/drawer"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/registry/components/ui/dropdown-menu"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/registry/components/ui/hover-card"
import { Input } from "@/registry/components/ui/input"
import { Label } from "@/registry/components/ui/label"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/registry/components/ui/popover"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/registry/components/ui/sheet"
import { Toaster, toast } from "@/registry/components/ui/toast"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/registry/components/ui/tooltip"
import type { ComponentDoc } from "./types"

function DropdownCheckboxExample() {
  const [showStatusBar, setShowStatusBar] = React.useState(true)
  const [showPanel, setShowPanel] = React.useState(false)
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open Menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Appearance</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem checked={showStatusBar} onCheckedChange={setShowStatusBar}>
          Status Bar
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem checked={showPanel} onCheckedChange={setShowPanel}>
          Activity Panel
        </DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          Reset Layout
          <DropdownMenuShortcut>⌘R</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function ToastTriggerExample() {
  return (
    <div className="flex flex-wrap gap-2">
      <Toaster />
      <Button
        variant="outline"
        onClick={() =>
          toast({
            title: "Event has been created",
            description: "Sunday, December 28, 2026 at 9:00 AM",
          })
        }
      >
        Show Toast
      </Button>
      <Button
        variant="destructive"
        onClick={() =>
          toast({
            title: "Deployment failed",
            description: "Check build logs for more details.",
            variant: "destructive",
          })
        }
      >
        Error Toast
      </Button>
    </div>
  )
}

export const overlayDocs: Record<string, ComponentDoc> = {
  "alert-dialog": {
    usage: {
      imports: `import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"`,
      code: `<AlertDialog>
  <AlertDialogTrigger asChild>
    <Button variant="outline">Delete</Button>
  </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
      <AlertDialogDescription>This action cannot be undone.</AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction>Continue</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`,
    },
    examples: [
      {
        id: "destructive",
        title: "Destructive Confirmation",
        description: "Confirm irreversible actions with explicit Cancel and Action buttons.",
        component: () => (
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive">Delete Account</Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete your account.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction>Delete</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        ),
        code: `<AlertDialog>
  <AlertDialogTrigger asChild>
    <Button variant="destructive">Delete Account</Button>
  </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
      <AlertDialogDescription>This action cannot be undone.</AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction>Delete</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`,
      },
    ],
    api: [
      {
        name: "AlertDialog",
        description: "Root context provider managing modal open state.",
        props: [
          { name: "open", type: "boolean", default: "undefined", description: "Controlled open state." },
          { name: "defaultOpen", type: "boolean", default: "false", description: "Initial uncontrolled open state." },
          { name: "onOpenChange", type: "(open: boolean) => void", default: "undefined", description: "Callback fired when open state changes." },
        ],
      },
      {
        name: "AlertDialogTrigger",
        description: "Button that opens the alert dialog.",
        props: [
          { name: "asChild", type: "boolean", default: "false", description: "Merges trigger props onto the child element." },
        ],
      },
    ],
    accessibility: [
      "Pressing Escape closes the dialog.",
      "Focus is trapped inside AlertDialogContent while open.",
    ],
  },

  "context-menu": {
    usage: {
      imports: `import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger } from "@/components/ui/context-menu"`,
      code: `<ContextMenu>
  <ContextMenuTrigger>Right click here</ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem>Profile</ContextMenuItem>
    <ContextMenuItem>Billing</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>`,
    },
    examples: [
      {
        id: "with-shortcuts",
        title: "With Shortcuts & Checkboxes",
        description: "Right-click the target area to open the floating context menu.",
        component: () => (
          <ContextMenu>
            <ContextMenuTrigger className="flex h-[140px] w-[280px] items-center justify-center rounded-md border border-dashed text-sm text-muted-foreground">
              Right click here
            </ContextMenuTrigger>
            <ContextMenuContent className="w-56">
              <ContextMenuItem>
                Back <ContextMenuShortcut>⌘[</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuItem>
                Reload <ContextMenuShortcut>⌘R</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuSeparator />
              <ContextMenuCheckboxItem checked>Show Bookmarks</ContextMenuCheckboxItem>
            </ContextMenuContent>
          </ContextMenu>
        ),
        code: `<ContextMenu>
  <ContextMenuTrigger className="flex h-[140px] w-[280px] items-center justify-center rounded-md border border-dashed text-sm">
    Right click here
  </ContextMenuTrigger>
  <ContextMenuContent className="w-56">
    <ContextMenuItem>Back <ContextMenuShortcut>⌘[</ContextMenuShortcut></ContextMenuItem>
    <ContextMenuSeparator />
    <ContextMenuCheckboxItem checked>Show Bookmarks</ContextMenuCheckboxItem>
  </ContextMenuContent>
</ContextMenu>`,
      },
    ],
    variants: [
      {
        name: "variant",
        component: "ContextMenuItem",
        default: '"default"',
        description: "Visual emphasis for standard vs destructive menu actions.",
        options: [
          { value: "default", description: "Standard menu item styling." },
          { value: "destructive", description: "Red destructive text and hover state." },
        ],
      },
    ],
    api: [
      {
        name: "ContextMenuItem",
        description: "Menu action item.",
        props: [
          { name: "variant", type: '"default" | "destructive"', default: '"default"', description: "Destructive styling for dangerous actions." },
          { name: "inset", type: "boolean", default: "false", description: "Adds left padding to align with checkbox items." },
          { name: "onSelect", type: "() => void", default: "undefined", description: "Called when the item is activated." },
        ],
      },
    ],
  },

  dialog: {
    usage: {
      imports: `import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"`,
      code: `<Dialog>
  <DialogTrigger asChild><Button variant="outline">Open</Button></DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Edit profile</DialogTitle>
      <DialogDescription>Make changes to your profile here.</DialogDescription>
    </DialogHeader>
  </DialogContent>
</Dialog>`,
    },
    examples: [
      {
        id: "edit-profile",
        title: "Form inside Dialog",
        description: "Embed inputs and a DialogFooter action bar inside DialogContent.",
        component: () => (
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">Edit Profile</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Edit profile</DialogTitle>
                <DialogDescription>
                  Make changes to your profile here. Click save when you&apos;re done.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-3 py-2">
                <div className="grid gap-1.5">
                  <Label htmlFor="dlg-name">Name</Label>
                  <Input id="dlg-name" defaultValue="Pedro Duarte" />
                </div>
              </div>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">Cancel</Button>
                </DialogClose>
                <Button type="submit">Save changes</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        ),
        code: `<Dialog>
  <DialogTrigger asChild><Button variant="outline">Edit Profile</Button></DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Edit profile</DialogTitle>
      <DialogDescription>Make changes to your profile here.</DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
      <Button type="submit">Save changes</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>`,
      },
    ],
    api: [
      {
        name: "DialogContent",
        description: "Portal modal container with backdrop overlay and Escape key dismissal.",
        props: [
          { name: "showCloseButton", type: "boolean", default: "true", description: "Renders the top-right X close button." },
        ],
      },
    ],
  },

  drawer: {
    usage: {
      imports: `import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer"`,
      code: `<Drawer>
  <DrawerTrigger asChild><Button variant="outline">Open Drawer</Button></DrawerTrigger>
  <DrawerContent>
    <DrawerHeader>
      <DrawerTitle>Move Goal</DrawerTitle>
      <DrawerDescription>Set your daily activity goal.</DrawerDescription>
    </DrawerHeader>
    <DrawerFooter>
      <DrawerClose asChild><Button variant="outline">Cancel</Button></DrawerClose>
    </DrawerFooter>
  </DrawerContent>
</Drawer>`,
    },
    examples: [
      {
        id: "directions",
        title: "Bottom & Side Drawers",
        description: "Configure direction (bottom, top, left, right) on the Drawer root.",
        component: () => (
          <Drawer direction="bottom">
            <DrawerTrigger asChild>
              <Button variant="outline">Open Bottom Drawer</Button>
            </DrawerTrigger>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle>Daily Activity Goal</DrawerTitle>
                <DrawerDescription>Adjust your target calories per day.</DrawerDescription>
              </DrawerHeader>
              <DrawerFooter>
                <Button>Submit</Button>
                <DrawerClose asChild>
                  <Button variant="outline">Cancel</Button>
                </DrawerClose>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        ),
        code: `<Drawer direction="bottom">
  <DrawerTrigger asChild><Button variant="outline">Open Bottom Drawer</Button></DrawerTrigger>
  <DrawerContent>...</DrawerContent>
</Drawer>`,
      },
    ],
    variants: [
      {
        name: "direction",
        default: '"bottom"',
        description: "Screen edge from which the drawer slides in.",
        options: [
          { value: "bottom", description: "Slides up from the bottom edge." },
          { value: "top", description: "Slides down from the top edge." },
          { value: "left", description: "Slides in from the left edge." },
          { value: "right", description: "Slides in from the right edge." },
        ],
      },
    ],
    api: [
      {
        name: "Drawer",
        description: "Slide-in panel supporting all four screen edges.",
        props: [
          { name: "direction", type: '"bottom" | "top" | "left" | "right"', default: '"bottom"', description: "Edge from which the drawer slides." },
          { name: "open", type: "boolean", default: "undefined", description: "Controlled open state." },
          { name: "defaultOpen", type: "boolean", default: "false", description: "Initial uncontrolled open state." },
          { name: "onOpenChange", type: "(open: boolean) => void", default: "undefined", description: "Callback fired when drawer opens or closes." },
        ],
      },
    ],
  },

  "dropdown-menu": {
    usage: {
      imports: `import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"`,
      code: `<DropdownMenu>
  <DropdownMenuTrigger asChild><Button variant="outline">Open</Button></DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuLabel>My Account</DropdownMenuLabel>
    <DropdownMenuSeparator />
    <DropdownMenuItem>Profile</DropdownMenuItem>
    <DropdownMenuItem>Settings</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`,
    },
    examples: [
      {
        id: "checkboxes",
        title: "Checkboxes & Destructive Item",
        description: "Stateful checkbox items, keyboard shortcuts, and destructive actions.",
        component: DropdownCheckboxExample,
        code: `<DropdownMenu>
  <DropdownMenuTrigger asChild><Button variant="outline">Open Menu</Button></DropdownMenuTrigger>
  <DropdownMenuContent className="w-56">
    <DropdownMenuLabel>Appearance</DropdownMenuLabel>
    <DropdownMenuSeparator />
    <DropdownMenuCheckboxItem checked={showStatusBar} onCheckedChange={setShowStatusBar}>
      Status Bar
    </DropdownMenuCheckboxItem>
    <DropdownMenuItem variant="destructive">Reset Layout</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`,
      },
    ],
    variants: [
      {
        name: "align",
        component: "DropdownMenuContent",
        default: '"center"',
        description: "Horizontal alignment of the menu relative to its trigger.",
        options: [
          { value: "start", description: "Aligns to the start edge of the trigger." },
          { value: "center", description: "Centers beneath the trigger." },
          { value: "end", description: "Aligns to the end edge of the trigger." },
        ],
      },
      {
        name: "variant",
        component: "DropdownMenuItem",
        default: '"default"',
        description: "Visual emphasis for menu items.",
        options: [
          { value: "default", description: "Standard menu item." },
          { value: "destructive", description: "Destructive red styling." },
        ],
      },
    ],
    api: [
      {
        name: "DropdownMenuContent",
        description: "Floating menu panel anchored to DropdownMenuTrigger.",
        props: [
          { name: "align", type: '"start" | "center" | "end"', default: '"center"', description: "Horizontal alignment relative to trigger." },
          { name: "sideOffset", type: "number", default: "4", description: "Distance in pixels from trigger." },
        ],
      },
    ],
  },

  "hover-card": {
    usage: {
      imports: `import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"`,
      code: `<HoverCard>
  <HoverCardTrigger>@nextjs</HoverCardTrigger>
  <HoverCardContent>The React Framework – created and maintained by @vercel.</HoverCardContent>
</HoverCard>`,
    },
    examples: [
      {
        id: "profile-preview",
        title: "Profile Preview",
        description: "Hover over the link to reveal rich contextual metadata.",
        component: () => (
          <HoverCard openDelay={150} closeDelay={150}>
            <HoverCardTrigger href="#hover-preview" className="text-sm font-medium underline underline-offset-4">
              @uiman
            </HoverCardTrigger>
            <HoverCardContent className="w-72">
              <div className="space-y-1">
                <h4 className="text-sm font-semibold">@uiman</h4>
                <p className="text-xs text-muted-foreground">
                  Accessible, zero-bloat React + Tailwind CSS component registry.
                </p>
              </div>
            </HoverCardContent>
          </HoverCard>
        ),
        code: `<HoverCard openDelay={150} closeDelay={150}>
  <HoverCardTrigger href="#">@uiman</HoverCardTrigger>
  <HoverCardContent className="w-72">...</HoverCardContent>
</HoverCard>`,
      },
    ],
    variants: [
      {
        name: "side",
        component: "HoverCardContent",
        default: '"bottom"',
        description: "Vertical placement relative to the trigger.",
        options: [
          { value: "top", description: "Renders above the trigger." },
          { value: "bottom", description: "Renders below the trigger." },
        ],
      },
      {
        name: "align",
        component: "HoverCardContent",
        default: '"center"',
        description: "Horizontal alignment relative to the trigger.",
        options: [
          { value: "start", description: "Aligns with the start edge." },
          { value: "center", description: "Centers on the trigger." },
          { value: "end", description: "Aligns with the end edge." },
        ],
      },
    ],
    api: [
      {
        name: "HoverCard",
        description: "Hover and focus-triggered preview card.",
        props: [
          { name: "openDelay", type: "number", default: "200", description: "Delay in ms before opening on hover." },
          { name: "closeDelay", type: "number", default: "200", description: "Delay in ms before closing on mouse leave." },
        ],
      },
    ],
  },

  popover: {
    usage: {
      imports: `import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"`,
      code: `<Popover>
  <PopoverTrigger asChild><Button variant="outline">Open popover</Button></PopoverTrigger>
  <PopoverContent>Place content for the popover here.</PopoverContent>
</Popover>`,
    },
    examples: [
      {
        id: "dimensions",
        title: "With Header & Form Inputs",
        description: "Use PopoverHeader, PopoverTitle, and PopoverDescription for structured popovers.",
        component: () => (
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline">Dimensions</Button>
            </PopoverTrigger>
            <PopoverContent className="w-72">
              <PopoverHeader>
                <PopoverTitle>Dimensions</PopoverTitle>
                <PopoverDescription>Set the dimensions for the layer.</PopoverDescription>
              </PopoverHeader>
              <div className="mt-3 grid gap-2">
                <div className="grid grid-cols-3 items-center gap-2">
                  <Label htmlFor="pop-width">Width</Label>
                  <Input id="pop-width" defaultValue="100%" className="col-span-2 h-8" />
                </div>
              </div>
            </PopoverContent>
          </Popover>
        ),
        code: `<Popover>
  <PopoverTrigger asChild><Button variant="outline">Dimensions</Button></PopoverTrigger>
  <PopoverContent className="w-72">
    <PopoverHeader>
      <PopoverTitle>Dimensions</PopoverTitle>
      <PopoverDescription>Set the dimensions for the layer.</PopoverDescription>
    </PopoverHeader>
  </PopoverContent>
</Popover>`,
      },
    ],
    variants: [
      {
        name: "side",
        component: "PopoverContent",
        default: '"bottom"',
        description: "Preferred vertical side relative to the trigger.",
        options: [
          { value: "top", description: "Opens above the trigger." },
          { value: "bottom", description: "Opens below the trigger." },
        ],
      },
      {
        name: "align",
        component: "PopoverContent",
        default: '"center"',
        description: "Horizontal alignment relative to the trigger.",
        options: [
          { value: "start", description: "Aligns with the start edge." },
          { value: "center", description: "Centers on the trigger." },
          { value: "end", description: "Aligns with the end edge." },
        ],
      },
    ],
    api: [
      {
        name: "PopoverContent",
        description: "Floating content panel.",
        props: [
          { name: "align", type: '"start" | "center" | "end"', default: '"center"', description: "Horizontal alignment." },
          { name: "side", type: '"top" | "bottom"', default: '"bottom"', description: "Preferred side relative to trigger." },
          { name: "sideOffset", type: "number", default: "8", description: "Offset in pixels." },
        ],
      },
    ],
  },

  sheet: {
    usage: {
      imports: `import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"`,
      code: `<Sheet>
  <SheetTrigger asChild><Button variant="outline">Open</Button></SheetTrigger>
  <SheetContent>
    <SheetHeader>
      <SheetTitle>Edit profile</SheetTitle>
      <SheetDescription>Make changes here.</SheetDescription>
    </SheetHeader>
  </SheetContent>
</Sheet>`,
    },
    examples: [
      {
        id: "sides",
        title: "Side Placement",
        description: "Set side to top, right, bottom, or left on SheetContent.",
        component: () => (
          <div className="flex gap-2">
            {(["left", "right"] as const).map((side) => (
              <Sheet key={side}>
                <SheetTrigger asChild>
                  <Button variant="outline" className="capitalize">{side}</Button>
                </SheetTrigger>
                <SheetContent side={side}>
                  <SheetHeader>
                    <SheetTitle>Sheet ({side})</SheetTitle>
                    <SheetDescription>Sliding panel anchored to the {side} edge.</SheetDescription>
                  </SheetHeader>
                  <SheetFooter className="mt-4">
                    <SheetClose asChild>
                      <Button variant="outline">Close</Button>
                    </SheetClose>
                  </SheetFooter>
                </SheetContent>
              </Sheet>
            ))}
          </div>
        ),
        code: `<Sheet>
  <SheetTrigger asChild><Button variant="outline">Open Left</Button></SheetTrigger>
  <SheetContent side="left">...</SheetContent>
</Sheet>`,
      },
    ],
    variants: [
      {
        name: "side",
        component: "SheetContent",
        default: '"right"',
        description: "Screen edge where the sheet slides in.",
        options: [
          { value: "top", description: "Full-width top sheet." },
          { value: "right", description: "Right-hand slide-over panel." },
          { value: "bottom", description: "Full-width bottom sheet." },
          { value: "left", description: "Left-hand slide-over panel." },
        ],
      },
    ],
    api: [
      {
        name: "SheetContent",
        description: "Portal slide-over panel.",
        props: [
          { name: "side", type: '"top" | "right" | "bottom" | "left"', default: '"right"', description: "Screen edge anchor." },
          { name: "showCloseButton", type: "boolean", default: "true", description: "Displays the close X button." },
        ],
      },
    ],
  },

  toast: {
    usage: {
      imports: `import { Toaster, toast } from "@/components/ui/toast"`,
      code: `// Render <Toaster /> once in your app root
toast({ title: "Saved", description: "Your changes have been saved." })`,
    },
    examples: [
      {
        id: "variants",
        title: "Default & Destructive Toasts",
        description: "Trigger notifications imperatively via the toast() helper.",
        component: ToastTriggerExample,
        code: `<Toaster />
<Button onClick={() => toast({ title: "Event created", description: "Sunday at 9:00 AM" })}>
  Show Toast
</Button>`,
      },
    ],
    variants: [
      {
        name: "variant",
        default: '"default"',
        description: "Semantic styling for toast notifications.",
        options: [
          { value: "default", description: "Standard neutral toast." },
          { value: "success", description: "Emerald accent icon for completed actions." },
          { value: "warning", description: "Amber accent icon for warnings." },
          { value: "destructive", description: "Red destructive surface for errors." },
        ],
      },
    ],
    api: [
      {
        name: "toast(options)",
        description: "Imperative function to enqueue a toast notification.",
        props: [
          { name: "title", type: "React.ReactNode", default: "undefined", description: "Primary toast heading." },
          { name: "description", type: "React.ReactNode", default: "undefined", description: "Supporting message." },
          { name: "variant", type: '"default" | "destructive" | "success"', default: '"default"', description: "Visual status style." },
          { name: "duration", type: "number", default: "4000", description: "Auto-dismiss delay in milliseconds." },
          { name: "action", type: "React.ReactNode", default: "undefined", description: "Optional action button." },
        ],
      },
    ],
  },

  tooltip: {
    usage: {
      imports: `import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"`,
      code: `<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild><Button variant="outline">Hover</Button></TooltipTrigger>
    <TooltipContent><p>Add to library</p></TooltipContent>
  </Tooltip>
</TooltipProvider>`,
    },
    examples: [
      {
        id: "sides",
        title: "Placement Sides",
        description: "Position TooltipContent on top, right, bottom, or left.",
        component: () => (
          <TooltipProvider>
            <div className="flex flex-wrap gap-3">
              {(["top", "right", "bottom", "left"] as const).map((side) => (
                <Tooltip key={side}>
                  <TooltipTrigger asChild>
                    <Button variant="outline" size="sm" className="capitalize">
                      {side}
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent side={side}>Tooltip on {side}</TooltipContent>
                </Tooltip>
              ))}
            </div>
          </TooltipProvider>
        ),
        code: `<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild><Button variant="outline">Top</Button></TooltipTrigger>
    <TooltipContent side="top">Tooltip on top</TooltipContent>
  </Tooltip>
</TooltipProvider>`,
      },
    ],
    variants: [
      {
        name: "side",
        component: "TooltipContent",
        default: '"top"',
        description: "Controls which side of the trigger the tooltip appears on.",
        options: [
          { value: "top", description: "Above the trigger." },
          { value: "right", description: "To the right of the trigger." },
          { value: "bottom", description: "Below the trigger." },
          { value: "left", description: "To the left of the trigger." },
        ],
      },
    ],
    api: [
      {
        name: "TooltipContent",
        description: "Floating label shown on hover or keyboard focus.",
        props: [
          { name: "side", type: '"top" | "bottom" | "left" | "right"', default: '"top"', description: "Placement side relative to trigger." },
          { name: "sideOffset", type: "number", default: "6", description: "Distance from trigger in pixels." },
        ],
      },
    ],
  },
}
