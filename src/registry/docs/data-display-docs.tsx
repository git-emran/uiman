import { Button } from "@/components/ui/button"
import {
  Attachment,
  AttachmentInfo,
  AttachmentPreview,
  AttachmentRemove,
  Attachments,
} from "@/registry/components/ui/attachment"
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
} from "@/registry/components/ui/avatar"
import { Badge } from "@/registry/components/ui/badge"
import {
  Bubble,
  BubbleAvatar,
  BubbleBody,
  BubbleContent,
  BubbleFooter,
  BubbleHeader,
} from "@/registry/components/ui/bubble"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselDots,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/registry/components/ui/carousel"
import {
  BarChart,
  ChartContainer,
  ChartLegend,
  LineChart,
  type ChartConfig,
} from "@/registry/components/ui/chart"
import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
} from "@/registry/components/ui/code-block"
import { DataTable, type ColumnDef } from "@/registry/components/ui/data-table"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/registry/components/ui/empty"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@/registry/components/ui/item"
import { Kbd, KbdGroup } from "@/registry/components/ui/kbd"
import { Marker, MarkerIcon, MarkerLabel, MarkerPin } from "@/registry/components/ui/marker"
import {
  Message,
  MessageAction,
  MessageActions,
  MessageAvatar,
  MessageContent,
  MessageTimestamp,
} from "@/registry/components/ui/message"
import { Progress, ProgressLabel, ProgressValue } from "@/registry/components/ui/progress"
import { Skeleton } from "@/registry/components/ui/skeleton"
import { Spinner } from "@/registry/components/ui/spinner"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/registry/components/ui/table"
import {
  Trace,
  TraceHeader,
  TraceList,
  TraceStep,
  TraceStepContent,
  TraceStepTrigger,
  TraceSummary,
  TraceTitle,
} from "@/registry/components/ui/trace"
import {
  TypographyBlockquote,
  TypographyH3,
  TypographyInlineCode,
  TypographyLead,
  TypographyP,
} from "@/registry/components/ui/typography"
import { Bell, Copy, FolderOpen, Inbox, MapPin, ThumbsUp } from "lucide-react"
import type { ComponentDoc } from "./types"

const sampleChartConfig: ChartConfig = {
  desktop: { label: "Desktop", color: "hsl(var(--primary))" },
  mobile: { label: "Mobile", color: "hsl(217 91% 60%)" },
}

const sampleChartData = [
  { month: "Jan", desktop: 186, mobile: 80 },
  { month: "Feb", desktop: 305, mobile: 200 },
  { month: "Mar", desktop: 237, mobile: 120 },
  { month: "Apr", desktop: 273, mobile: 190 },
]

interface PaymentRow extends Record<string, unknown> {
  id: string
  status: string
  email: string
  amount: string
}

const paymentColumns: ColumnDef<PaymentRow>[] = [
  { id: "status", accessorKey: "status", header: "Status", sortable: true },
  { id: "email", accessorKey: "email", header: "Email", sortable: true },
  { id: "amount", accessorKey: "amount", header: "Amount", align: "right", sortable: true },
]

const paymentData: PaymentRow[] = [
  { id: "1", status: "Paid", email: "ken99@example.com", amount: "$316.00" },
  { id: "2", status: "Pending", email: "abe45@example.com", amount: "$242.00" },
  { id: "3", status: "Paid", email: "monserrat44@example.com", amount: "$837.00" },
]

export const dataDisplayDocs: Record<string, ComponentDoc> = {
  card: {
    usage: {
      imports: `import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"`,
      code: `<Card>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
    <CardDescription>Card Description</CardDescription>
  </CardHeader>
  <CardContent>
    <p>Card Content</p>
  </CardContent>
  <CardFooter>
    <p>Card Footer</p>
  </CardFooter>
</Card>`,
    },
    examples: [
      {
        id: "with-form",
        title: "Notifications Card",
        description: "Compose CardHeader, CardContent, and CardFooter for structured settings or forms.",
        component: () => (
          <Card className="w-full max-w-sm">
            <CardHeader>
              <CardTitle>Create project</CardTitle>
              <CardDescription>Deploy your new project in one-click.</CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Configure your repository and environment variables before deploying.
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline" size="sm">Cancel</Button>
              <Button size="sm">Deploy</Button>
            </CardFooter>
          </Card>
        ),
        code: `<Card className="w-full max-w-sm">
  <CardHeader>
    <CardTitle>Create project</CardTitle>
    <CardDescription>Deploy your new project in one-click.</CardDescription>
  </CardHeader>
  <CardContent>
    Configure your repository and environment variables before deploying.
  </CardContent>
  <CardFooter className="flex justify-between">
    <Button variant="outline" size="sm">Cancel</Button>
    <Button size="sm">Deploy</Button>
  </CardFooter>
</Card>`,
      },
    ],
    api: [
      { name: "Card", extends: 'React.HTMLAttributes<HTMLDivElement>', description: "Root surface container with rounded border, background, and shadow." },
      { name: "CardHeader", extends: 'React.HTMLAttributes<HTMLDivElement>', description: "Header wrapper flex container for title and description." },
      { name: "CardTitle", extends: 'React.HTMLAttributes<HTMLHeadingElement>', description: "Card heading element." },
      { name: "CardDescription", extends: 'React.HTMLAttributes<HTMLParagraphElement>', description: "Muted subtitle text below CardTitle." },
      { name: "CardContent", extends: 'React.HTMLAttributes<HTMLDivElement>', description: "Main body content wrapper." },
      { name: "CardFooter", extends: 'React.HTMLAttributes<HTMLDivElement>', description: "Footer flex container for actions." },
    ],
  },

  attachment: {
    usage: {
      imports: `import { Attachments, Attachment, AttachmentPreview, AttachmentInfo, AttachmentRemove } from "@/components/ui/attachment"`,
      code: `<Attachments variant="list">
  <Attachment data={{ id: "1", filename: "report.pdf", mediaType: "application/pdf", size: "1.2 MB" }}>
    <AttachmentPreview />
    <AttachmentInfo showMediaType />
    <AttachmentRemove />
  </Attachment>
</Attachments>`,
    },
    examples: [
      {
        id: "variants",
        title: "Inline & List Variants",
        description: "Switch between grid, inline, and list layouts using the variant prop on Attachments.",
        component: () => (
          <Attachments variant="list" className="w-full max-w-sm">
            <Attachment
              data={{ id: "1", filename: "architecture.pdf", mediaType: "application/pdf", size: "2.4 MB" }}
              onRemove={() => {}}
            >
              <AttachmentPreview />
              <AttachmentInfo showMediaType />
              <AttachmentRemove />
            </Attachment>
            <Attachment
              data={{ id: "2", filename: "schema.json", mediaType: "application/json", size: "18 KB" }}
              onRemove={() => {}}
            >
              <AttachmentPreview />
              <AttachmentInfo />
              <AttachmentRemove />
            </Attachment>
          </Attachments>
        ),
        code: `<Attachments variant="list">
  <Attachment data={{ id: "1", filename: "architecture.pdf", mediaType: "application/pdf", size: "2.4 MB" }} onRemove={handleRemove}>
    <AttachmentPreview />
    <AttachmentInfo showMediaType />
    <AttachmentRemove />
  </Attachment>
</Attachments>`,
      },
    ],
    variants: [
      {
        name: "variant",
        component: "Attachments",
        default: '"grid"',
        description: "Controls how multiple attachment items are laid out.",
        options: [
          { value: "grid", description: "Wraps attachment tiles in a flexible grid." },
          { value: "inline", description: "Displays compact inline pills." },
          { value: "list", description: "Stacks full-width attachment rows vertically." },
        ],
      },
    ],
    api: [
      {
        name: "Attachments",
        description: "Layout container controlling child attachment presentation.",
        props: [
          { name: "variant", type: '"grid" | "inline" | "list"', default: '"grid"', description: "Display layout for attachments." },
        ],
      },
      {
        name: "Attachment",
        description: "Item wrapper providing AttachmentData and removal callback context.",
        props: [
          { name: "data", type: "AttachmentData", default: "undefined", description: "Metadata object (id, filename, mediaType, size, url)." },
          { name: "onRemove", type: "() => void", default: "undefined", description: "Callback triggered by AttachmentRemove." },
        ],
      },
    ],
  },

  avatar: {
    usage: {
      imports: `import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"`,
      code: `<Avatar>
  <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
  <AvatarFallback>CN</AvatarFallback>
</Avatar>`,
    },
    examples: [
      {
        id: "sizes-badges",
        title: "Sizes & Status Badge",
        description: "Combine size variants with AvatarBadge for online/busy/away indicators.",
        component: () => (
          <div className="flex items-center gap-4">
            <Avatar size="sm">
              <AvatarFallback>SM</AvatarFallback>
            </Avatar>
            <Avatar size="default">
              <AvatarFallback>MD</AvatarFallback>
              <AvatarBadge status="online" />
            </Avatar>
            <Avatar size="lg">
              <AvatarFallback>LG</AvatarFallback>
              <AvatarBadge status="busy" />
            </Avatar>
          </div>
        ),
        code: `<Avatar size="default">
  <AvatarFallback>MD</AvatarFallback>
  <AvatarBadge status="online" />
</Avatar>`,
      },
      {
        id: "group",
        title: "Avatar Group",
        description: "Stack avatars cleanly with AvatarGroup and AvatarGroupCount.",
        component: () => (
          <AvatarGroup>
            <Avatar><AvatarFallback>AL</AvatarFallback></Avatar>
            <Avatar><AvatarFallback>BK</AvatarFallback></Avatar>
            <Avatar><AvatarFallback>CM</AvatarFallback></Avatar>
            <AvatarGroupCount>+4</AvatarGroupCount>
          </AvatarGroup>
        ),
        code: `<AvatarGroup>
  <Avatar><AvatarFallback>AL</AvatarFallback></Avatar>
  <Avatar><AvatarFallback>BK</AvatarFallback></Avatar>
  <AvatarGroupCount>+4</AvatarGroupCount>
</AvatarGroup>`,
      },
    ],
    variants: [
      {
        name: "size",
        component: "Avatar",
        default: '"default"',
        description: "Controls the diameter and fallback font size.",
        options: [
          { value: "sm", description: "32px (h-8 w-8)." },
          { value: "default", description: "40px (h-10 w-10)." },
          { value: "lg", description: "48px (h-12 w-12)." },
          { value: "xl", description: "64px (h-16 w-16)." },
        ],
        preview: {
          component: () => (
            <div className="flex items-center gap-4">
              <Avatar size="sm"><AvatarFallback>SM</AvatarFallback></Avatar>
              <Avatar size="default"><AvatarFallback>MD</AvatarFallback></Avatar>
              <Avatar size="lg"><AvatarFallback>LG</AvatarFallback></Avatar>
              <Avatar size="xl"><AvatarFallback>XL</AvatarFallback></Avatar>
            </div>
          ),
          code: `<Avatar size="sm"><AvatarFallback>SM</AvatarFallback></Avatar>
<Avatar size="default"><AvatarFallback>MD</AvatarFallback></Avatar>
<Avatar size="lg"><AvatarFallback>LG</AvatarFallback></Avatar>
<Avatar size="xl"><AvatarFallback>XL</AvatarFallback></Avatar>`,
        },
      },
      {
        name: "status",
        component: "AvatarBadge",
        default: '"online"',
        description: "Semantic presence indicator color.",
        options: [
          { value: "online", description: "Emerald green dot." },
          { value: "away", description: "Amber dot." },
          { value: "busy", description: "Red destructive dot." },
          { value: "offline", description: "Muted gray dot." },
        ],
      },
    ],
    api: [
      {
        name: "Avatar",
        description: "Circular frame managing image loading status and fallback visibility.",
        props: [
          { name: "size", type: '"sm" | "default" | "lg" | "xl"', default: '"default"', description: "Diameter of the avatar." },
        ],
      },
      {
        name: "AvatarBadge",
        description: "Status indicator dot anchored to the bottom-right corner.",
        props: [
          { name: "status", type: '"online" | "away" | "busy" | "offline"', default: '"online"', description: "Semantic status color." },
        ],
      },
    ],
  },

  badge: {
    usage: {
      imports: `import { Badge } from "@/components/ui/badge"`,
      code: `<Badge>Badge</Badge>`,
    },
    examples: [
      {
        id: "variants",
        title: "Variants",
        description: "Semantic badge variants for status, emphasis, and feedback.",
        component: () => (
          <div className="flex flex-wrap items-center gap-2">
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="destructive">Destructive</Badge>
            <Badge variant="success">Success</Badge>
            <Badge variant="warning">Warning</Badge>
          </div>
        ),
        code: `<Badge>Default</Badge>
<Badge variant="secondary">Secondary</Badge>
<Badge variant="outline">Outline</Badge>
<Badge variant="destructive">Destructive</Badge>
<Badge variant="success">Success</Badge>
<Badge variant="warning">Warning</Badge>`,
      },
    ],
    variants: [
      {
        name: "variant",
        default: '"default"',
        description: "Semantic color and border style.",
        options: [
          { value: "default", description: "Primary filled badge." },
          { value: "secondary", description: "Muted secondary surface." },
          { value: "outline", description: "Bordered transparent badge." },
          { value: "destructive", description: "Red destructive badge." },
          { value: "success", description: "Subtle emerald success badge." },
          { value: "warning", description: "Subtle amber warning badge." },
        ],
        preview: {
          component: () => (
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="default">Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge variant="destructive">Destructive</Badge>
              <Badge variant="success">Success</Badge>
              <Badge variant="warning">Warning</Badge>
            </div>
          ),
          code: `<Badge variant="default">Default</Badge>
<Badge variant="secondary">Secondary</Badge>
<Badge variant="outline">Outline</Badge>
<Badge variant="destructive">Destructive</Badge>
<Badge variant="success">Success</Badge>
<Badge variant="warning">Warning</Badge>`,
        },
      },
      {
        name: "size",
        default: '"default"',
        description: "Controls padding and typography scale.",
        options: [
          { value: "sm", description: "Compact 11px badge." },
          { value: "default", description: "Standard 12px badge." },
          { value: "lg", description: "Large 14px badge." },
        ],
        preview: {
          component: () => (
            <div className="flex items-center gap-2">
              <Badge size="sm">Small</Badge>
              <Badge size="default">Default</Badge>
              <Badge size="lg">Large</Badge>
            </div>
          ),
          code: `<Badge size="sm">Small</Badge>
<Badge size="default">Default</Badge>
<Badge size="lg">Large</Badge>`,
        },
      },
      {
        name: "rounded",
        default: '"full"',
        description: "Controls border radius.",
        options: [
          { value: "full", description: "Fully rounded pill (rounded-full)." },
          { value: "default", description: "Standard rounded rectangle (rounded-md)." },
        ],
      },
    ],
    api: [
      {
        name: "Badge",
        description: "Inline pill or tag component powered by class-variance-authority.",
        props: [
          { name: "variant", type: '"default" | "secondary" | "destructive" | "outline" | "success" | "warning"', default: '"default"', description: "Visual style variant." },
          { name: "size", type: '"sm" | "default" | "lg"', default: '"default"', description: "Padding and font size." },
          { name: "rounded", type: '"full" | "md"', default: '"full"', description: "Border radius style." },
        ],
      },
    ],
  },

  bubble: {
    usage: {
      imports: `import { Bubble, BubbleAvatar, BubbleBody, BubbleContent } from "@/components/ui/bubble"`,
      code: `<Bubble placement="start">
  <BubbleAvatar fallback="AI" />
  <BubbleBody>
    <BubbleContent>Hello! How can I help?</BubbleContent>
  </BubbleBody>
</Bubble>`,
    },
    examples: [
      {
        id: "conversation",
        title: "Conversation & Typing State",
        description: "Combine start/end placement, headers, footers, and typing indicator.",
        component: () => (
          <div className="flex w-full max-w-md flex-col gap-3">
            <Bubble placement="end">
              <BubbleBody>
                <BubbleHeader>You · 10:42 AM</BubbleHeader>
                <BubbleContent variant="filled">Summarize the Q4 metrics.</BubbleContent>
              </BubbleBody>
            </Bubble>
            <Bubble placement="start">
              <BubbleAvatar fallback="AI" />
              <BubbleBody>
                <BubbleHeader>Assistant · 10:42 AM</BubbleHeader>
                <BubbleContent variant="outlined" loading />
                <BubbleFooter>
                  <Button variant="ghost" size="sm" className="h-6 px-2 text-xs">Copy</Button>
                </BubbleFooter>
              </BubbleBody>
            </Bubble>
          </div>
        ),
        code: `<Bubble placement="start">
  <BubbleAvatar fallback="AI" />
  <BubbleBody>
    <BubbleHeader>Assistant · 10:42 AM</BubbleHeader>
    <BubbleContent variant="outlined" loading />
  </BubbleBody>
</Bubble>`,
      },
    ],
    variants: [
      {
        name: "placement",
        component: "Bubble",
        default: '"start"',
        description: "Aligns the chat bubble to the start or end of the row.",
        options: [
          { value: "start", description: "Left-aligned (typically assistant messages)." },
          { value: "end", description: "Right-aligned (typically user messages)." },
        ],
      },
      {
        name: "variant",
        component: "BubbleContent",
        default: '"filled"',
        description: "Surface styling of the message bubble.",
        options: [
          { value: "filled", description: "Muted/primary filled background." },
          { value: "outlined", description: "Bordered background surface." },
          { value: "shadow", description: "Card surface with subtle drop shadow." },
          { value: "borderless", description: "Transparent background without padding." },
        ],
        preview: {
          component: () => (
            <div className="flex flex-wrap gap-3">
              <BubbleContent variant="filled">Filled</BubbleContent>
              <BubbleContent variant="outlined">Outlined</BubbleContent>
              <BubbleContent variant="shadow">Shadow</BubbleContent>
              <BubbleContent variant="borderless">Borderless</BubbleContent>
            </div>
          ),
          code: `<BubbleContent variant="filled">Filled</BubbleContent>
<BubbleContent variant="outlined">Outlined</BubbleContent>
<BubbleContent variant="shadow">Shadow</BubbleContent>
<BubbleContent variant="borderless">Borderless</BubbleContent>`,
        },
      },
      {
        name: "shape",
        component: "BubbleContent",
        default: '"default"',
        description: "Corner radius profile.",
        options: [
          { value: "default", description: "Standard rounded-2xl corners." },
          { value: "round", description: "Full pill corners (rounded-full)." },
          { value: "corner", description: "Chat-tail corner rounding." },
        ],
      },
    ],
    api: [
      {
        name: "Bubble",
        description: "Root chat row aligning avatar and message body.",
        props: [
          { name: "placement", type: '"start" | "end"', default: '"start"', description: "Aligns bubble to left (start) or right (end)." },
        ],
      },
      {
        name: "BubbleContent",
        description: "Styled message bubble surface with optional animated typing dots.",
        props: [
          { name: "variant", type: '"filled" | "outlined" | "shadow" | "borderless"', default: '"filled"', description: "Surface appearance." },
          { name: "shape", type: '"default" | "round" | "corner"', default: '"default"', description: "Corner rounding style." },
          { name: "loading", type: "boolean", default: "false", description: "Renders animated three-dot typing indicator instead of children." },
        ],
      },
    ],
  },

  carousel: {
    usage: {
      imports: `import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"`,
      code: `<Carousel>
  <CarouselContent>
    <CarouselItem>Slide 1</CarouselItem>
    <CarouselItem>Slide 2</CarouselItem>
  </CarouselContent>
  <CarouselPrevious />
  <CarouselNext />
</Carousel>`,
    },
    examples: [
      {
        id: "with-dots",
        title: "With Pagination Dots",
        description: "Add CarouselDots for direct slide navigation.",
        component: () => (
          <Carousel className="w-full max-w-xs" opts={{ loop: true }}>
            <CarouselContent>
              {[1, 2, 3].map((n) => (
                <CarouselItem key={n}>
                  <Card>
                    <CardContent className="flex aspect-video items-center justify-center p-6 text-2xl font-semibold">
                      Slide {n}
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
            <CarouselDots className="mt-3" />
          </Carousel>
        ),
        code: `<Carousel opts={{ loop: true }}>
  <CarouselContent>
    <CarouselItem>Slide 1</CarouselItem>
    <CarouselItem>Slide 2</CarouselItem>
  </CarouselContent>
  <CarouselPrevious />
  <CarouselNext />
  <CarouselDots />
</Carousel>`,
      },
    ],
    variants: [
      {
        name: "orientation",
        default: '"horizontal"',
        description: "Controls slide scroll direction and arrow button placement.",
        options: [
          { value: "horizontal", description: "Left-to-right slide track." },
          { value: "vertical", description: "Top-to-bottom slide track." },
        ],
      },
    ],
    api: [
      {
        name: "Carousel",
        description: "Scroll-snap carousel managing active slide, keyboard navigation, and optional autoplay.",
        props: [
          { name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "Scroll axis." },
          { name: "opts", type: "{ loop?: boolean; align?: 'start' | 'center' | 'end'; autoplay?: boolean; autoplayInterval?: number }", default: "{}", description: "Carousel behavior options." },
        ],
      },
    ],
  },

  chart: {
    usage: {
      imports: `import { ChartContainer, BarChart } from "@/components/ui/chart"`,
      code: `<ChartContainer config={chartConfig} className="h-[240px]">
  <BarChart data={data} xKey="month" series={["desktop"]} />
</ChartContainer>`,
    },
    examples: [
      {
        id: "bar-and-line",
        title: "Bar & Line Charts with Legend",
        description: "Responsive SVG charts powered by ChartConfig color tokens.",
        component: () => (
          <div className="grid w-full gap-6 md:grid-cols-2">
            <ChartContainer config={sampleChartConfig} className="h-[200px] w-full">
              <BarChart data={sampleChartData} xKey="month" series={["desktop", "mobile"]} />
              <ChartLegend />
            </ChartContainer>
            <ChartContainer config={sampleChartConfig} className="h-[200px] w-full">
              <LineChart data={sampleChartData} xKey="month" series={["desktop", "mobile"]} showArea />
              <ChartLegend />
            </ChartContainer>
          </div>
        ),
        code: `<ChartContainer config={chartConfig} className="h-[200px]">
  <BarChart data={data} xKey="month" series={["desktop", "mobile"]} />
  <ChartLegend />
</ChartContainer>`,
      },
    ],
    api: [
      {
        name: "ChartContainer",
        description: "Injects CSS variables from ChartConfig and provides chart context.",
        props: [
          { name: "config", type: "ChartConfig", default: "required", description: "Maps series keys to labels and colors." },
        ],
      },
      {
        name: "BarChart",
        description: "SVG bar chart with grid lines and interactive hover tooltips.",
        props: [
          { name: "data", type: "ChartDatum[]", default: "required", description: "Array of data objects." },
          { name: "xKey", type: "string", default: "required", description: "Property key for the X axis." },
          { name: "series", type: "string[]", default: "required", description: "Keys from ChartConfig to plot." },
        ],
      },
      {
        name: "LineChart",
        description: "SVG line/area chart with crosshair, data points, and hover tooltips.",
        props: [
          { name: "data", type: "ChartDatum[]", default: "required", description: "Array of data objects." },
          { name: "xKey", type: "string", default: "required", description: "Property key for the X axis." },
          { name: "series", type: "string[]", default: "required", description: "Keys from ChartConfig to plot." },
          { name: "showArea", type: "boolean", default: "false", description: "Fills the area under each line." },
        ],
      },
    ],
  },

  "code-block": {
    usage: {
      imports: `import { CodeBlock, CodeBlockContent, CodeBlockHeader, CodeBlockCopyButton } from "@/components/ui/code-block"`,
      code: `<CodeBlock code="const x = 42" language="tsx">
  <CodeBlockHeader>
    <span>example.tsx</span>
    <CodeBlockCopyButton />
  </CodeBlockHeader>
  <CodeBlockContent />
</CodeBlock>`,
    },
    examples: [
      {
        id: "highlighted",
        title: "Line Numbers & Highlighted Lines",
        description: "Show line numbers and highlight specific lines using highlightLines.",
        component: () => (
          <CodeBlock
            className="w-full max-w-md"
            language="ts"
            showLineNumbers
            highlightLines={[2]}
            code={`function greet(name: string) {\n  return \`Hello, \${name}!\`\n}`}
          >
            <CodeBlockHeader>
              <span>greet.ts</span>
              <CodeBlockCopyButton />
            </CodeBlockHeader>
            <CodeBlockContent />
          </CodeBlock>
        ),
        code: `<CodeBlock language="ts" showLineNumbers highlightLines={[2]} code={code}>
  <CodeBlockHeader>
    <span>greet.ts</span>
    <CodeBlockCopyButton />
  </CodeBlockHeader>
  <CodeBlockContent />
</CodeBlock>`,
      },
    ],
    api: [
      {
        name: "CodeBlock",
        description: "Syntax-highlighted code viewer with line numbers and line highlighting.",
        props: [
          { name: "code", type: "string", default: "required", description: "Raw source string to render." },
          { name: "language", type: "string", default: '"tsx"', description: "Language badge label." },
          { name: "showLineNumbers", type: "boolean", default: "false", description: "Displays line numbers in the gutter." },
          { name: "highlightLines", type: "number[]", default: "[]", description: "1-indexed line numbers to emphasize." },
        ],
      },
    ],
  },

  "data-table": {
    usage: {
      imports: `import { DataTable, type ColumnDef } from "@/components/ui/data-table"`,
      code: `<DataTable columns={columns} data={data} />`,
    },
    examples: [
      {
        id: "sortable-searchable",
        title: "Sortable & Searchable",
        description: "Built-in search input, column sorting, row selection, and pagination.",
        component: () => (
          <div className="w-full">
            <DataTable
              columns={paymentColumns}
              data={paymentData}
              searchable
              searchKeys={["email"]}
              searchPlaceholder="Filter emails..."
              pageSize={5}
            />
          </div>
        ),
        code: `<DataTable
  columns={columns}
  data={data}
  searchable
  searchKeys={["email"]}
  searchPlaceholder="Filter emails..."
  pageSize={5}
/>`,
      },
    ],
    api: [
      {
        name: "DataTable",
        description: "Full-featured table with search, sorting, selection, column visibility, and pagination.",
        props: [
          { name: "columns", type: "ColumnDef<TData>[]", default: "required", description: "Column definitions with id, header, accessorKey, cell renderer, and sortable flag." },
          { name: "data", type: "TData[]", default: "required", description: "Row data array." },
          { name: "searchable", type: "boolean", default: "false", description: "Renders a built-in search input above the table." },
          { name: "searchKeys", type: "(keyof TData)[]", default: "undefined", description: "Column keys to match when filtering rows." },
          { name: "selectable", type: "boolean", default: "false", description: "Enables row selection checkboxes." },
          { name: "pageSize", type: "number", default: "10", description: "Rows per page." },
        ],
      },
    ],
  },

  empty: {
    usage: {
      imports: `import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"`,
      code: `<Empty>
  <EmptyHeader>
    <EmptyMedia variant="icon"><Inbox className="size-5" /></EmptyMedia>
    <EmptyTitle>No results found</EmptyTitle>
    <EmptyDescription>Try adjusting your filters.</EmptyDescription>
  </EmptyHeader>
</Empty>`,
    },
    examples: [
      {
        id: "with-action",
        title: "With Action Button",
        description: "Provide a primary call-to-action inside EmptyContent.",
        component: () => (
          <Empty className="w-full max-w-md border">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <FolderOpen className="size-5" />
              </EmptyMedia>
              <EmptyTitle>No projects yet</EmptyTitle>
              <EmptyDescription>Create your first project to get started.</EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button size="sm">New Project</Button>
            </EmptyContent>
          </Empty>
        ),
        code: `<Empty className="border">
  <EmptyHeader>
    <EmptyMedia variant="icon"><FolderOpen className="size-5" /></EmptyMedia>
    <EmptyTitle>No projects yet</EmptyTitle>
    <EmptyDescription>Create your first project to get started.</EmptyDescription>
  </EmptyHeader>
  <EmptyContent>
    <Button size="sm">New Project</Button>
  </EmptyContent>
</Empty>`,
      },
    ],
    variants: [
      {
        name: "variant",
        component: "EmptyMedia",
        default: '"default"',
        description: "Visual container style for the empty state icon or illustration.",
        options: [
          { value: "default", description: "Transparent unboxed container." },
          { value: "icon", description: "Rounded muted square frame with border." },
        ],
      },
    ],
    api: [
      {
        name: "EmptyMedia",
        description: "Visual icon or illustration slot.",
        props: [
          { name: "variant", type: '"default" | "icon"', default: '"default"', description: "Wraps icon in a muted rounded square when set to icon." },
        ],
      },
      { name: "Empty", extends: 'React.HTMLAttributes<HTMLDivElement>', description: "Root empty-state container." },
      { name: "EmptyHeader", extends: 'React.HTMLAttributes<HTMLDivElement>', description: "Centered header stack for media, title, and description." },
      { name: "EmptyTitle", extends: 'React.HTMLAttributes<HTMLDivElement>', description: "Primary empty-state heading." },
      { name: "EmptyDescription", extends: 'React.HTMLAttributes<HTMLParagraphElement>', description: "Muted explanation text." },
      { name: "EmptyContent", extends: 'React.HTMLAttributes<HTMLDivElement>', description: "Slot for primary actions or links." },
    ],
  },

  item: {
    usage: {
      imports: `import { Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@/components/ui/item"`,
      code: `<Item variant="outline">
  <ItemMedia variant="icon"><Bell className="size-4" /></ItemMedia>
  <ItemContent>
    <ItemTitle>Notifications</ItemTitle>
    <ItemDescription>Manage email preferences.</ItemDescription>
  </ItemContent>
  <ItemActions><Button size="sm" variant="outline">Edit</Button></ItemActions>
</Item>`,
    },
    examples: [
      {
        id: "group",
        title: "Grouped Items",
        description: "Stack items with ItemGroup and ItemSeparator.",
        component: () => (
          <ItemGroup className="w-full max-w-md rounded-lg border border-border">
            <Item>
              <ItemMedia variant="icon"><Bell className="size-4" /></ItemMedia>
              <ItemContent>
                <ItemTitle>Push Notifications</ItemTitle>
                <ItemDescription>Receive alerts on your device.</ItemDescription>
              </ItemContent>
              <ItemActions><Button size="sm" variant="outline">Configure</Button></ItemActions>
            </Item>
            <ItemSeparator />
            <Item>
              <ItemMedia variant="icon"><Inbox className="size-4" /></ItemMedia>
              <ItemContent>
                <ItemTitle>Weekly Digest</ItemTitle>
                <ItemDescription>Summary sent every Monday.</ItemDescription>
              </ItemContent>
              <ItemActions><Button size="sm" variant="outline">Enable</Button></ItemActions>
            </Item>
          </ItemGroup>
        ),
        code: `<ItemGroup className="rounded-lg border">
  <Item>...</Item>
  <ItemSeparator />
  <Item>...</Item>
</ItemGroup>`,
      },
    ],
    variants: [
      {
        name: "variant",
        component: "Item",
        default: '"default"',
        description: "Surface styling for each item row.",
        options: [
          { value: "default", description: "Transparent background." },
          { value: "outline", description: "Bordered card surface." },
          { value: "muted", description: "Subtle muted background." },
        ],
      },
      {
        name: "size",
        component: "Item",
        default: '"default"',
        description: "Internal padding and gap spacing.",
        options: [
          { value: "default", description: "Standard spacing (p-4 gap-4)." },
          { value: "sm", description: "Compact spacing (px-3.5 py-2.5 gap-2.5)." },
        ],
      },
      {
        name: "variant",
        component: "ItemMedia",
        default: '"default"',
        description: "Leading media slot presentation.",
        options: [
          { value: "default", description: "Transparent unstyled wrapper." },
          { value: "icon", description: "32px bordered icon box." },
          { value: "image", description: "40px rounded image thumbnail." },
        ],
      },
    ],
    api: [
      {
        name: "Item",
        description: "Flexible list row supporting media, content, header/footer, and actions.",
        props: [
          { name: "variant", type: '"default" | "outline" | "muted"', default: '"default"', description: "Surface styling." },
          { name: "size", type: '"default" | "sm"', default: '"default"', description: "Vertical/horizontal padding." },
        ],
      },
    ],
  },

  kbd: {
    usage: {
      imports: `import { Kbd, KbdGroup } from "@/components/ui/kbd"`,
      code: `<KbdGroup>
  <Kbd>⌘</Kbd>
  <Kbd>K</Kbd>
</KbdGroup>`,
    },
    examples: [
      {
        id: "shortcuts",
        title: "Keyboard Shortcut Combinations",
        description: "Group multiple keys with KbdGroup.",
        component: () => (
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span>Command Palette:</span>
            <KbdGroup>
              <Kbd>⌘</Kbd>
              <Kbd>K</Kbd>
            </KbdGroup>
            <span>Save:</span>
            <KbdGroup>
              <Kbd>Ctrl</Kbd>
              <Kbd>S</Kbd>
            </KbdGroup>
          </div>
        ),
        code: `<KbdGroup>
  <Kbd>⌘</Kbd>
  <Kbd>K</Kbd>
</KbdGroup>`,
      },
    ],
    api: [
      { name: "Kbd", description: "Styled <kbd> keycap badge." },
      { name: "KbdGroup", description: "Inline flex container spacing multiple Kbd elements." },
    ],
  },

  marker: {
    usage: {
      imports: `import { Marker, MarkerIcon, MarkerLabel, MarkerPin } from "@/components/ui/marker"`,
      code: `<Marker variant="primary" pulse>
  <MarkerPin />
  <MarkerLabel>Live</MarkerLabel>
</Marker>`,
    },
    examples: [
      {
        id: "variants",
        title: "Variants & Pulse",
        description: "Combine MarkerPin or MarkerIcon with MarkerLabel.",
        component: () => (
          <div className="flex flex-wrap items-center gap-4">
            <Marker variant="primary" pulse>
              <MarkerPin />
              <MarkerLabel>Active</MarkerLabel>
            </Marker>
            <Marker variant="success">
              <MarkerIcon><MapPin className="size-3.5" /></MarkerIcon>
              <MarkerLabel>San Francisco</MarkerLabel>
            </Marker>
            <Marker variant="destructive">
              <MarkerPin />
              <MarkerLabel>Incident</MarkerLabel>
            </Marker>
          </div>
        ),
        code: `<Marker variant="primary" pulse>
  <MarkerPin />
  <MarkerLabel>Active</MarkerLabel>
</Marker>`,
      },
    ],
    variants: [
      {
        name: "variant",
        default: '"default"',
        description: "Semantic color theme of the marker badge.",
        options: [
          { value: "default", description: "High-contrast foreground/background." },
          { value: "primary", description: "Primary brand color." },
          { value: "secondary", description: "Muted secondary surface." },
          { value: "success", description: "Emerald green." },
          { value: "warning", description: "Amber." },
          { value: "destructive", description: "Red destructive." },
        ],
        preview: {
          component: () => (
            <div className="flex flex-wrap items-center gap-2">
              <Marker variant="default"><MarkerPin /><MarkerLabel>Default</MarkerLabel></Marker>
              <Marker variant="primary"><MarkerPin /><MarkerLabel>Primary</MarkerLabel></Marker>
              <Marker variant="secondary"><MarkerPin /><MarkerLabel>Secondary</MarkerLabel></Marker>
              <Marker variant="success"><MarkerPin /><MarkerLabel>Success</MarkerLabel></Marker>
              <Marker variant="warning"><MarkerPin /><MarkerLabel>Warning</MarkerLabel></Marker>
              <Marker variant="destructive"><MarkerPin /><MarkerLabel>Destructive</MarkerLabel></Marker>
            </div>
          ),
          code: `<Marker variant="default"><MarkerPin /><MarkerLabel>Default</MarkerLabel></Marker>
<Marker variant="primary"><MarkerPin /><MarkerLabel>Primary</MarkerLabel></Marker>
<Marker variant="success"><MarkerPin /><MarkerLabel>Success</MarkerLabel></Marker>
<Marker variant="warning"><MarkerPin /><MarkerLabel>Warning</MarkerLabel></Marker>
<Marker variant="destructive"><MarkerPin /><MarkerLabel>Destructive</MarkerLabel></Marker>`,
        },
      },
      {
        name: "size",
        default: '"default"',
        description: "Padding and font size.",
        options: [
          { value: "sm", description: "Compact 11px marker." },
          { value: "default", description: "Standard 12px marker." },
          { value: "lg", description: "Large 14px marker." },
        ],
      },
    ],
    api: [
      {
        name: "Marker",
        description: "Status or location marker container.",
        props: [
          { name: "variant", type: '"default" | "primary" | "secondary" | "destructive" | "success" | "warning"', default: '"default"', description: "Color theme." },
          { name: "pulse", type: "boolean", default: "false", description: "Adds an animated pulse ring to MarkerPin." },
        ],
      },
    ],
  },

  message: {
    usage: {
      imports: `import { Message, MessageAvatar, MessageContent, MessageActions, MessageAction } from "@/components/ui/message"`,
      code: `<Message from="assistant">
  <MessageAvatar fallback="AI" />
  <MessageContent>Hello! How can I assist you?</MessageContent>
</Message>`,
    },
    examples: [
      {
        id: "chat-pair",
        title: "User & Assistant Messages",
        description: "Align messages by sender role with action buttons and timestamps.",
        component: () => (
          <div className="flex w-full max-w-md flex-col gap-4">
            <Message from="user">
              <MessageContent>Explain React Server Components.</MessageContent>
            </Message>
            <Message from="assistant">
              <MessageAvatar fallback="AI" />
              <div className="flex flex-col gap-1">
                <MessageContent variant="flat">
                  Server Components render on the server and stream UI without sending component JS to the client.
                </MessageContent>
                <div className="flex items-center gap-2">
                  <MessageActions>
                    <MessageAction tooltip="Copy"><Copy /></MessageAction>
                    <MessageAction tooltip="Helpful"><ThumbsUp /></MessageAction>
                  </MessageActions>
                  <MessageTimestamp>Just now</MessageTimestamp>
                </div>
              </div>
            </Message>
          </div>
        ),
        code: `<Message from="assistant">
  <MessageAvatar fallback="AI" />
  <MessageContent variant="flat">...</MessageContent>
</Message>`,
      },
    ],
    variants: [
      {
        name: "from",
        component: "Message",
        default: '"assistant"',
        description: "Identifies sender role to control alignment and bubble styling.",
        options: [
          { value: "user", description: "Right-aligned user message." },
          { value: "assistant", description: "Left-aligned assistant message." },
          { value: "system", description: "System message role." },
        ],
      },
      {
        name: "variant",
        component: "MessageContent",
        default: '"contained"',
        description: "Visual surface treatment for the message body.",
        options: [
          { value: "contained", description: "Rounded bubble background." },
          { value: "flat", description: "Borderless flat text for assistant replies." },
        ],
      },
    ],
    api: [
      {
        name: "Message",
        description: "Chat message row.",
        props: [
          { name: "from", type: '"user" | "assistant" | "system"', default: '"assistant"', description: "Controls alignment and styling." },
        ],
      },
      {
        name: "MessageContent",
        description: "Message body container.",
        props: [
          { name: "variant", type: '"contained" | "flat"', default: '"contained"', description: "Contained bubble vs flat surface." },
        ],
      },
    ],
  },

  progress: {
    usage: {
      imports: `import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress"`,
      code: `<Progress value={60} />`,
    },
    examples: [
      {
        id: "with-label",
        title: "With Label & Percentage",
        description: "Use ProgressLabel and ProgressValue to display completion details.",
        component: () => (
          <div className="flex w-full max-w-sm flex-col gap-2">
            <div className="flex justify-between">
              <ProgressLabel>Uploading assets...</ProgressLabel>
              <ProgressValue>66%</ProgressValue>
            </div>
            <Progress value={66} />
          </div>
        ),
        code: `<div className="flex justify-between">
  <ProgressLabel>Uploading assets...</ProgressLabel>
  <ProgressValue>66%</ProgressValue>
</div>
<Progress value={66} />`,
      },
    ],
    api: [
      {
        name: "Progress",
        description: "Accessible role=\"progressbar\" indicator.",
        props: [
          { name: "value", type: "number | null", default: "0", description: "Current progress value (0–max)." },
          { name: "max", type: "number", default: "100", description: "Maximum progress value." },
        ],
      },
    ],
  },

  skeleton: {
    usage: {
      imports: `import { Skeleton } from "@/components/ui/skeleton"`,
      code: `<Skeleton className="h-4 w-[250px]" />`,
    },
    examples: [
      {
        id: "card-placeholder",
        title: "Profile Card Placeholder",
        description: "Compose circular and rectangular skeletons to match your layout.",
        component: () => (
          <div className="flex items-center space-x-4">
            <Skeleton className="h-12 w-12 rounded-full" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-[220px]" />
              <Skeleton className="h-4 w-[160px]" />
            </div>
          </div>
        ),
        code: `<div className="flex items-center space-x-4">
  <Skeleton className="h-12 w-12 rounded-full" />
  <div className="space-y-2">
    <Skeleton className="h-4 w-[220px]" />
    <Skeleton className="h-4 w-[160px]" />
  </div>
</div>`,
      },
    ],
    api: [
      { name: "Skeleton", description: "Animated pulse placeholder div accepting standard HTML attributes." },
    ],
  },

  spinner: {
    usage: {
      imports: `import { Spinner } from "@/components/ui/spinner"`,
      code: `<Spinner />`,
    },
    examples: [
      {
        id: "sizes",
        title: "Sizes",
        description: "Available in sm, default, and lg sizes.",
        component: () => (
          <div className="flex items-center gap-6">
            <Spinner size="sm" />
            <Spinner size="default" />
            <Spinner size="lg" />
          </div>
        ),
        code: `<Spinner size="sm" />
<Spinner size="default" />
<Spinner size="lg" />`,
      },
    ],
    variants: [
      {
        name: "size",
        default: '"default"',
        description: "Controls spinner icon dimensions.",
        options: [
          { value: "sm", description: "16px (h-4 w-4)." },
          { value: "default", description: "20px (h-5 w-5)." },
          { value: "lg", description: "32px (h-8 w-8)." },
        ],
        preview: {
          component: () => (
            <div className="flex items-center gap-6">
              <Spinner size="sm" />
              <Spinner size="default" />
              <Spinner size="lg" />
            </div>
          ),
          code: `<Spinner size="sm" />
<Spinner size="default" />
<Spinner size="lg" />`,
        },
      },
    ],
    api: [
      {
        name: "Spinner",
        description: "Accessible loading spinner with role=\"status\".",
        props: [
          { name: "size", type: '"sm" | "default" | "lg"', default: '"default"', description: "Icon dimensions." },
        ],
      },
    ],
  },

  table: {
    usage: {
      imports: `import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"`,
      code: `<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Invoice</TableHead>
      <TableHead className="text-right">Amount</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>INV001</TableCell>
      <TableCell className="text-right">$250.00</TableCell>
    </TableRow>
  </TableBody>
</Table>`,
    },
    examples: [
      {
        id: "invoices",
        title: "With Caption & Footer",
        description: "Semantic HTML table with caption and summary footer.",
        component: () => (
          <Table>
            <TableCaption>A list of your recent invoices.</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium">INV001</TableCell>
                <TableCell>Paid</TableCell>
                <TableCell className="text-right">$250.00</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">INV002</TableCell>
                <TableCell>Pending</TableCell>
                <TableCell className="text-right">$150.00</TableCell>
              </TableRow>
            </TableBody>
            <TableFooter>
              <TableRow>
                <TableCell colSpan={2}>Total</TableCell>
                <TableCell className="text-right">$400.00</TableCell>
              </TableRow>
            </TableFooter>
          </Table>
        ),
        code: `<Table>
  <TableCaption>A list of your recent invoices.</TableCaption>
  <TableHeader>...</TableHeader>
  <TableBody>...</TableBody>
  <TableFooter>...</TableFooter>
</Table>`,
      },
    ],
    api: [
      { name: "Table", extends: 'React.TableHTMLAttributes<HTMLTableElement>', description: "Responsive scrollable <table> wrapper." },
      { name: "TableHeader", extends: 'React.HTMLAttributes<HTMLTableSectionElement>', description: "Semantic <thead> wrapper." },
      { name: "TableBody", extends: 'React.HTMLAttributes<HTMLTableSectionElement>', description: "Semantic <tbody> wrapper." },
      { name: "TableFooter", extends: 'React.HTMLAttributes<HTMLTableSectionElement>', description: "Semantic <tfoot> summary wrapper." },
      { name: "TableRow", extends: 'React.HTMLAttributes<HTMLTableRowElement>', description: "Styled <tr> with hover and selection states." },
      { name: "TableHead", extends: 'React.ThHTMLAttributes<HTMLTableCellElement>', description: "Styled <th> header cell." },
      { name: "TableCell", extends: 'React.TdHTMLAttributes<HTMLTableCellElement>', description: "Styled <td> data cell." },
      { name: "TableCaption", extends: 'React.HTMLAttributes<HTMLTableCaptionElement>', description: "Muted <caption> beneath the table." },
    ],
  },

  trace: {
    usage: {
      imports: `import { Trace, TraceHeader, TraceList, TraceStep, TraceStepTrigger, TraceStepContent, TraceTitle, TraceSummary } from "@/components/ui/trace"`,
      code: `<Trace>
  <TraceHeader>
    <TraceTitle>Agent Run</TraceTitle>
    <TraceSummary>2 steps · 1.2s</TraceSummary>
  </TraceHeader>
  <TraceList>
    <TraceStep status="success" defaultOpen>
      <TraceStepTrigger>Fetch context</TraceStepTrigger>
      <TraceStepContent>Loaded 3 documents.</TraceStepContent>
    </TraceStep>
  </TraceList>
</Trace>`,
    },
    examples: [
      {
        id: "steps",
        title: "Multi-Status Execution Trace",
        description: "Visualize pending, running, success, and error steps with collapsible details.",
        component: () => (
          <Trace className="w-full max-w-md">
            <TraceHeader>
              <TraceTitle>Workflow Execution</TraceTitle>
              <TraceSummary>3 steps</TraceSummary>
            </TraceHeader>
            <TraceList>
              <TraceStep status="success" defaultOpen>
                <TraceStepTrigger>Parse query</TraceStepTrigger>
                <TraceStepContent>Extracted 2 entities in 45ms.</TraceStepContent>
              </TraceStep>
              <TraceStep status="running">
                <TraceStepTrigger>Search index</TraceStepTrigger>
                <TraceStepContent>Querying vector store...</TraceStepContent>
              </TraceStep>
              <TraceStep status="pending">
                <TraceStepTrigger>Generate response</TraceStepTrigger>
                <TraceStepContent>Waiting for search results.</TraceStepContent>
              </TraceStep>
            </TraceList>
          </Trace>
        ),
        code: `<Trace>
  <TraceHeader>
    <TraceTitle>Workflow Execution</TraceTitle>
    <TraceSummary>3 steps</TraceSummary>
  </TraceHeader>
  <TraceList>
    <TraceStep status="success" defaultOpen>
      <TraceStepTrigger>Parse query</TraceStepTrigger>
      <TraceStepContent>Extracted 2 entities in 45ms.</TraceStepContent>
    </TraceStep>
  </TraceList>
</Trace>`,
      },
    ],
    variants: [
      {
        name: "status",
        component: "TraceStep",
        default: '"pending"',
        description: "Visual indicator for each execution step.",
        options: [
          { value: "pending", description: "Queued step awaiting execution." },
          { value: "running", description: "Active step with animated spinner." },
          { value: "success", description: "Completed step with check icon." },
          { value: "error", description: "Failed step with error icon." },
        ],
      },
    ],
    api: [
      {
        name: "TraceStep",
        description: "Collapsible execution step item.",
        props: [
          { name: "status", type: '"pending" | "running" | "success" | "error"', default: '"pending"', description: "Visual status icon and color." },
          { name: "defaultOpen", type: "boolean", default: "false", description: "Expands step content initially." },
        ],
      },
    ],
  },

  typography: {
    usage: {
      imports: `import { TypographyH1, TypographyP, TypographyLead } from "@/components/ui/typography"`,
      code: `<TypographyH1>Taxing Laughter</TypographyH1>
<TypographyLead>A modal dialog that interrupts the user.</TypographyLead>
<TypographyP>Once upon a time...</TypographyP>`,
    },
    examples: [
      {
        id: "article",
        title: "Prose Elements",
        description: "Consistent typographic hierarchy for headings, paragraphs, blockquotes, and inline code.",
        component: () => (
          <div className="max-w-md space-y-2">
            <TypographyH3>Design Tokens</TypographyH3>
            <TypographyLead>Semantic variables for light and dark themes.</TypographyLead>
            <TypographyP>
              Use <TypographyInlineCode>cn()</TypographyInlineCode> to merge Tailwind classes safely.
            </TypographyP>
            <TypographyBlockquote>
              “Good design is as little design as possible.”
            </TypographyBlockquote>
          </div>
        ),
        code: `<TypographyH3>Design Tokens</TypographyH3>
<TypographyLead>Semantic variables for light and dark themes.</TypographyLead>
<TypographyP>
  Use <TypographyInlineCode>cn()</TypographyInlineCode> to merge classes.
</TypographyP>
<TypographyBlockquote>“Good design is as little design as possible.”</TypographyBlockquote>`,
      },
    ],
    api: [
      { name: "TypographyH1", extends: 'React.HTMLAttributes<HTMLHeadingElement>', description: "Page display heading (<h1>)." },
      { name: "TypographyH2", extends: 'React.HTMLAttributes<HTMLHeadingElement>', description: "Section heading (<h2>) with bottom border." },
      { name: "TypographyH3", extends: 'React.HTMLAttributes<HTMLHeadingElement>', description: "Subsection heading (<h3>)." },
      { name: "TypographyH4", extends: 'React.HTMLAttributes<HTMLHeadingElement>', description: "Small heading (<h4>)." },
      { name: "TypographyP", extends: 'React.HTMLAttributes<HTMLParagraphElement>', description: "Body paragraph (<p>) with leading-7." },
      { name: "TypographyLead", extends: 'React.HTMLAttributes<HTMLParagraphElement>', description: "Muted intro paragraph." },
      { name: "TypographyLarge", extends: 'React.HTMLAttributes<HTMLDivElement>', description: "Emphasized large text." },
      { name: "TypographySmall", extends: 'React.HTMLAttributes<HTMLElement>', description: "Small label text (<small>)." },
      { name: "TypographyMuted", extends: 'React.HTMLAttributes<HTMLParagraphElement>', description: "Muted secondary text." },
      { name: "TypographyBlockquote", extends: 'React.BlockquoteHTMLAttributes<HTMLQuoteElement>', description: "Indented blockquote with left border." },
      { name: "TypographyList", extends: 'React.HTMLAttributes<HTMLUListElement>', description: "Bulleted <ul> list." },
      { name: "TypographyInlineCode", extends: 'React.HTMLAttributes<HTMLElement>', description: "Inline monospace <code> pill." },
    ],
  },
}
