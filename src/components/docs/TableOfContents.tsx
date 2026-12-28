import { cn } from "@/lib/utils"

export interface TocItem {
  id: string
  label: string
  level?: number
}

interface TableOfContentsProps {
  items: TocItem[]
}

export function TableOfContents({ items }: TableOfContentsProps) {
  if (items.length === 0) return null

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  return (
    <aside className="hidden xl:block w-52 shrink-0">
      <div className="sticky top-24 flex flex-col gap-2.5 text-xs">
        <p className="font-semibold text-foreground tracking-tight">On This Page</p>
        <nav className="flex flex-col gap-1.5 border-l border-border pl-3">
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className={cn(
                "text-left text-muted-foreground transition-colors hover:text-foreground cursor-pointer",
                item.level === 2 && "pl-3 text-[11px]"
              )}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </aside>
  )
}
