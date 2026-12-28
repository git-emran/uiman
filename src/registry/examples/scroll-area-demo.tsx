import { ScrollArea } from "@/registry/components/ui/scroll-area"
import { Separator } from "@/registry/components/ui/separator"

const tags = Array.from({ length: 30 }).map(
  (_, i, a) => `v1.2.0-beta.${a.length - i}`
)

export function ScrollAreaDemo() {
  return (
    <div className="flex justify-center p-4">
      <ScrollArea className="h-64 w-56 rounded-xl border border-border bg-card">
        <div className="p-4">
          <h4 className="mb-3 text-sm font-medium leading-none">Tags</h4>
          {tags.map((tag, index) => (
            <div key={tag}>
              <div className="py-1.5 text-sm text-foreground">{tag}</div>
              {index < tags.length - 1 && <Separator />}
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}
