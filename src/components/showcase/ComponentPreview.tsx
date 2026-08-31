import * as React from "react"
import { CopyButton } from "./CopyButton"
import { cn } from "@/lib/utils"
import { Terminal, Code2, Eye, FileCode } from "lucide-react"

interface ComponentPreviewProps {
  name: string
  title: string
  description: string
  cliCommand: string
  demoComponent: React.ComponentType
  sourceCode: string
  usageCode: string
}

export function ComponentPreview({
  title,
  description,
  cliCommand,
  demoComponent: DemoComponent,
  sourceCode,
  usageCode,
}: ComponentPreviewProps) {
  const [activeTab, setActiveTab] = React.useState<"preview" | "code" | "usage">("preview")

  return (
    <div className="group relative my-6 flex flex-col space-y-4">
      <div className="flex flex-col gap-1">
        <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>

      {/* CLI Installation Bar */}
      <div className="flex items-center justify-between rounded-lg border border-border bg-muted/40 px-4 py-2.5 font-mono text-xs">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Terminal className="h-4 w-4 text-primary" />
          <span className="text-foreground font-semibold">$</span>
          <span>{cliCommand}</span>
        </div>
        <CopyButton value={cliCommand} label="Copy CLI" />
      </div>

      {/* Tab Switcher & Code Preview Header */}
      <div className="relative rounded-xl border border-border bg-card shadow-xs overflow-hidden">
        <div className="flex items-center justify-between border-b border-border bg-muted/20 px-4 py-2">
          <div className="flex items-center space-x-1 rounded-md bg-muted/60 p-1">
            <button
              onClick={() => setActiveTab("preview")}
              className={cn(
                "flex items-center gap-1.5 rounded-sm px-3 py-1.5 text-xs font-medium transition-all cursor-pointer",
                activeTab === "preview"
                  ? "bg-background text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Eye className="h-3.5 w-3.5" />
              Preview
            </button>
            <button
              onClick={() => setActiveTab("code")}
              className={cn(
                "flex items-center gap-1.5 rounded-sm px-3 py-1.5 text-xs font-medium transition-all cursor-pointer",
                activeTab === "code"
                  ? "bg-background text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Code2 className="h-3.5 w-3.5" />
              Component Code
            </button>
            <button
              onClick={() => setActiveTab("usage")}
              className={cn(
                "flex items-center gap-1.5 rounded-sm px-3 py-1.5 text-xs font-medium transition-all cursor-pointer",
                activeTab === "usage"
                  ? "bg-background text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <FileCode className="h-3.5 w-3.5" />
              Usage Example
            </button>
          </div>

          <CopyButton
            value={activeTab === "code" ? sourceCode : activeTab === "usage" ? usageCode : cliCommand}
            label={activeTab === "preview" ? "Copy CLI" : "Copy Code"}
          />
        </div>

        {/* Tab Content */}
        <div className="relative">
          {activeTab === "preview" && (
            <div className="flex min-h-[350px] w-full items-center justify-center p-10 bg-background/50 rounded-b-xl border-t-0">
              <DemoComponent />
            </div>
          )}

          {activeTab === "code" && (
            <div className="relative max-h-[500px] overflow-y-auto p-4 bg-zinc-950 dark:bg-zinc-950/90 text-zinc-100 font-mono text-xs leading-relaxed">
              <pre className="overflow-x-auto">
                <code>{sourceCode}</code>
              </pre>
            </div>
          )}

          {activeTab === "usage" && (
            <div className="relative max-h-[500px] overflow-y-auto p-4 bg-zinc-950 dark:bg-zinc-950/90 text-zinc-100 font-mono text-xs leading-relaxed">
              <pre className="overflow-x-auto">
                <code>{usageCode}</code>
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
