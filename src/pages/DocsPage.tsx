import { CopyButton } from "@/components/showcase/CopyButton"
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
    --card: 240 10% 5%;
    --card-foreground: 0 0% 98%;
    --primary: 0 0% 98%;
    --primary-foreground: 240 5.9% 10%;
    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 0 0% 98%;
    --border: 240 3.7% 15.9%;
  }
}`

  return (
    <div className="flex flex-col gap-10 max-w-4xl py-6">
      <div className="flex flex-col gap-2 border-b border-border pb-6">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          Installation & Architecture Guide
        </h1>
        <p className="text-muted-foreground">
          How to integrate <span className="font-semibold text-foreground">uiman</span> components into any React project.
        </p>
      </div>

      {/* Step 1: Install Dependencies */}
      <section className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-xs">
            1
          </div>
          <h2 className="text-xl font-bold">Install Core Dependencies</h2>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Install <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">clsx</code>, <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">tailwind-merge</code>, and <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">class-variance-authority</code> to handle dynamic class merging.
        </p>
        <div className="flex items-center justify-between rounded-xl border border-border bg-zinc-950 p-4 font-mono text-xs text-zinc-100">
          <span>npm install clsx tailwind-merge class-variance-authority lucide-react</span>
          <CopyButton value="npm install clsx tailwind-merge class-variance-authority lucide-react" />
        </div>
      </section>

      {/* Step 2: Utility Helper */}
      <section className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-xs">
            2
          </div>
          <h2 className="text-xl font-bold">Add Utility Helper (`src/lib/utils.ts`)</h2>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Create the <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">cn</code> helper function to cleanly merge Tailwind CSS classes.
        </p>
        <div className="relative rounded-xl border border-border bg-zinc-950 p-4 font-mono text-xs text-zinc-100 overflow-x-auto">
          <div className="flex items-center justify-between pb-3 border-b border-zinc-800 text-zinc-400 mb-3">
            <span className="flex items-center gap-1.5"><FileCode className="h-4 w-4" /> src/lib/utils.ts</span>
            <CopyButton value={utilsCode} />
          </div>
          <pre><code>{utilsCode}</code></pre>
        </div>
      </section>

      {/* Step 3: CSS Variables Theme Setup */}
      <section className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-xs">
            3
          </div>
          <h2 className="text-xl font-bold">Configure CSS Variables (`src/index.css`)</h2>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Add the base theme design tokens to your global CSS stylesheet.
        </p>
        <div className="relative rounded-xl border border-border bg-zinc-950 p-4 font-mono text-xs text-zinc-100 overflow-x-auto max-h-[350px]">
          <div className="flex items-center justify-between pb-3 border-b border-zinc-800 text-zinc-400 mb-3">
            <span className="flex items-center gap-1.5"><Layers className="h-4 w-4" /> src/index.css</span>
            <CopyButton value={cssVariablesCode} />
          </div>
          <pre><code>{cssVariablesCode}</code></pre>
        </div>
      </section>

      {/* Step 4: Add Component */}
      <section className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-xs">
            4
          </div>
          <h2 className="text-xl font-bold">Add Components To Your Project</h2>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">
          You can now copy any component from our registry directly into your <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">src/components/ui/</code> directory or run the CLI add command:
        </p>
        <div className="flex items-center justify-between rounded-xl border border-border bg-zinc-950 p-4 font-mono text-xs text-zinc-100">
          <div className="flex items-center gap-2">
            <Terminal className="h-4 w-4 text-primary" />
            <span>npx uiman add card</span>
          </div>
          <CopyButton value="npx uiman add card" />
        </div>
      </section>
    </div>
  )
}
