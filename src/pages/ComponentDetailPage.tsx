import { getRegistryItem } from "@/registry"
import { ComponentPreview } from "@/components/showcase/ComponentPreview"
import { AlertCircle } from "lucide-react"

interface ComponentDetailPageProps {
  componentName: string
}

export function ComponentDetailPage({ componentName }: ComponentDetailPageProps) {
  const item = getRegistryItem(componentName)

  if (!item) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] gap-4 text-center">
        <AlertCircle className="h-12 w-12 text-destructive animate-bounce" />
        <h2 className="text-2xl font-bold">Component Not Found</h2>
        <p className="text-sm text-muted-foreground">
          The requested component "{componentName}" could not be found in the registry.
        </p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-8 max-w-5xl py-6">
      {/* Component Header Metadata */}
      <div className="flex flex-col gap-2 border-b border-border pb-6">
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary border border-primary/20">
            {item.category}
          </span>
          {item.dependencies.length > 0 && (
            <span className="text-xs text-muted-foreground font-mono">
              Deps: {item.dependencies.join(", ")}
            </span>
          )}
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{item.title}</h1>
        <p className="text-base text-muted-foreground max-w-3xl leading-relaxed">{item.description}</p>
      </div>

      {/* Main Preview with Code & Usage Tabs */}
      <ComponentPreview
        name={item.name}
        title={item.title}
        description={item.description}
        cliCommand={item.cliCommand}
        demoComponent={item.demoComponent}
        sourceCode={item.sourceCode}
        usageCode={item.usageCode}
      />

      {/* Component Subcomponents breakdown */}
      <section className="flex flex-col gap-4 mt-6">
        <h3 className="text-xl font-bold tracking-tight">Anatomy & Architecture</h3>
        <p className="text-sm text-muted-foreground">
          This component is composed of standard subcomponents that can be imported and styled independently:
        </p>
        <div className="rounded-xl border border-border bg-card p-6 shadow-xs">
          {item.name === "card" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs">
              <div className="p-3 border rounded-lg bg-muted/30">
                <span className="font-bold text-primary">&lt;Card /&gt;</span>
                <p className="text-muted-foreground font-sans mt-1">Main container div with rounded border and card background token.</p>
              </div>
              <div className="p-3 border rounded-lg bg-muted/30">
                <span className="font-bold text-primary">&lt;CardHeader /&gt;</span>
                <p className="text-muted-foreground font-sans mt-1">Header wrapper flex box for titles and descriptions.</p>
              </div>
              <div className="p-3 border rounded-lg bg-muted/30">
                <span className="font-bold text-primary">&lt;CardTitle /&gt;</span>
                <p className="text-muted-foreground font-sans mt-1">H3 element styled with bold typography.</p>
              </div>
              <div className="p-3 border rounded-lg bg-muted/30">
                <span className="font-bold text-primary">&lt;CardContent /&gt;</span>
                <p className="text-muted-foreground font-sans mt-1">Main content body padding wrapper.</p>
              </div>
            </div>
          )}

          {item.name === "alert-dialog" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs">
              <div className="p-3 border rounded-lg bg-muted/30">
                <span className="font-bold text-primary">&lt;AlertDialog /&gt;</span>
                <p className="text-muted-foreground font-sans mt-1">Context provider managing modal open/close state.</p>
              </div>
              <div className="p-3 border rounded-lg bg-muted/30">
                <span className="font-bold text-primary">&lt;AlertDialogContent /&gt;</span>
                <p className="text-muted-foreground font-sans mt-1">Modal overlay portal, ESC key handler, focus trap container.</p>
              </div>
              <div className="p-3 border rounded-lg bg-muted/30">
                <span className="font-bold text-primary">&lt;AlertDialogAction /&gt;</span>
                <p className="text-muted-foreground font-sans mt-1">Primary action trigger button that executes callback and closes dialog.</p>
              </div>
              <div className="p-3 border rounded-lg bg-muted/30">
                <span className="font-bold text-primary">&lt;AlertDialogCancel /&gt;</span>
                <p className="text-muted-foreground font-sans mt-1">Dismissal button that safely closes dialog.</p>
              </div>
            </div>
          )}

          {item.name !== "card" && item.name !== "alert-dialog" && (
            <div className="p-4 rounded-lg bg-muted/30 font-mono text-xs">
              <span className="font-bold text-primary">&lt;{item.title.replace(/\s+/g, '')} /&gt;</span>
              <p className="text-muted-foreground font-sans mt-1">
                {item.description} Standalone primitive component styled with design system tokens and customizable via standard HTML props.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
