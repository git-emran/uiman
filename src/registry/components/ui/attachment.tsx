import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import {
  File,
  FileArchive,
  FileCode,
  FileText,
  Film,
  Image as ImageIcon,
  Music,
  X,
} from "lucide-react"
import { cn } from "@/lib/utils"

export interface AttachmentData {
  id?: string
  filename?: string
  mediaType?: string
  size?: string | number
  url?: string
}

type AttachmentsVariant = "grid" | "inline" | "list"

const AttachmentsContext = React.createContext<{
  variant: AttachmentsVariant
}>({
  variant: "grid",
})

const AttachmentItemContext = React.createContext<{
  data?: AttachmentData
  onRemove?: () => void
}>({})

const attachmentsVariants = cva("flex w-full", {
  variants: {
    variant: {
      grid: "flex-wrap gap-3",
      inline: "flex-wrap items-center gap-2",
      list: "flex-col gap-2",
    },
  },
  defaultVariants: {
    variant: "grid",
  },
})

export interface AttachmentsProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof attachmentsVariants> {}

const Attachments = React.forwardRef<HTMLDivElement, AttachmentsProps>(
  ({ className, variant = "grid", children, ...props }, ref) => {
    const resolvedVariant: AttachmentsVariant = variant ?? "grid"
    return (
      <AttachmentsContext.Provider value={{ variant: resolvedVariant }}>
        <div
          ref={ref}
          className={cn(attachmentsVariants({ variant: resolvedVariant, className }))}
          {...props}
        >
          {children}
        </div>
      </AttachmentsContext.Provider>
    )
  }
)
Attachments.displayName = "Attachments"

export interface AttachmentProps extends React.HTMLAttributes<HTMLDivElement> {
  data?: AttachmentData
  onRemove?: () => void
}

const Attachment = React.forwardRef<HTMLDivElement, AttachmentProps>(
  ({ className, data, onRemove, children, ...props }, ref) => {
    const { variant } = React.useContext(AttachmentsContext)

    return (
      <AttachmentItemContext.Provider value={{ data, onRemove }}>
        <div
          ref={ref}
          className={cn(
            "group relative flex items-center border border-border bg-card text-card-foreground transition-all duration-150 hover:border-border/80 hover:shadow-xs",
            variant === "grid" &&
              "w-56 gap-3 rounded-xl p-2.5 pr-8",
            variant === "inline" &&
              "gap-2 rounded-full py-1 pl-1.5 pr-2.5 text-xs",
            variant === "list" &&
              "w-full justify-between gap-3 rounded-xl p-3",
            className
          )}
          {...props}
        >
          {children}
        </div>
      </AttachmentItemContext.Provider>
    )
  }
)
Attachment.displayName = "Attachment"

function renderFileIcon(
  mediaType?: string,
  filename?: string,
  className?: string
) {
  const type = mediaType?.toLowerCase() ?? ""
  const ext = filename?.split(".").pop()?.toLowerCase() ?? ""

  if (type.startsWith("image/") || ["png", "jpg", "jpeg", "webp", "gif", "svg"].includes(ext)) {
    return <ImageIcon className={className} />
  }
  if (type.startsWith("video/") || ["mp4", "webm", "mov"].includes(ext)) {
    return <Film className={className} />
  }
  if (type.startsWith("audio/") || ["mp3", "wav", "ogg"].includes(ext)) {
    return <Music className={className} />
  }
  if (["zip", "tar", "gz", "rar", "7z"].includes(ext) || type.includes("zip")) {
    return <FileArchive className={className} />
  }
  if (["ts", "tsx", "js", "jsx", "json", "py", "html", "css"].includes(ext)) {
    return <FileCode className={className} />
  }
  if (type.startsWith("text/") || ["pdf", "doc", "docx", "md", "txt"].includes(ext)) {
    return <FileText className={className} />
  }
  return <File className={className} />
}

export interface AttachmentPreviewProps
  extends React.HTMLAttributes<HTMLDivElement> {
  fallbackIcon?: React.ReactNode
}

const AttachmentPreview = React.forwardRef<HTMLDivElement, AttachmentPreviewProps>(
  ({ className, fallbackIcon, ...props }, ref) => {
    const { variant } = React.useContext(AttachmentsContext)
    const { data } = React.useContext(AttachmentItemContext)

    const isImage =
      data?.url &&
      (data.mediaType?.startsWith("image/") ||
        /\.(png|jpe?g|webp|gif|svg)$/i.test(data.filename ?? ""))

    return (
      <div
        ref={ref}
        className={cn(
          "flex shrink-0 items-center justify-center overflow-hidden bg-muted/70 text-muted-foreground",
          variant === "inline" ? "h-6 w-6 rounded-full" : "h-10 w-10 rounded-lg border border-border/60",
          className
        )}
        {...props}
      >
        {isImage ? (
          <img
            src={data.url}
            alt={data.filename ?? "Attachment preview"}
            className="h-full w-full object-cover"
          />
        ) : (
          fallbackIcon ??
            renderFileIcon(
              data?.mediaType,
              data?.filename,
              variant === "inline" ? "h-3.5 w-3.5" : "h-5 w-5"
            )
        )}
      </div>
    )
  }
)
AttachmentPreview.displayName = "AttachmentPreview"

export interface AttachmentInfoProps
  extends React.HTMLAttributes<HTMLDivElement> {
  showMediaType?: boolean
}

const AttachmentInfo = React.forwardRef<HTMLDivElement, AttachmentInfoProps>(
  ({ className, showMediaType = true, children, ...props }, ref) => {
    const { variant } = React.useContext(AttachmentsContext)
    const { data } = React.useContext(AttachmentItemContext)

    if (children) {
      return (
        <div ref={ref} className={cn("min-w-0 flex-1", className)} {...props}>
          {children}
        </div>
      )
    }

    const subtitle = [
      data?.size !== undefined ? String(data.size) : null,
      showMediaType ? data?.mediaType : null,
    ]
      .filter(Boolean)
      .join(" · ")

    return (
      <div ref={ref} className={cn("min-w-0 flex-1", className)} {...props}>
        <p className="truncate text-sm font-medium leading-tight text-foreground">
          {data?.filename ?? "Untitled file"}
        </p>
        {variant !== "inline" && subtitle && (
          <p className="mt-0.5 truncate text-xs text-muted-foreground">
            {subtitle}
          </p>
        )}
      </div>
    )
  }
)
AttachmentInfo.displayName = "AttachmentInfo"

export interface AttachmentRemoveProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label?: string
}

const AttachmentRemove = React.forwardRef<
  HTMLButtonElement,
  AttachmentRemoveProps
>(({ className, label = "Remove attachment", onClick, children, ...props }, ref) => {
  const { variant } = React.useContext(AttachmentsContext)
  const { onRemove } = React.useContext(AttachmentItemContext)

  return (
    <button
      ref={ref}
      type="button"
      aria-label={label}
      onClick={(e) => {
        onClick?.(e)
        onRemove?.()
      }}
      className={cn(
        "inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
        variant === "grid" &&
          "absolute right-2 top-2 h-6 w-6 opacity-70 group-hover:opacity-100",
        variant === "inline" && "h-4 w-4",
        variant === "list" && "h-7 w-7",
        className
      )}
      {...props}
    >
      {children ?? <X className={variant === "inline" ? "h-3 w-3" : "h-4 w-4"} />}
    </button>
  )
})
AttachmentRemove.displayName = "AttachmentRemove"

export {
  Attachments,
  Attachment,
  AttachmentPreview,
  AttachmentInfo,
  AttachmentRemove,
}
