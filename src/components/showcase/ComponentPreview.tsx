import * as React from "react"
import { CopyButton } from "./CopyButton"
import { CodeBlock } from "./CodeBlock"
import { cn } from "@/lib/utils"
import { Terminal } from "lucide-react"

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
  cliCommand,
  demoComponent: DemoComponent,
  sourceCode,
  usageCode,
}: ComponentPreviewProps) {
  const [activeTab, setActiveTab] = React.useState<"preview" | "code" | "usage">("preview")

  return (
    <div className="flex flex-col space-y-4">
      {/* CLI Installation Bar */}
      <div className="flex items-center justify-between rounded-lg border border-border bg-muted/40 px-4 py-2.5 font-mono text-xs">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Terminal className="h-3.5 w-3.5 text-foreground/70" />
          <span className="text-foreground">{cliCommand}</span>
        </div>
        <CopyButton value={cliCommand} label="Copy" />
      </div>

      {/* Underline Tab Bar */}
      <div className="flex items-center justify-between border-b border-border">
        <div className="flex items-center gap-4">
          {(
            [
              { id: "preview", label: "Preview" },
              { id: "code", label: "Code" },
              { id: "usage", label: "Usage" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "relative pb-2.5 text-sm font-medium transition-colors cursor-pointer",
                activeTab === tab.id
                  ? "text-foreground after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="pb-1.5">
          <CopyButton
            value={
              activeTab === "code"
                ? sourceCode
                : activeTab === "usage"
                  ? usageCode
                  : cliCommand
            }
            label={activeTab === "preview" ? "Copy CLI" : "Copy Code"}
          />
        </div>
      </div>

      {/* Tab Content */}
      <div className="overflow-hidden rounded-lg border border-border bg-card">
        {activeTab === "preview" && (
          <div className="flex min-h-[350px] w-full items-center justify-center bg-background p-6 sm:p-10">
            <DemoComponent />
          </div>
        )}

        {activeTab === "code" && <CodeBlock code={sourceCode} />}

        {activeTab === "usage" && <CodeBlock code={usageCode} />}
      </div>
    </div>
  )
}
