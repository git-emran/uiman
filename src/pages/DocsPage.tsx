import { CopyButton } from "@/components/showcase/CopyButton"
import { CodeBlock } from "@/components/showcase/CodeBlock"
import { Terminal, FileCode, Layers } from "lucide-react"

export function DocsPage() {
  const utilsCode = `import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}`

  const cssVariablesCode = `@import "tailwindcss";

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 240 10% 3.9%;
    --card: 0 0% 100%;
    --card-foreground: 240 10% 3.9%;
    --primary: 240 5.9% 10%;
    --primary-foreground: 0 0% 98%;
    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 0 0% 98%;
    --border: 240 5.9% 90%;
    --radius: 0.5rem;
  }

  .dark {
    --background: 240 10% 3.9%;
    --foreground: 0 0% 98%;
    --card: 240 10% 3.9%;
    --card-foreground: 0 0% 98%;
    --primary: 0 0% 98%;
    --primary-foreground: 240 5.9% 10%;
    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 0 0% 98%;
    --border: 240 3.7% 15.9%;
  }
}`

  return (
    <div className="flex flex-col gap-8 max-w-3xl py-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Installation
        </h1>
        <p className="text-base text-muted-foreground">
          How to install dependencies and structure your app for{" "}
          <span className="font-medium text-foreground">uiman</span> components.
        </p>
      </div>

      <div className="relative ml-3 border-l border-border pl-8 space-y-10">
        {/* Step 1 */}
        <section className="relative flex flex-col gap-3">
          <span className="absolute -left-[45px] flex h-6 w-6 items-center justify-center rounded-full border border-border bg-muted text-xs font-semibold text-foreground">
            1
          </span>
          <h2 className="text-lg font-semibold tracking-tight">
            Install dependencies
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Install{" "}
            <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">
              clsx
            </code>
            ,{" "}
            <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">
              tailwind-merge
            </code>
            , and{" "}
            <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">
              class-variance-authority
            </code>{" "}
            to handle dynamic class merging and variants.
          </p>
          <div className="flex items-center justify-between rounded-lg border border-border bg-zinc-950 px-4 py-3 font-mono text-xs text-zinc-100">
            <span>
              npm install clsx tailwind-merge class-variance-authority lucide-react
            </span>
            <CopyButton value="npm install clsx tailwind-merge class-variance-authority lucide-react" />
          </div>
        </section>

        {/* Step 2 */}
        <section className="relative flex flex-col gap-3">
          <span className="absolute -left-[45px] flex h-6 w-6 items-center justify-center rounded-full border border-border bg-muted text-xs font-semibold text-foreground">
            2
          </span>
          <h2 className="text-lg font-semibold tracking-tight">
            Add a cn helper
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Create{" "}
            <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">
              src/lib/utils.ts
            </code>{" "}
            to cleanly merge Tailwind CSS classes.
          </p>
          <div className="overflow-hidden rounded-lg border border-border bg-zinc-950">
            <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-2 text-xs text-zinc-400">
              <span className="flex items-center gap-1.5 font-mono">
                <FileCode className="h-3.5 w-3.5" /> src/lib/utils.ts
              </span>
              <CopyButton value={utilsCode} />
            </div>
            <CodeBlock code={utilsCode} />
          </div>
        </section>

        {/* Step 3 */}
        <section className="relative flex flex-col gap-3">
          <span className="absolute -left-[45px] flex h-6 w-6 items-center justify-center rounded-full border border-border bg-muted text-xs font-semibold text-foreground">
            3
          </span>
          <h2 className="text-lg font-semibold tracking-tight">
            Configure CSS variables
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Add the base theme tokens to your global stylesheet.
          </p>
          <div className="overflow-hidden rounded-lg border border-border bg-zinc-950">
            <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-2 text-xs text-zinc-400">
              <span className="flex items-center gap-1.5 font-mono">
                <Layers className="h-3.5 w-3.5" /> src/index.css
              </span>
              <CopyButton value={cssVariablesCode} />
            </div>
            <CodeBlock code={cssVariablesCode} />
          </div>
        </section>

        {/* Step 4 */}
        <section className="relative flex flex-col gap-3">
          <span className="absolute -left-[45px] flex h-6 w-6 items-center justify-center rounded-full border border-border bg-muted text-xs font-semibold text-foreground">
            4
          </span>
          <h2 className="text-lg font-semibold tracking-tight">
            Add components
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Copy any component into{" "}
            <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">
              src/components/ui/
            </code>{" "}
            or run the CLI:
          </p>
          <div className="flex items-center justify-between rounded-lg border border-border bg-zinc-950 px-4 py-3 font-mono text-xs text-zinc-100">
            <div className="flex items-center gap-2">
              <Terminal className="h-4 w-4 text-zinc-400" />
              <span>npx uiman add card</span>
            </div>
            <CopyButton value="npx uiman add card" />
          </div>
        </section>
      </div>
    </div>
  )
}
