import { cn } from "@/lib/utils"
import { getAllRegistryItems } from "@/registry"
import {
  BookOpen,
  Layers,
  ShieldAlert,
  Sparkles,
  Tag,
  Terminal,
  Box,
  type LucideIcon,
} from "lucide-react"

interface SidebarItem {
  id: string
  label: string
  icon: LucideIcon
  badge?: string
}

interface SidebarSection {
  title: string
  items: SidebarItem[]
}

interface SidebarProps {
  currentView: string
  setCurrentView: (view: string) => void
}

// Map components or fallback to clean Box icon
const iconMap: Record<string, LucideIcon> = {
  card: Layers,
  "alert-dialog": ShieldAlert,
  badge: Tag,
}

export function Sidebar({ currentView, setCurrentView }: SidebarProps) {
  const registryItems = getAllRegistryItems()

  // Dynamically group components by category
  const categoryGroups: Record<string, SidebarItem[]> = {}

  registryItems.forEach((item) => {
    const category = item.category || "Components"
    if (!categoryGroups[category]) {
      categoryGroups[category] = []
    }
    const IconComponent = iconMap[item.name] || Box
    categoryGroups[category].push({
      id: item.name,
      label: item.title,
      icon: IconComponent,
    })
  })

  const dynamicSections: SidebarSection[] = Object.entries(categoryGroups).map(
    ([categoryTitle, items]) => ({
      title: categoryTitle,
      items,
    })
  )

  const sections: SidebarSection[] = [
    {
      title: "Getting Started",
      items: [
        { id: "docs", label: "Installation & Setup", icon: BookOpen },
        { id: "cli", label: "CLI & Code Ownership", icon: Terminal },
      ],
    },
    ...dynamicSections,
  ]

  return (
    <aside className="w-full md:w-64 shrink-0 border-r border-border/80 bg-background/50 p-6 md:min-h-[calc(100vh-3.5rem)]">
      <div className="flex flex-col space-y-6">
        {sections.map((section, idx) => (
          <div key={idx} className="flex flex-col space-y-2">
            <h4 className="px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {section.title}
            </h4>
            <div className="flex flex-col space-y-1">
              {section.items.map((item) => {
                const Icon = item.icon
                const isActive = currentView === item.id
                return (
                  <button
                    key={item.id}
                    onClick={() => setCurrentView(item.id)}
                    className={cn(
                      "flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-all duration-150 cursor-pointer",
                      isActive
                        ? "bg-primary text-primary-foreground font-semibold shadow-xs"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </div>
                    {item.badge && (
                      <span
                        className={cn(
                          "rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
                          isActive
                            ? "bg-primary-foreground text-primary"
                            : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20"
                        )}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
          </div>
        ))}

        <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 mt-6">
          <div className="flex items-center gap-2 text-primary font-semibold text-xs mb-1">
            <Sparkles className="h-4 w-4" />
            <span>Rock Solid Architecture</span>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Copy components straight into your code base. You control all styles, props, and primitives.
          </p>
        </div>
      </div>
    </aside>
  )
}
