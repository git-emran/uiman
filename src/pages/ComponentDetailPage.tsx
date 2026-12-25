import { getRegistryItem } from "@/registry"
import { ComponentPreview } from "@/components/showcase/ComponentPreview"
import { AlertCircle } from "lucide-react"

interface ComponentDetailPageProps {
  componentName: string
}

const COMPONENT_ANATOMY: Record<string, Array<{ tag: string; desc: string }>> = {
  card: [
    { tag: "<Card />", desc: "Main container div with rounded border and card background token." },
    { tag: "<CardHeader />", desc: "Header wrapper flex box for titles and descriptions." },
    { tag: "<CardTitle />", desc: "H3 element styled with bold typography." },
    { tag: "<CardContent />", desc: "Main content body padding wrapper." },
  ],
  "alert-dialog": [
    { tag: "<AlertDialog />", desc: "Context provider managing modal open/close state." },
    { tag: "<AlertDialogContent />", desc: "Modal overlay portal, ESC key handler, focus trap container." },
    { tag: "<AlertDialogAction />", desc: "Primary action trigger button that executes callback and closes dialog." },
    { tag: "<AlertDialogCancel />", desc: "Dismissal button that safely closes dialog." },
  ],
  "aspect-ratio": [
    { tag: "<AspectRatio />", desc: "Responsive container that enforces a fixed width-to-height ratio via CSS aspect-ratio." },
  ],
  attachment: [
    { tag: "<Attachments />", desc: "Layout container supporting grid, inline, and list display variants." },
    { tag: "<Attachment />", desc: "Item wrapper providing file metadata and remove callback context." },
    { tag: "<AttachmentPreview />", desc: "Renders an image thumbnail or automatic file-type icon." },
    { tag: "<AttachmentInfo />", desc: "Displays truncated filename, file size, and media type." },
    { tag: "<AttachmentRemove />", desc: "Accessible button for dismissing or removing an attachment." },
  ],
  avatar: [
    { tag: "<Avatar />", desc: "Circular frame with size variants (sm, default, lg, xl) and loading state context." },
    { tag: "<AvatarImage />", desc: "Image element that fades in on load and delegates to fallback on error." },
    { tag: "<AvatarFallback />", desc: "Displays user initials or icon while loading or when image is unavailable." },
    { tag: "<AvatarBadge />", desc: "Status indicator dot (online, away, busy, offline) anchored to the corner." },
    { tag: "<AvatarGroup />", desc: "Overlapping stack container with <AvatarGroupCount /> overflow pill." },
  ],
  badge: [
    { tag: "<Badge />", desc: "Inline status pill with semantic variants (default, secondary, outline, destructive, success, warning) and sizes." },
  ],
  breadcrumb: [
    { tag: "<Breadcrumb />", desc: "Accessible <nav aria-label='breadcrumb'> root landmark." },
    { tag: "<BreadcrumbList />", desc: "Ordered list container with responsive wrapping and muted text." },
    { tag: "<BreadcrumbItem />", desc: "Individual breadcrumb item wrapper." },
    { tag: "<BreadcrumbLink />", desc: "Interactive anchor link with optional asChild composition." },
    { tag: "<BreadcrumbPage />", desc: "Current active page indicator with aria-current='page'." },
    { tag: "<BreadcrumbSeparator />", desc: "Decorative separator defaulting to ChevronRight." },
  ],
  bubble: [
    { tag: "<Bubble />", desc: "Root chat row supporting start/end placement, surface variants, and shapes." },
    { tag: "<BubbleAvatar />", desc: "Circular sender avatar with automatic fallback support." },
    { tag: "<BubbleBody />", desc: "Column wrapper aligning header, content, and footer to placement." },
    { tag: "<BubbleHeader />", desc: "Optional sender name and timestamp metadata row." },
    { tag: "<BubbleContent />", desc: "Styled message surface with built-in animated typing indicator." },
    { tag: "<BubbleFooter />", desc: "Action bar slot for copy, feedback, or regenerate controls." },
  ],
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

  const anatomyItems = COMPONENT_ANATOMY[item.name]

  return (
    <div className="flex flex-col gap-8 max-w-4xl py-6">
      {/* Component Header Metadata */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span>Components</span>
          <span>/</span>
          <span className="text-foreground font-medium">{item.title}</span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{item.title}</h1>
        <p className="text-base text-muted-foreground max-w-2xl leading-relaxed">{item.description}</p>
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
          {anatomyItems ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs">
              {anatomyItems.map((part) => (
                <div key={part.tag} className="p-3 border rounded-lg bg-muted/30">
                  <span className="font-bold text-primary">{part.tag}</span>
                  <p className="text-muted-foreground font-sans mt-1">{part.desc}</p>
                </div>
              ))}
            </div>
          ) : (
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
