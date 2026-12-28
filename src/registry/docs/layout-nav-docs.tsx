import * as React from "react"
import { Button } from "@/components/ui/button"
import { AspectRatio } from "@/registry/components/ui/aspect-ratio"
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/registry/components/ui/breadcrumb"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/registry/components/ui/collapsible"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/registry/components/ui/command"
import { DirectionProvider, useDirectionState } from "@/registry/components/ui/direction"
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from "@/registry/components/ui/menubar"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
} from "@/registry/components/ui/message-scroller"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/registry/components/ui/navigation-menu"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/registry/components/ui/pagination"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/registry/components/ui/resizable"
import { ScrollArea } from "@/registry/components/ui/scroll-area"
import { Separator } from "@/registry/components/ui/separator"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/registry/components/ui/sidebar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/components/ui/tabs"
import { ChevronsUpDown, Home, Inbox, Settings } from "lucide-react"
import type { ComponentDoc } from "./types"

function DirectionToggleExample() {
  function Inner() {
    const { dir, setDir } = useDirectionState()
    return (
      <div className="flex flex-col gap-3 rounded-lg border border-border p-4 w-full max-w-sm">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">Current direction: {dir.toUpperCase()}</span>
          <Button size="sm" variant="outline" onClick={() => setDir?.(dir === "ltr" ? "rtl" : "ltr")}>
            Toggle RTL/LTR
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">
          Text alignment and logical properties automatically adapt to {dir}.
        </p>
      </div>
    )
  }
  return (
    <DirectionProvider defaultDir="ltr">
      <Inner />
    </DirectionProvider>
  )
}

function CollapsibleExample() {
  const [isOpen, setIsOpen] = React.useState(false)
  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen} className="w-full max-w-sm space-y-2">
      <div className="flex items-center justify-between space-x-4 px-2">
        <h4 className="text-sm font-semibold">@peduarte starred 3 repositories</h4>
        <CollapsibleTrigger asChild>
          <Button variant="ghost" size="sm">
            <ChevronsUpDown className="h-4 w-4" />
            <span className="sr-only">Toggle</span>
          </Button>
        </CollapsibleTrigger>
      </div>
      <div className="rounded-md border px-4 py-2 font-mono text-xs">@radix-ui/primitives</div>
      <CollapsibleContent className="space-y-2">
        <div className="rounded-md border px-4 py-2 font-mono text-xs">@radix-ui/colors</div>
        <div className="rounded-md border px-4 py-2 font-mono text-xs">@stitches/react</div>
      </CollapsibleContent>
    </Collapsible>
  )
}

export const layoutNavDocs: Record<string, ComponentDoc> = {
  "aspect-ratio": {
    usage: {
      imports: `import { AspectRatio } from "@/components/ui/aspect-ratio"`,
      code: `<AspectRatio ratio={16 / 9}>
  <img src="..." alt="Image" className="rounded-md object-cover" />
</AspectRatio>`,
    },
    examples: [
      {
        id: "ratios",
        title: "16:9 & 1:1 Ratios",
        description: "Pass any numeric ratio to enforce responsive container proportions.",
        component: () => (
          <div className="w-full max-w-xs">
            <AspectRatio ratio={16 / 9} className="flex items-center justify-center rounded-md border bg-muted text-xs text-muted-foreground">
              16 : 9 Container
            </AspectRatio>
          </div>
        ),
        code: `<AspectRatio ratio={16 / 9} className="rounded-md border bg-muted">
  16 : 9 Container
</AspectRatio>`,
      },
    ],
    api: [
      {
        name: "AspectRatio",
        description: "Responsive container using CSS aspect-ratio.",
        props: [
          { name: "ratio", type: "number", default: "16 / 9", description: "Desired width-to-height ratio (e.g., 16/9, 4/3, 1)." },
        ],
      },
    ],
  },

  collapsible: {
    usage: {
      imports: `import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"`,
      code: `<Collapsible>
  <CollapsibleTrigger>Can I use this in my project?</CollapsibleTrigger>
  <CollapsibleContent>Yes. Free to use for personal and commercial projects.</CollapsibleContent>
</Collapsible>`,
    },
    examples: [
      {
        id: "controlled",
        title: "Controlled Collapsible",
        description: "Animate expand/collapse using open and onOpenChange.",
        component: CollapsibleExample,
        code: `const [isOpen, setIsOpen] = React.useState(false)
return (
  <Collapsible open={isOpen} onOpenChange={setIsOpen}>
    <CollapsibleTrigger asChild><Button variant="ghost" size="sm">Toggle</Button></CollapsibleTrigger>
    <CollapsibleContent>Hidden items</CollapsibleContent>
  </Collapsible>
)`,
      },
    ],
    api: [
      {
        name: "Collapsible",
        description: "State provider for expandable/collapsible panels.",
        props: [
          { name: "open", type: "boolean", default: "undefined", description: "Controlled open state." },
          { name: "defaultOpen", type: "boolean", default: "false", description: "Initial uncontrolled open state." },
          { name: "onOpenChange", type: "(open: boolean) => void", default: "undefined", description: "Callback fired when open state changes." },
          { name: "disabled", type: "boolean", default: "false", description: "Prevents toggling." },
        ],
      },
    ],
  },

  direction: {
    usage: {
      imports: `import { DirectionProvider } from "@/components/ui/direction"`,
      code: `<DirectionProvider dir="rtl">{children}</DirectionProvider>`,
    },
    examples: [
      {
        id: "toggle-dir",
        title: "Interactive LTR / RTL Switcher",
        description: "Read or update reading direction anywhere inside DirectionProvider using useDirectionState().",
        component: DirectionToggleExample,
        code: `<DirectionProvider defaultDir="ltr">
  <MyApp />
</DirectionProvider>`,
      },
    ],
    variants: [
      {
        name: "dir",
        default: '"ltr"',
        description: "Sets the active reading and layout direction.",
        options: [
          { value: "ltr", description: "Left-to-right layout." },
          { value: "rtl", description: "Right-to-left layout." },
        ],
      },
    ],
    api: [
      {
        name: "DirectionProvider",
        description: "Context provider setting dir attribute and exposing direction state.",
        props: [
          { name: "dir", type: '"ltr" | "rtl"', default: "undefined", description: "Controlled reading direction." },
          { name: "defaultDir", type: '"ltr" | "rtl"', default: '"ltr"', description: "Initial uncontrolled reading direction." },
          { name: "onDirChange", type: '(dir: "ltr" | "rtl") => void', default: "undefined", description: "Callback when direction changes." },
          { name: "asFragment", type: "boolean", default: "false", description: "Omits the wrapper div when true." },
        ],
      },
    ],
  },

  "message-scroller": {
    usage: {
      imports: `import { MessageScroller, MessageScrollerContent, MessageScrollerButton } from "@/components/ui/message-scroller"`,
      code: `<MessageScroller className="h-[300px]">
  <MessageScrollerContent>{messages}</MessageScrollerContent>
  <MessageScrollerButton />
</MessageScroller>`,
    },
    examples: [
      {
        id: "auto-scroll",
        title: "Scroll Container with Jump-to-Bottom",
        description: "Automatically pins to bottom for streaming messages and reveals MessageScrollerButton when scrolled up.",
        component: () => (
          <MessageScroller className="h-[180px] w-full max-w-md rounded-md border">
            <MessageScrollerContent className="space-y-2 p-4">
              {Array.from({ length: 10 }).map((_, i) => (
                <div key={i} className="rounded bg-muted px-3 py-2 text-xs">
                  Message #{i + 1} — Streaming output line
                </div>
              ))}
            </MessageScrollerContent>
            <MessageScrollerButton />
          </MessageScroller>
        ),
        code: `<MessageScroller className="h-[180px] rounded-md border">
  <MessageScrollerContent className="space-y-2 p-4">
    {items}
  </MessageScrollerContent>
  <MessageScrollerButton />
</MessageScroller>`,
      },
    ],
    api: [
      {
        name: "MessageScroller",
        description: "Auto-scrolling chat viewport with bottom-proximity detection.",
        props: [
          { name: "threshold", type: "number", default: "48", description: "Pixel distance from bottom considered 'at bottom'." },
          { name: "autoScroll", type: "boolean", default: "true", description: "Auto-scrolls when children update while near bottom." },
        ],
      },
    ],
  },

  resizable: {
    usage: {
      imports: `import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"`,
      code: `<ResizablePanelGroup direction="horizontal">
  <ResizablePanel defaultSize={50}>One</ResizablePanel>
  <ResizableHandle />
  <ResizablePanel defaultSize={50}>Two</ResizablePanel>
</ResizablePanelGroup>`,
    },
    examples: [
      {
        id: "with-handle",
        title: "With Drag Handle",
        description: "Add withHandle to ResizableHandle for a visible grip indicator.",
        component: () => (
          <ResizablePanelGroup direction="horizontal" className="min-h-[160px] w-full max-w-md rounded-lg border">
            <ResizablePanel defaultSize={40} minSize={20}>
              <div className="flex h-full items-center justify-center p-4 text-sm font-medium">Sidebar</div>
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize={60} minSize={20}>
              <div className="flex h-full items-center justify-center p-4 text-sm font-medium">Content</div>
            </ResizablePanel>
          </ResizablePanelGroup>
        ),
        code: `<ResizablePanelGroup direction="horizontal" className="min-h-[160px] rounded-lg border">
  <ResizablePanel defaultSize={40} minSize={20}>Sidebar</ResizablePanel>
  <ResizableHandle withHandle />
  <ResizablePanel defaultSize={60} minSize={20}>Content</ResizablePanel>
</ResizablePanelGroup>`,
      },
    ],
    variants: [
      {
        name: "direction",
        component: "ResizablePanelGroup",
        default: '"horizontal"',
        description: "Axis along which panels are split and resized.",
        options: [
          { value: "horizontal", description: "Side-by-side columns." },
          { value: "vertical", description: "Stacked rows." },
        ],
      },
    ],
    api: [
      {
        name: "ResizablePanelGroup",
        description: "Container coordinating panel sizes and drag handles.",
        props: [
          { name: "direction", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "Split axis." },
        ],
      },
      {
        name: "ResizablePanel",
        description: "Resizable flex pane.",
        props: [
          { name: "defaultSize", type: "number", default: "50", description: "Initial percentage size." },
          { name: "minSize", type: "number", default: "10", description: "Minimum percentage size." },
        ],
      },
    ],
  },

  "scroll-area": {
    usage: {
      imports: `import { ScrollArea } from "@/components/ui/scroll-area"`,
      code: `<ScrollArea className="h-[200px] w-[350px] rounded-md border p-4">
  {content}
</ScrollArea>`,
    },
    examples: [
      {
        id: "vertical-list",
        title: "Vertical Scrollable List",
        description: "Clean custom scrollbar styling across browsers.",
        component: () => (
          <ScrollArea className="h-44 w-56 rounded-md border p-4">
            <h4 className="mb-3 text-sm font-medium leading-none">Tags</h4>
            {Array.from({ length: 15 }).map((_, i) => (
              <div key={i} className="text-xs py-1.5 border-b border-border/50 last:border-0">
                v1.0.{i}
              </div>
            ))}
          </ScrollArea>
        ),
        code: `<ScrollArea className="h-44 w-56 rounded-md border p-4">
  {tags.map((tag) => <div key={tag}>{tag}</div>)}
</ScrollArea>`,
      },
    ],
    variants: [
      {
        name: "orientation",
        default: '"vertical"',
        description: "Scrollable axes enabled on the viewport.",
        options: [
          { value: "vertical", description: "Vertical scrolling only." },
          { value: "horizontal", description: "Horizontal scrolling only." },
          { value: "both", description: "Both vertical and horizontal scrolling." },
        ],
      },
    ],
    api: [
      {
        name: "ScrollArea",
        description: "Styled overflow container.",
        props: [
          { name: "orientation", type: '"vertical" | "horizontal" | "both"', default: '"vertical"', description: "Allowed scroll axes." },
        ],
      },
    ],
  },

  separator: {
    usage: {
      imports: `import { Separator } from "@/components/ui/separator"`,
      code: `<Separator />`,
    },
    examples: [
      {
        id: "horizontal-vertical",
        title: "Horizontal & Vertical",
        description: "Separate content blocks horizontally or inline items vertically.",
        component: () => (
          <div className="w-full max-w-sm">
            <div className="space-y-1">
              <h4 className="text-sm font-medium leading-none">uiman</h4>
              <p className="text-xs text-muted-foreground">An open-source UI component library.</p>
            </div>
            <Separator className="my-4" />
            <div className="flex h-5 items-center space-x-4 text-xs">
              <span>Docs</span>
              <Separator orientation="vertical" />
              <span>Components</span>
              <Separator orientation="vertical" />
              <span>CLI</span>
            </div>
          </div>
        ),
        code: `<Separator className="my-4" />
<div className="flex h-5 items-center space-x-4 text-xs">
  <span>Docs</span>
  <Separator orientation="vertical" />
  <span>Components</span>
</div>`,
      },
    ],
    variants: [
      {
        name: "orientation",
        default: '"horizontal"',
        description: "Renders a horizontal or vertical hairline divider.",
        options: [
          { value: "horizontal", description: "Full-width 1px horizontal line." },
          { value: "vertical", description: "Full-height 1px vertical line." },
        ],
      },
    ],
    api: [
      {
        name: "Separator",
        description: "Accessible divider line.",
        props: [
          { name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "Divider orientation." },
          { name: "decorative", type: "boolean", default: "true", description: "Sets role=\"none\" when decorative, or role=\"separator\" when false." },
        ],
      },
    ],
  },

  breadcrumb: {
    usage: {
      imports: `import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"`,
      code: `<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem><BreadcrumbLink href="/">Home</BreadcrumbLink></BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem><BreadcrumbPage>Breadcrumb</BreadcrumbPage></BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>`,
    },
    examples: [
      {
        id: "with-ellipsis",
        title: "With Ellipsis",
        description: "Collapse deep hierarchies with BreadcrumbEllipsis.",
        component: () => (
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem><BreadcrumbLink href="#home">Home</BreadcrumbLink></BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem><BreadcrumbEllipsis /></BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem><BreadcrumbLink href="#components">Components</BreadcrumbLink></BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem><BreadcrumbPage>Breadcrumb</BreadcrumbPage></BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        ),
        code: `<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem><BreadcrumbLink href="/">Home</BreadcrumbLink></BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem><BreadcrumbEllipsis /></BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem><BreadcrumbPage>Breadcrumb</BreadcrumbPage></BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>`,
      },
    ],
    api: [
      { name: "Breadcrumb", extends: 'React.ComponentPropsWithoutRef<"nav">', description: "Accessible <nav aria-label='breadcrumb'> landmark." },
      { name: "BreadcrumbList", extends: 'React.ComponentPropsWithoutRef<"ol">', description: "Ordered list container for breadcrumb items." },
      { name: "BreadcrumbItem", extends: 'React.ComponentPropsWithoutRef<"li">', description: "Individual breadcrumb list item." },
      { name: "BreadcrumbLink", extends: 'React.ComponentPropsWithoutRef<"a">', description: "Interactive link supporting asChild composition." },
      { name: "BreadcrumbPage", extends: 'React.ComponentPropsWithoutRef<"span">', description: "Current active page indicator with aria-current='page'." },
      { name: "BreadcrumbSeparator", extends: 'React.ComponentPropsWithoutRef<"li">', description: "Decorative separator defaulting to ChevronRight." },
      { name: "BreadcrumbEllipsis", extends: 'React.ComponentPropsWithoutRef<"span">', description: "Collapsed hierarchy indicator." },
    ],
  },

  command: {
    usage: {
      imports: `import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"`,
      code: `<Command>
  <CommandInput placeholder="Type a command or search..." />
  <CommandList>
    <CommandEmpty>No results found.</CommandEmpty>
    <CommandGroup heading="Suggestions">
      <CommandItem value="calendar">Calendar</CommandItem>
    </CommandGroup>
  </CommandList>
</Command>`,
    },
    examples: [
      {
        id: "palette",
        title: "Inline Command Menu",
        description: "Filterable command list with groups, icons, and keyboard shortcuts.",
        component: () => (
          <Command className="w-full max-w-sm rounded-lg border shadow-md">
            <CommandInput placeholder="Type a command or search..." />
            <CommandList>
              <CommandEmpty>No results found.</CommandEmpty>
              <CommandGroup heading="Suggestions">
                <CommandItem value="calendar">Calendar</CommandItem>
                <CommandItem value="search">Search Emoji</CommandItem>
              </CommandGroup>
              <CommandSeparator />
              <CommandGroup heading="Settings">
                <CommandItem value="profile">
                  Profile <CommandShortcut>⌘P</CommandShortcut>
                </CommandItem>
                <CommandItem value="settings">
                  Settings <CommandShortcut>⌘S</CommandShortcut>
                </CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
        ),
        code: `<Command className="rounded-lg border shadow-md">
  <CommandInput placeholder="Type a command or search..." />
  <CommandList>
    <CommandEmpty>No results found.</CommandEmpty>
    <CommandGroup heading="Suggestions">
      <CommandItem value="calendar">Calendar</CommandItem>
    </CommandGroup>
  </CommandList>
</Command>`,
      },
    ],
    api: [
      {
        name: "Command",
        description: "Fast, composable command menu with keyboard navigation.",
        props: [
          { name: "value", type: "string", default: "undefined", description: "Controlled active highlighted item value." },
          { name: "onValueChange", type: "(value: string) => void", default: "undefined", description: "Callback fired when highlighted item changes." },
          { name: "filter", type: "(value: string, search: string, keywords?: string[]) => boolean", default: "substring match", description: "Custom search filter predicate." },
        ],
      },
      {
        name: "CommandDialog",
        description: "Modal wrapper for Cmd+K command palettes.",
        props: [
          { name: "open", type: "boolean", default: "required", description: "Controlled dialog open state." },
          { name: "onOpenChange", type: "(open: boolean) => void", default: "required", description: "Callback fired when dialog open state changes." },
        ],
      },
    ],
  },

  menubar: {
    usage: {
      imports: `import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarTrigger } from "@/components/ui/menubar"`,
      code: `<Menubar>
  <MenubarMenu>
    <MenubarTrigger>File</MenubarTrigger>
    <MenubarContent>
      <MenubarItem>New Tab</MenubarItem>
    </MenubarContent>
  </MenubarMenu>
</Menubar>`,
    },
    examples: [
      {
        id: "desktop-menu",
        title: "Desktop Application Menubar",
        description: "Multiple top-level menus with shortcuts and separators.",
        component: () => (
          <Menubar>
            <MenubarMenu>
              <MenubarTrigger>File</MenubarTrigger>
              <MenubarContent>
                <MenubarItem>New Tab <MenubarShortcut>⌘T</MenubarShortcut></MenubarItem>
                <MenubarItem>New Window <MenubarShortcut>⌘N</MenubarShortcut></MenubarItem>
                <MenubarSeparator />
                <MenubarItem>Print <MenubarShortcut>⌘P</MenubarShortcut></MenubarItem>
              </MenubarContent>
            </MenubarMenu>
            <MenubarMenu>
              <MenubarTrigger>Edit</MenubarTrigger>
              <MenubarContent>
                <MenubarItem>Undo <MenubarShortcut>⌘Z</MenubarShortcut></MenubarItem>
                <MenubarItem>Redo <MenubarShortcut>⇧⌘Z</MenubarShortcut></MenubarItem>
              </MenubarContent>
            </MenubarMenu>
          </Menubar>
        ),
        code: `<Menubar>
  <MenubarMenu>
    <MenubarTrigger>File</MenubarTrigger>
    <MenubarContent>
      <MenubarItem>New Tab <MenubarShortcut>⌘T</MenubarShortcut></MenubarItem>
    </MenubarContent>
  </MenubarMenu>
</Menubar>`,
      },
    ],
    variants: [
      {
        name: "align",
        component: "MenubarContent",
        default: '"start"',
        description: "Horizontal alignment of the dropdown panel.",
        options: [
          { value: "start", description: "Aligns with the trigger start edge." },
          { value: "center", description: "Centers beneath the trigger." },
          { value: "end", description: "Aligns with the trigger end edge." },
        ],
      },
      {
        name: "variant",
        component: "MenubarItem",
        default: '"default"',
        description: "Visual emphasis for menu items.",
        options: [
          { value: "default", description: "Standard menu item." },
          { value: "destructive", description: "Destructive red styling." },
        ],
      },
    ],
    api: [
      { name: "Menubar", extends: 'React.HTMLAttributes<HTMLDivElement>', description: "Root horizontal menu bar container." },
      { name: "MenubarMenu", description: "Individual top-level menu context." },
      { name: "MenubarTrigger", extends: 'React.ButtonHTMLAttributes<HTMLButtonElement>', description: "Button that toggles its MenubarContent." },
      { name: "MenubarContent", extends: 'React.HTMLAttributes<HTMLDivElement>', description: "Floating menu panel supporting align and sideOffset." },
      { name: "MenubarItem", extends: 'React.ButtonHTMLAttributes<HTMLButtonElement>', description: "Actionable menu item with optional inset and destructive variant." },
    ],
  },

  "navigation-menu": {
    usage: {
      imports: `import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@/components/ui/navigation-menu"`,
      code: `<NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuTrigger>Getting started</NavigationMenuTrigger>
      <NavigationMenuContent>
        <NavigationMenuLink href="/docs">Documentation</NavigationMenuLink>
      </NavigationMenuContent>
    </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>`,
    },
    examples: [
      {
        id: "links",
        title: "Dropdown & Direct Links",
        description: "Mix expandable NavigationMenuTrigger panels with direct NavigationMenuLink items.",
        component: () => (
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger>Getting Started</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="grid w-[260px] gap-2 p-2">
                    <NavigationMenuLink href="#intro" className="block rounded-md p-2 hover:bg-accent">
                      <div className="text-sm font-medium">Introduction</div>
                      <p className="text-xs text-muted-foreground">Re-usable components built with Tailwind CSS.</p>
                    </NavigationMenuLink>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink href="#docs" active className="px-3 py-2 text-sm font-medium">
                  Docs
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        ),
        code: `<NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuTrigger>Getting Started</NavigationMenuTrigger>
      <NavigationMenuContent>...</NavigationMenuContent>
    </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>`,
      },
    ],
    api: [
      {
        name: "NavigationMenuLink",
        description: "Anchor link inside NavigationMenu.",
        props: [
          { name: "active", type: "boolean", default: "false", description: "Marks the link as active with data-active." },
        ],
      },
    ],
  },

  pagination: {
    usage: {
      imports: `import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination"`,
      code: `<Pagination>
  <PaginationContent>
    <PaginationItem><PaginationPrevious href="#" /></PaginationItem>
    <PaginationItem><PaginationLink href="#" isActive>1</PaginationLink></PaginationItem>
    <PaginationItem><PaginationNext href="#" /></PaginationItem>
  </PaginationContent>
</Pagination>`,
    },
    examples: [
      {
        id: "with-ellipsis",
        title: "With Active Page & Ellipsis",
        description: "Highlight the active page with isActive and truncate ranges with PaginationEllipsis.",
        component: () => (
          <Pagination>
            <PaginationContent>
              <PaginationItem><PaginationPrevious href="#prev" /></PaginationItem>
              <PaginationItem><PaginationLink href="#1">1</PaginationLink></PaginationItem>
              <PaginationItem><PaginationLink href="#2" isActive>2</PaginationLink></PaginationItem>
              <PaginationItem><PaginationLink href="#3">3</PaginationLink></PaginationItem>
              <PaginationItem><PaginationEllipsis /></PaginationItem>
              <PaginationItem><PaginationNext href="#next" /></PaginationItem>
            </PaginationContent>
          </Pagination>
        ),
        code: `<Pagination>
  <PaginationContent>
    <PaginationItem><PaginationPrevious href="#" /></PaginationItem>
    <PaginationItem><PaginationLink href="#" isActive>2</PaginationLink></PaginationItem>
    <PaginationItem><PaginationEllipsis /></PaginationItem>
    <PaginationItem><PaginationNext href="#" /></PaginationItem>
  </PaginationContent>
</Pagination>`,
      },
    ],
    variants: [
      {
        name: "size",
        component: "PaginationLink",
        default: '"icon"',
        description: "Button sizing for page numbers vs Previous/Next links.",
        options: [
          { value: "icon", description: "Square 36px page number button." },
          { value: "default", description: "Auto-width button for Previous and Next." },
        ],
      },
    ],
    api: [
      {
        name: "PaginationLink",
        description: "Page number anchor link.",
        props: [
          { name: "isActive", type: "boolean", default: "false", description: "Applies active border and aria-current='page'." },
          { name: "size", type: '"default" | "icon"', default: '"icon"', description: "Button sizing." },
        ],
      },
    ],
  },

  sidebar: {
    usage: {
      imports: `import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"`,
      code: `<SidebarProvider>
  <Sidebar>
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupLabel>Application</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton isActive>Home</SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>
  </Sidebar>
</SidebarProvider>`,
    },
    examples: [
      {
        id: "collapsible-layout",
        title: "Collapsible App Sidebar",
        description: "Includes SidebarTrigger to toggle expanded/collapsed state.",
        component: () => (
          <div className="h-[220px] w-full max-w-md overflow-hidden rounded-lg border">
            <SidebarProvider defaultOpen>
              <div className="flex h-full w-full">
                <Sidebar className="static h-full w-48 border-r">
                  <SidebarContent>
                    <SidebarGroup>
                      <SidebarGroupLabel>Menu</SidebarGroupLabel>
                      <SidebarGroupContent>
                        <SidebarMenu>
                          <SidebarMenuItem>
                            <SidebarMenuButton isActive><Home className="size-4" /> Home</SidebarMenuButton>
                          </SidebarMenuItem>
                          <SidebarMenuItem>
                            <SidebarMenuButton><Inbox className="size-4" /> Inbox</SidebarMenuButton>
                          </SidebarMenuItem>
                          <SidebarMenuItem>
                            <SidebarMenuButton><Settings className="size-4" /> Settings</SidebarMenuButton>
                          </SidebarMenuItem>
                        </SidebarMenu>
                      </SidebarGroupContent>
                    </SidebarGroup>
                  </SidebarContent>
                </Sidebar>
                <SidebarInset className="flex-1 p-4">
                  <div className="flex items-center gap-2">
                    <SidebarTrigger />
                    <span className="text-xs text-muted-foreground">Main workspace</span>
                  </div>
                </SidebarInset>
              </div>
            </SidebarProvider>
          </div>
        ),
        code: `<SidebarProvider>
  <Sidebar>...</Sidebar>
  <SidebarInset>
    <SidebarTrigger />
  </SidebarInset>
</SidebarProvider>`,
      },
    ],
    api: [
      {
        name: "SidebarProvider",
        description: "Manages sidebar open/collapsed state and responsive mobile sheet.",
        props: [
          { name: "open", type: "boolean", default: "undefined", description: "Controlled sidebar open state." },
          { name: "defaultOpen", type: "boolean", default: "true", description: "Initial uncontrolled sidebar open state." },
          { name: "onOpenChange", type: "(open: boolean) => void", default: "undefined", description: "Callback fired when sidebar open state changes." },
        ],
      },
      {
        name: "SidebarMenuButton",
        description: "Interactive navigation item inside SidebarMenu.",
        props: [
          { name: "isActive", type: "boolean", default: "false", description: "Highlights the current route." },
        ],
      },
    ],
  },

  tabs: {
    usage: {
      imports: `import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"`,
      code: `<Tabs defaultValue="account">
  <TabsList>
    <TabsTrigger value="account">Account</TabsTrigger>
    <TabsTrigger value="password">Password</TabsTrigger>
  </TabsList>
  <TabsContent value="account">Make changes to your account here.</TabsContent>
  <TabsContent value="password">Change your password here.</TabsContent>
</Tabs>`,
    },
    examples: [
      {
        id: "variants",
        title: "Pill & Line Variants",
        description: "Switch between default pill tabs and underline tabs via the variant prop.",
        component: () => (
          <Tabs defaultValue="overview" variant="line" className="w-full max-w-sm">
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
              <TabsTrigger value="reports">Reports</TabsTrigger>
            </TabsList>
            <TabsContent value="overview" className="pt-3 text-sm text-muted-foreground">
              Overview summary and key metrics.
            </TabsContent>
            <TabsContent value="analytics" className="pt-3 text-sm text-muted-foreground">
              Real-time traffic and conversion analytics.
            </TabsContent>
            <TabsContent value="reports" className="pt-3 text-sm text-muted-foreground">
              Downloadable monthly CSV and PDF reports.
            </TabsContent>
          </Tabs>
        ),
        code: `<Tabs defaultValue="overview" variant="line">
  <TabsList>
    <TabsTrigger value="overview">Overview</TabsTrigger>
    <TabsTrigger value="analytics">Analytics</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">Overview summary.</TabsContent>
  <TabsContent value="analytics">Analytics details.</TabsContent>
</Tabs>`,
      },
    ],
    variants: [
      {
        name: "variant",
        default: '"default"',
        description: "Visual style of the TabsList and active trigger indicator.",
        options: [
          { value: "default", description: "Muted pill container with elevated active tab." },
          { value: "line", description: "Clean bottom-border underline indicator." },
        ],
        preview: {
          component: () => (
            <div className="flex flex-col gap-6 w-full max-w-sm">
              <Tabs defaultValue="a" variant="default">
                <TabsList>
                  <TabsTrigger value="a">Account</TabsTrigger>
                  <TabsTrigger value="b">Password</TabsTrigger>
                </TabsList>
              </Tabs>
              <Tabs defaultValue="a" variant="line">
                <TabsList>
                  <TabsTrigger value="a">Overview</TabsTrigger>
                  <TabsTrigger value="b">Analytics</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          ),
          code: `<Tabs defaultValue="a" variant="default">...</Tabs>
<Tabs defaultValue="a" variant="line">...</Tabs>`,
        },
      },
    ],
    api: [
      {
        name: "Tabs",
        description: "Root tab state provider.",
        props: [
          { name: "value", type: "string", default: "undefined", description: "Controlled active tab value." },
          { name: "defaultValue", type: "string", default: "undefined", description: "Initial uncontrolled active tab value." },
          { name: "onValueChange", type: "(value: string) => void", default: "undefined", description: "Called when active tab changes." },
          { name: "variant", type: '"default" | "line"', default: '"default"', description: "Visual tab list style." },
        ],
      },
    ],
  },
}
