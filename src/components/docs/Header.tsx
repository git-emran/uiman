import * as React from "react"
import { getAllRegistryItems } from "@/registry"
import { cn } from "@/lib/utils"
import {
  BookOpen,
  Command,
  FileText,
  Layers,
  Moon,
  Search,
  Sun,
  Terminal,
  X,
} from "lucide-react"

interface HeaderProps {
  darkMode: boolean
  setDarkMode: (value: boolean | ((prev: boolean) => boolean)) => void
  currentView: string
  setCurrentView: (view: string) => void
}

export function Header({
  darkMode,
  setDarkMode,
  currentView,
  setCurrentView,
}: HeaderProps) {
  const [searchOpen, setSearchOpen] = React.useState(false)
  const [query, setQuery] = React.useState("")
  const inputRef = React.useRef<HTMLInputElement | null>(null)
  const registryItems = React.useMemo(() => getAllRegistryItems(), [])

  const openSearch = React.useCallback(() => {
    setQuery("")
    setSearchOpen(true)
  }, [])

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setSearchOpen((prev) => {
          if (!prev) setQuery("")
          return !prev
        })
      } else if (e.key === "Escape") {
        setSearchOpen(false)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  React.useEffect(() => {
    if (searchOpen) {
      requestAnimationFrame(() => inputRef.current?.focus())
    }
  }, [searchOpen])

  const filteredComponents = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return registryItems
    return registryItems.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    )
  }, [query, registryItems])

  const navigateTo = (view: string) => {
    setCurrentView(view)
    setSearchOpen(false)
  }

  const isDocsActive = currentView === "docs" || currentView === "cli"
  const isComponentsActive =
    currentView !== "home" && !isDocsActive

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/95 backdrop-blur-md supports-backdrop-filter:bg-background/60">
        <div className="container mx-auto flex h-14 max-w-screen-2xl items-center justify-between px-4 sm:px-8">
          <div className="flex items-center gap-6">
            <button
              onClick={() => setCurrentView("home")}
              className="flex items-center gap-2 font-bold text-sm tracking-tight text-foreground hover:opacity-80 transition-opacity cursor-pointer"
            >
              <Layers className="h-5 w-5" />
              <span>uiman</span>
            </button>

            <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
              <button
                onClick={() => setCurrentView("docs")}
                className={cn(
                  "transition-colors cursor-pointer",
                  isDocsActive
                    ? "text-foreground"
                    : "text-foreground/60 hover:text-foreground/80"
                )}
              >
                Docs
              </button>
              <button
                onClick={() => setCurrentView("card")}
                className={cn(
                  "transition-colors cursor-pointer",
                  isComponentsActive
                    ? "text-foreground"
                    : "text-foreground/60 hover:text-foreground/80"
                )}
              >
                Components
              </button>
            </nav>
          </div>

          <div className="flex items-center gap-2">
            {/* Search Trigger */}
            <button
              type="button"
              onClick={openSearch}
              className="inline-flex h-8 w-44 sm:w-56 items-center justify-between rounded-md border border-input bg-muted/40 px-3 text-xs text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                <Search className="h-3.5 w-3.5" />
                <span>Search documentation...</span>
              </span>
              <kbd className="pointer-events-none hidden sm:inline-flex h-5 select-none items-center gap-0.5 rounded border border-border bg-background px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
                <Command className="h-2.5 w-2.5" />K
              </kbd>
            </button>

            {/* GitHub Icon Link */}
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-foreground/70 transition-colors hover:bg-accent hover:text-accent-foreground"
              aria-label="GitHub Repository"
            >
              <svg
                className="h-4 w-4 fill-current"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                />
              </svg>
            </a>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode((prev) => !prev)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-foreground/70 transition-colors hover:bg-accent hover:text-accent-foreground cursor-pointer"
              aria-label="Toggle theme"
            >
              {darkMode ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Command Search Dialog */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 pt-[15vh] p-4 backdrop-blur-xs animate-overlay-show"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-xl border border-border bg-popover text-popover-foreground shadow-2xl animate-content-show"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center border-b border-border px-3">
              <Search className="mr-2 h-4 w-4 shrink-0 text-muted-foreground" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a component or doc page..."
                className="flex h-11 w-full bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="rounded-sm p-1 text-muted-foreground hover:text-foreground cursor-pointer"
                aria-label="Close search"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-72 overflow-y-auto p-2">
              <div className="px-2 py-1.5 text-xs font-medium text-muted-foreground">
                Pages
              </div>
              <button
                type="button"
                onClick={() => navigateTo("docs")}
                className="flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm hover:bg-accent hover:text-accent-foreground cursor-pointer"
              >
                <BookOpen className="h-4 w-4 text-muted-foreground" />
                <span>Installation & Setup</span>
              </button>
              <button
                type="button"
                onClick={() => navigateTo("cli")}
                className="flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm hover:bg-accent hover:text-accent-foreground cursor-pointer"
              >
                <Terminal className="h-4 w-4 text-muted-foreground" />
                <span>CLI & Code Ownership</span>
              </button>

              <div className="mt-2 px-2 py-1.5 text-xs font-medium text-muted-foreground">
                Components ({filteredComponents.length})
              </div>
              {filteredComponents.length === 0 ? (
                <p className="py-6 text-center text-sm text-muted-foreground">
                  No components found.
                </p>
              ) : (
                filteredComponents.map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => navigateTo(item.name)}
                    className="flex w-full items-center justify-between rounded-md px-2 py-2 text-sm hover:bg-accent hover:text-accent-foreground cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <FileText className="h-4 w-4 text-muted-foreground" />
                      <span>{item.title}</span>
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {item.category}
                    </span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
