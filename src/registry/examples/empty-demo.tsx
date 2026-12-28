import { ArrowUpRight, FolderPlus } from "lucide-react"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/registry/components/ui/empty"

export function EmptyDemo() {
  return (
    <div className="w-full max-w-md mx-auto p-4">
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <FolderPlus />
          </EmptyMedia>
          <EmptyTitle>No Projects Yet</EmptyTitle>
          <EmptyDescription>
            You haven&apos;t created any projects yet. Get started by creating
            your first project.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-xs hover:bg-primary/90 cursor-pointer"
            >
              Create Project
            </button>
            <button
              type="button"
              className="inline-flex h-9 items-center justify-center rounded-md border border-border bg-background px-4 py-2 text-sm font-medium text-foreground hover:bg-accent cursor-pointer"
            >
              Import Project
            </button>
          </div>
          <a
            href="#docs"
            onClick={(e) => e.preventDefault()}
            className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
          >
            Learn more
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </EmptyContent>
      </Empty>
    </div>
  )
}
