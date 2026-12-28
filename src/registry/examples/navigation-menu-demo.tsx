import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/registry/components/ui/navigation-menu"

export function NavigationMenuDemo() {
  return (
    <div className="flex min-h-[220px] items-start justify-center p-4">
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Getting Started</NavigationMenuTrigger>
            <NavigationMenuContent className="w-[340px]">
              <div className="grid gap-1">
                <NavigationMenuLink href="#intro" onClick={(e) => e.preventDefault()}>
                  <div className="font-medium">Introduction</div>
                  <p className="text-xs text-muted-foreground">
                    Re-usable components built with Tailwind CSS.
                  </p>
                </NavigationMenuLink>
                <NavigationMenuLink href="#install" onClick={(e) => e.preventDefault()}>
                  <div className="font-medium">Installation</div>
                  <p className="text-xs text-muted-foreground">
                    How to install dependencies and structure your app.
                  </p>
                </NavigationMenuLink>
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>

          <NavigationMenuItem>
            <NavigationMenuTrigger>Components</NavigationMenuTrigger>
            <NavigationMenuContent className="w-[340px]">
              <div className="grid grid-cols-2 gap-1">
                <NavigationMenuLink href="#dialog" onClick={(e) => e.preventDefault()}>
                  <div className="font-medium">Dialog</div>
                  <p className="text-xs text-muted-foreground">Modal overlays</p>
                </NavigationMenuLink>
                <NavigationMenuLink href="#popover" onClick={(e) => e.preventDefault()}>
                  <div className="font-medium">Popover</div>
                  <p className="text-xs text-muted-foreground">Floating panels</p>
                </NavigationMenuLink>
                <NavigationMenuLink href="#drawer" onClick={(e) => e.preventDefault()}>
                  <div className="font-medium">Drawer</div>
                  <p className="text-xs text-muted-foreground">Slide-over sheets</p>
                </NavigationMenuLink>
                <NavigationMenuLink href="#field" onClick={(e) => e.preventDefault()}>
                  <div className="font-medium">Field</div>
                  <p className="text-xs text-muted-foreground">Form primitives</p>
                </NavigationMenuLink>
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>

          <NavigationMenuItem>
            <NavigationMenuLink
              href="#docs"
              onClick={(e) => e.preventDefault()}
              className="h-9 justify-center px-3.5 py-2 font-medium"
            >
              Docs
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  )
}
