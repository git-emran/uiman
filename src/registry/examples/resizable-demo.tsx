import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/registry/components/ui/resizable"

export function ResizableDemo() {
  return (
    <div className="w-full max-w-md mx-auto p-4">
      <ResizablePanelGroup
        direction="horizontal"
        className="min-h-[200px] rounded-xl border border-border bg-card"
      >
        <ResizablePanel defaultSize={45} minSize={20}>
          <div className="flex h-full items-center justify-center p-4 text-sm font-medium">
            Sidebar
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={55} minSize={25}>
          <ResizablePanelGroup direction="vertical">
            <ResizablePanel defaultSize={50} minSize={25}>
              <div className="flex h-full items-center justify-center p-4 text-sm font-medium">
                Editor
              </div>
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize={50} minSize={25}>
              <div className="flex h-full items-center justify-center p-4 text-sm font-medium text-muted-foreground">
                Terminal
              </div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}
