import { useState, useEffect } from "react"
import { Header } from "@/components/docs/Header"
import { Sidebar } from "@/components/docs/Sidebar"
import { Footer } from "@/components/docs/Footer"
import { Home } from "@/pages/Home"
import { DocsPage } from "@/pages/DocsPage"
import { ComponentDetailPage } from "@/pages/ComponentDetailPage"

export function App() {
  const [darkMode, setDarkMode] = useState(true)
  const [currentView, setCurrentView] = useState("home")

  useEffect(() => {
    const root = document.documentElement
    if (darkMode) {
      root.classList.add("dark")
    } else {
      root.classList.remove("dark")
    }
  }, [darkMode])

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans antialiased selection:bg-primary selection:text-primary-foreground">
      {/* Top Header */}
      <Header
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        currentView={currentView}
        setCurrentView={setCurrentView}
      />

      {/* Main App Body */}
      {currentView === "home" ? (
        <main className="flex-1">
          <Home setCurrentView={setCurrentView} />
        </main>
      ) : (
        <div className="container mx-auto max-w-screen-2xl flex-1 px-4 sm:px-8">
          <div className="flex flex-col md:flex-row gap-8">
            <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
            <main className="flex-1 py-6 min-w-0">
              {currentView === "docs" || currentView === "cli" ? (
                <DocsPage />
              ) : (
                <ComponentDetailPage componentName={currentView} />
              )}
            </main>
          </div>
        </div>
      )}

      {/* Footer */}
      <Footer />
    </div>
  )
}

export default App
