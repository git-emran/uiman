import { getRegistryItem } from "@/registry"
import { getComponentDoc } from "@/registry/docs"
import { ComponentExample } from "@/components/showcase/ComponentExample"
import { InstallationTabs } from "@/components/showcase/InstallationTabs"
import { ApiReference } from "@/components/showcase/ApiReference"
import { VariantsSection } from "@/components/showcase/VariantsSection"
import { CodeBlock } from "@/components/showcase/CodeBlock"
import { CopyButton } from "@/components/showcase/CopyButton"
import { TableOfContents, type TocItem } from "@/components/docs/TableOfContents"
import { AlertCircle } from "lucide-react"

interface ComponentDetailPageProps {
  componentName: string
}

export function ComponentDetailPage({ componentName }: ComponentDetailPageProps) {
  const item = getRegistryItem(componentName)
  const doc = getComponentDoc(componentName)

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

  const tocItems: TocItem[] = [
    { id: "installation", label: "Installation" },
    ...(doc
      ? [
          { id: "usage", label: "Usage" },
          ...(doc.examples.length > 0
            ? [
                { id: "examples", label: "Examples" },
                ...doc.examples.map((ex) => ({
                  id: `example-${ex.id}`,
                  label: ex.title,
                  level: 2,
                })),
              ]
            : []),
          ...(doc.variants && doc.variants.length > 0
            ? [{ id: "variants", label: "Variants" }]
            : []),
          { id: "api-reference", label: "API Reference" },
        ]
      : []),
  ]

  return (
    <div className="flex gap-10 py-6">
      <div className="flex-1 min-w-0 max-w-4xl flex flex-col gap-10">
        {/* Component Header */}
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>Docs</span>
            <span>/</span>
            <span>Components</span>
            <span>/</span>
            <span className="text-foreground font-medium">{item.title}</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{item.title}</h1>
          <p className="text-base text-muted-foreground max-w-2xl leading-relaxed">
            {item.description}
          </p>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
              {item.category}
            </span>
            {item.dependencies.length > 0 && (
              <span className="text-xs text-muted-foreground font-mono">
                {item.dependencies.join(" · ")}
              </span>
            )}
          </div>
        </div>

        {/* Hero Preview */}
        <ComponentExample
          component={item.demoComponent}
          code={item.usageCode}
          minHeight="min-h-[320px]"
        />

        {/* Installation */}
        <section id="installation" className="scroll-mt-24 flex flex-col gap-4">
          <h2 className="border-b border-border pb-2 text-2xl font-bold tracking-tight">
            Installation
          </h2>
          <InstallationTabs
            name={item.name}
            cliCommand={item.cliCommand}
            dependencies={item.dependencies}
            sourceCode={item.sourceCode}
          />
        </section>

        {/* Usage */}
        {doc && (
          <section id="usage" className="scroll-mt-24 flex flex-col gap-4">
            <h2 className="border-b border-border pb-2 text-2xl font-bold tracking-tight">
              Usage
            </h2>
            <div className="flex flex-col gap-3">
              <div className="overflow-hidden rounded-lg border border-border">
                <div className="flex items-center justify-between border-b border-border bg-muted/40 px-4 py-2">
                  <span className="font-mono text-xs text-muted-foreground">Import</span>
                  <CopyButton value={doc.usage.imports} label="Copy" />
                </div>
                <CodeBlock code={doc.usage.imports} />
              </div>

              <div className="overflow-hidden rounded-lg border border-border">
                <div className="flex items-center justify-between border-b border-border bg-muted/40 px-4 py-2">
                  <span className="font-mono text-xs text-muted-foreground">JSX</span>
                  <CopyButton value={doc.usage.code} label="Copy" />
                </div>
                <CodeBlock code={doc.usage.code} />
              </div>
            </div>
          </section>
        )}

        {/* Examples */}
        {doc && doc.examples.length > 0 && (
          <section id="examples" className="scroll-mt-24 flex flex-col gap-8">
            <h2 className="border-b border-border pb-2 text-2xl font-bold tracking-tight">
              Examples
            </h2>
            {doc.examples.map((ex) => (
              <div
                key={ex.id}
                id={`example-${ex.id}`}
                className="scroll-mt-24 flex flex-col gap-3"
              >
                <div className="flex flex-col gap-1">
                  <h3 className="text-lg font-semibold tracking-tight">{ex.title}</h3>
                  {ex.description && (
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {ex.description}
                    </p>
                  )}
                </div>
                <ComponentExample
                  component={ex.component}
                  code={ex.code}
                  minHeight="min-h-[200px]"
                />
              </div>
            ))}
          </section>
        )}

        {/* Variants */}
        {doc && doc.variants && doc.variants.length > 0 && (
          <section id="variants" className="scroll-mt-24 flex flex-col gap-6">
            <h2 className="border-b border-border pb-2 text-2xl font-bold tracking-tight">
              Variants
            </h2>
            <VariantsSection variants={doc.variants} />
          </section>
        )}

        {/* API Reference */}
        {doc && (
          <section id="api-reference" className="scroll-mt-24 flex flex-col gap-4">
            <h2 className="border-b border-border pb-2 text-2xl font-bold tracking-tight">
              API Reference
            </h2>
            <ApiReference
              api={doc.api}
              accessibility={doc.accessibility}
              notes={doc.notes}
            />
          </section>
        )}
      </div>

      <TableOfContents items={tocItems} />
    </div>
  )
}
