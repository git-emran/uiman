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
  carousel: [
    { tag: "<Carousel />", desc: "Root region managing slide state, keyboard navigation, and optional autoplay." },
    { tag: "<CarouselContent />", desc: "Scroll-snap viewport and flex track container." },
    { tag: "<CarouselItem />", desc: "Individual slide wrapper supporting full or fractional basis widths." },
    { tag: "<CarouselPrevious /> / <CarouselNext />", desc: "Accessible navigation buttons aligned to horizontal or vertical orientation." },
    { tag: "<CarouselDots />", desc: "Interactive pagination dot indicators for direct slide jumping." },
  ],
  chart: [
    { tag: "<ChartContainer />", desc: "Responsive wrapper injecting CSS color variables from your ChartConfig." },
    { tag: "<BarChart />", desc: "SVG grouped or single bar chart with grid lines and hover tooltips." },
    { tag: "<LineChart />", desc: "SVG line/area chart with crosshair, data points, and hover tooltips." },
    { tag: "<ChartLegend />", desc: "Color-coded series legend derived automatically from ChartConfig." },
  ],
  checkbox: [
    { tag: "<Checkbox />", desc: "Accessible button[role='checkbox'] supporting checked, unchecked, and indeterminate states with optional native form input." },
  ],
  "code-block": [
    { tag: "<CodeBlock />", desc: "Root code viewer with built-in syntax highlighting, line numbers, and line highlights." },
    { tag: "<CodeBlockHeader />", desc: "Header bar displaying filename, language badge, and copy button." },
    { tag: "<CodeBlockContent />", desc: "Scrollable code viewport rendering tokenized lines." },
    { tag: "<CodeBlockCopyButton />", desc: "Clipboard copy button with visual confirmation state." },
  ],
  collapsible: [
    { tag: "<Collapsible />", desc: "Context provider managing controlled or uncontrolled open/closed state." },
    { tag: "<CollapsibleTrigger />", desc: "Accessible toggle button with aria-expanded and optional asChild composition." },
    { tag: "<CollapsibleContent />", desc: "Animated collapsible panel using smooth CSS grid-row transitions." },
  ],
  combobox: [
    { tag: "<Combobox />", desc: "Root state provider managing open state, selected value, and search filtering." },
    { tag: "<ComboboxTrigger />", desc: "Accessible combobox button displaying <ComboboxValue />." },
    { tag: "<ComboboxContent />", desc: "Floating popover with keyboard ArrowUp/ArrowDown/Enter navigation." },
    { tag: "<ComboboxInput />", desc: "Search input inside the popover for filtering options." },
    { tag: "<ComboboxItem />", desc: "Selectable option item with active highlight and check indicator." },
  ],
  command: [
    { tag: "<Command />", desc: "Root command palette managing search, item registration, and keyboard navigation." },
    { tag: "<CommandDialog />", desc: "Modal portal wrapper for Cmd+K / Ctrl+K command palettes." },
    { tag: "<CommandInput />", desc: "Search input bound to the command filter state." },
    { tag: "<CommandGroup />", desc: "Sectioned group that automatically hides when all child items are filtered out." },
    { tag: "<CommandItem />", desc: "Selectable action item supporting keywords, disabled state, and shortcuts." },
  ],
  "context-menu": [
    { tag: "<ContextMenu />", desc: "Context provider managing pointer coordinates and dismissal." },
    { tag: "<ContextMenuTrigger />", desc: "Target region that opens the menu on right-click (onContextMenu)." },
    { tag: "<ContextMenuContent />", desc: "Viewport-clamped portal menu supporting nested submenus." },
    { tag: "<ContextMenuCheckboxItem /> / <ContextMenuRadioItem />", desc: "Stateful toggle and radio selection menu items." },
    { tag: "<ContextMenuSub />", desc: "Hover and click-accessible nested submenu container." },
  ],
  "data-table": [
    { tag: "<DataTable />", desc: "Full-featured table with search, sorting, row selection, column visibility, and pagination." },
    { tag: "<Table /> / <TableHeader /> / <TableBody />", desc: "Composable semantic HTML table primitives styled with design tokens." },
    { tag: "<TableRow /> / <TableHead /> / <TableCell />", desc: "Row, header cell, and data cell wrappers with hover and selection states." },
  ],
  "date-picker": [
    { tag: "<DatePicker />", desc: "Single-date popover picker with clear button and formatted trigger." },
    { tag: "<DateRangePicker />", desc: "Start-to-end date range picker with hover preview highlighting." },
    { tag: "<DatePickerCalendar />", desc: "Standalone month calendar grid with Today quick-jump." },
  ],
  dialog: [
    { tag: "<Dialog />", desc: "Root context provider managing modal open/closed state." },
    { tag: "<DialogTrigger /> / <DialogClose />", desc: "Trigger and close buttons with optional asChild composition." },
    { tag: "<DialogContent />", desc: "Portal modal with backdrop overlay, Escape key handling, and close button." },
    { tag: "<DialogHeader /> / <DialogFooter />", desc: "Structured layout slots for titles, descriptions, and actions." },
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
