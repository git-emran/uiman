import * as React from "react"
import { CopyButton } from "./CopyButton"
import { CodeBlock } from "./CodeBlock"
import { cn } from "@/lib/utils"
import { Terminal } from "lucide-react"

interface InstallationTabsProps {
  name: string
  cliCommand: string
  dependencies: string[]
  sourceCode: string
}

type PackageManager = "npm" | "pnpm" | "yarn" | "bun"

export function InstallationTabs({
  name,
  cliCommand,
  dependencies,
  sourceCode,
}: InstallationTabsProps) {
  const [method, setMethod] = React.useState<"cli" | "manual">("cli")
  const [pm, setPm] = React.useState<PackageManager>("npm")

  const componentSlug = cliCommand.replace(/^npx\s+uiman\s+add\s+/, "").trim() || name

  const pmCommands: Record<PackageManager, string> = {
    npm: `npx uiman add ${componentSlug}`,
    pnpm: `pnpm dlx uiman add ${componentSlug}`,
    yarn: `yarn dlx uiman add ${componentSlug}`,
    bun: `bunx --bun uiman add ${componentSlug}`,
  }

  const installDepsCmd =
    dependencies.length > 0 ? `npm install ${dependencies.join(" ")}` : ""

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-4 border-b border-border">
        {(
          [
            { id: "cli", label: "CLI" },
            { id: "manual", label: "Manual" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setMethod(tab.id)}
            className={cn(
              "relative pb-2.5 text-sm font-medium transition-colors cursor-pointer",
              method === tab.id
                ? "text-foreground after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {method === "cli" ? (
        <div className="overflow-hidden rounded-lg border border-border bg-zinc-950 text-zinc-100">
          <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-900/60 px-3 py-2">
            <div className="flex items-center gap-1">
              <Terminal className="mr-1.5 h-3.5 w-3.5 text-zinc-400" />
              {(["npm", "pnpm", "yarn", "bun"] as const).map((manager) => (
                <button
                  key={manager}
                  type="button"
                  onClick={() => setPm(manager)}
                  className={cn(
                    "rounded px-2 py-0.5 text-xs font-mono transition-colors cursor-pointer",
                    pm === manager
                      ? "bg-zinc-800 text-zinc-100 font-semibold"
                      : "text-zinc-400 hover:text-zinc-200"
                  )}
                >
                  {manager}
                </button>
              ))}
            </div>
            <CopyButton
              value={pmCommands[pm]}
              label="Copy"
              className="border-zinc-700 bg-zinc-900 text-zinc-200 hover:bg-zinc-800"
            />
          </div>
          <div className="overflow-x-auto px-4 py-3 font-mono text-xs sm:text-sm">
            <span>{pmCommands[pm]}</span>
          </div>
        </div>
      ) : (
        <div className="relative ml-3 border-l border-border pl-6 space-y-6 py-1">
          {dependencies.length > 0 && (
            <div className="relative flex flex-col gap-2">
              <span className="absolute -left-[35px] flex h-5 w-5 items-center justify-center rounded-full border border-border bg-muted text-[11px] font-semibold text-foreground">
                1
              </span>
              <h4 className="text-sm font-semibold">Install the following dependencies</h4>
              <div className="flex items-center justify-between rounded-lg border border-border bg-zinc-950 px-4 py-2.5 font-mono text-xs text-zinc-100">
                <span className="overflow-x-auto">{installDepsCmd}</span>
                <CopyButton
                  value={installDepsCmd}
                  label="Copy"
                  className="ml-3 shrink-0 border-zinc-700 bg-zinc-900 text-zinc-200 hover:bg-zinc-800"
                />
              </div>
            </div>
          )}

          <div className="relative flex flex-col gap-2">
            <span className="absolute -left-[35px] flex h-5 w-5 items-center justify-center rounded-full border border-border bg-muted text-[11px] font-semibold text-foreground">
              {dependencies.length > 0 ? 2 : 1}
            </span>
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-sm font-semibold">
                Copy and paste the following code into your project
              </h4>
              <CopyButton value={sourceCode} label="Copy Code" />
            </div>
            <p className="text-xs text-muted-foreground">
              Save to{" "}
              <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-foreground">
                src/components/ui/{name}.tsx
              </code>
            </p>
            <div className="overflow-hidden rounded-lg border border-border">
              <CodeBlock code={sourceCode} />
            </div>
          </div>

          <div className="relative flex flex-col gap-1">
            <span className="absolute -left-[35px] flex h-5 w-5 items-center justify-center rounded-full border border-border bg-muted text-[11px] font-semibold text-foreground">
              {dependencies.length > 0 ? 3 : 2}
            </span>
            <h4 className="text-sm font-semibold">
              Update the import paths to match your project setup
            </h4>
            <p className="text-xs text-muted-foreground">
              Ensure <code className="rounded bg-muted px-1 py-0.5 font-mono">@/lib/utils</code>{" "}
              resolves to your <code className="rounded bg-muted px-1 py-0.5 font-mono">cn</code>{" "}
              utility helper.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
