import * as React from "react"
import {
  Attachment,
  AttachmentInfo,
  AttachmentPreview,
  AttachmentRemove,
  Attachments,
  type AttachmentData,
} from "@/registry/components/ui/attachment"
import { Button } from "@/registry/components/ui/button"
import { RotateCcw } from "lucide-react"

const INITIAL_FILES: AttachmentData[] = [
  {
    id: "1",
    filename: "design-tokens.json",
    mediaType: "application/json",
    size: "14 KB",
  },
  {
    id: "2",
    filename: "architecture-spec.pdf",
    mediaType: "application/pdf",
    size: "1.8 MB",
  },
  {
    id: "3",
    filename: "release-assets.zip",
    mediaType: "application/zip",
    size: "4.2 MB",
  },
  {
    id: "4",
    filename: "demo-recording.mp4",
    mediaType: "video/mp4",
    size: "12.6 MB",
  },
]

export function AttachmentDemo() {
  const [files, setFiles] = React.useState<AttachmentData[]>(INITIAL_FILES)
  const [variant, setVariant] = React.useState<"grid" | "inline" | "list">(
    "grid"
  )

  const handleRemove = (id?: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id))
  }

  return (
    <div className="flex w-full max-w-xl flex-col gap-4 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          {(["grid", "inline", "list"] as const).map((v) => (
            <Button
              key={v}
              size="sm"
              variant={variant === v ? "default" : "outline"}
              onClick={() => setVariant(v)}
              className="capitalize"
            >
              {v}
            </Button>
          ))}
        </div>

        {files.length < INITIAL_FILES.length && (
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setFiles(INITIAL_FILES)}
            className="gap-1.5 text-xs"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </Button>
        )}
      </div>

      {files.length === 0 ? (
        <div className="flex h-24 items-center justify-center rounded-xl border border-dashed border-border text-sm text-muted-foreground">
          All attachments removed. Click Reset to restore.
        </div>
      ) : (
        <Attachments variant={variant}>
          {files.map((file) => (
            <Attachment
              key={file.id}
              data={file}
              onRemove={() => handleRemove(file.id)}
            >
              <AttachmentPreview />
              <AttachmentInfo />
              <AttachmentRemove />
            </Attachment>
          ))}
        </Attachments>
      )}
    </div>
  )
}
