import { Kbd, KbdGroup } from "@/registry/components/ui/kbd"

export function KbdDemo() {
  return (
    <div className="flex flex-col items-center gap-4 p-4">
      <div className="flex flex-wrap items-center justify-center gap-6">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span>Command Menu</span>
          <KbdGroup>
            <Kbd>⌘</Kbd>
            <Kbd>K</Kbd>
          </KbdGroup>
        </div>

        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span>Save</span>
          <KbdGroup>
            <Kbd>Ctrl</Kbd>
            <span>+</span>
            <Kbd>S</Kbd>
          </KbdGroup>
        </div>

        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span>Close</span>
          <Kbd>Esc</Kbd>
        </div>
      </div>
    </div>
  )
}
