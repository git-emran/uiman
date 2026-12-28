import * as React from "react"
import { CopyButton } from "./CopyButton"
import { CodeBlock } from "./CodeBlock"
import { cn } from "@/lib/utils"

interface ComponentExampleProps {
  component: React.ComponentType
  code: string
  minHeight?: string
  className?: string
}

export function ComponentExample({
  component: DemoComponent,
  code,
  minHeight = "min-h-[260px]",
  className,
}: ComponentExampleProps) {
  const [activeTab, setActiveTab] = React.useState<"preview" | "code">("preview")

  return (
    <div className={cn("flex flex-col space-y-3", className)}>
      <div className="flex items-center justify-between border-b border-border">
        <div className="flex items-center gap-4">
          {(
            [
              { id: "preview", label: "Preview" },
              { id: "code", label: "Code" },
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
          <CopyButton value={code} label="Copy Code" />
        </div>
      </div>

      <div className="overflow-hidden rounded-lg border border-border bg-card">
        {activeTab === "preview" ? (
          <div
            className={cn(
              "flex w-full items-center justify-center bg-background p-6 sm:p-10",
              minHeight
            )}
          >
            <DemoComponent />
          </div>
        ) : (
          <CodeBlock code={code} />
        )}
      </div>
    </div>
  )
}
