import { cn } from "@/lib/utils"
import { getAllRegistryItems } from "@/registry"
import {
  AppWindow,
  BarChart3,
  BookOpen,
  CalendarDays,
  CheckSquare,
  ChevronRight,
  ChevronsUpDown,
  Code2,
  Command as CommandIcon,
  GalleryHorizontalEnd,
  Layers,
  ListFilter,
  MessageCircle,
  MousePointerClick,
  Paperclip,
  Ratio,
  ShieldAlert,
  Table2,
  Tag,
  Terminal,
  UserCircle,
  Box,
  type LucideIcon,
} from "lucide-react"

interface SidebarItem {
  id: string
  label: string
  icon: LucideIcon
}

interface SidebarSection {
  title: string
  items: SidebarItem[]
}

interface SidebarProps {
  currentView: string
  setCurrentView: (view: string) => void
}

const iconMap: Record<string, LucideIcon> = {
  card: Layers,
  "alert-dialog": ShieldAlert,
  "aspect-ratio": Ratio,
  attachment: Paperclip,
  avatar: UserCircle,
  badge: Tag,
  breadcrumb: ChevronRight,
  bubble: MessageCircle,
  carousel: GalleryHorizontalEnd,
  chart: BarChart3,
  checkbox: CheckSquare,
  "code-block": Code2,
  collapsible: ChevronsUpDown,
  combobox: ListFilter,
  command: CommandIcon,
  "context-menu": MousePointerClick,
  "data-table": Table2,
  "date-picker": CalendarDays,
  dialog: AppWindow,
}

export function Sidebar({ currentView, setCurrentView }: SidebarProps) {
  const registryItems = getAllRegistryItems()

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
        { id: "docs", label: "Installation", icon: BookOpen },
        { id: "cli", label: "CLI", icon: Terminal },
      ],
    },
    ...dynamicSections,
  ]

  return (
    <aside className="w-full md:w-56 lg:w-60 shrink-0 border-b md:border-b-0 md:border-r border-border/40 py-6 md:pr-6 md:min-h-[calc(100vh-3.5rem)]">
      <div className="flex flex-col space-y-5">
        {sections.map((section, idx) => (
          <div key={idx} className="flex flex-col space-y-1">
            <h4 className="px-2 py-1 text-sm font-semibold tracking-tight text-foreground">
              {section.title}
            </h4>
            <div className="grid grid-flow-row auto-rows-max text-sm gap-0.5">
              {section.items.map((item) => {
                const Icon = item.icon
                const isActive = currentView === item.id
                return (
                  <button
                    key={item.id}
                    onClick={() => setCurrentView(item.id)}
                    className={cn(
                      "group flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left transition-colors cursor-pointer",
                      isActive
                        ? "bg-muted font-medium text-foreground"
                        : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                    )}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0 opacity-70" />
                    <span>{item.label}</span>
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </aside>
  )
}
