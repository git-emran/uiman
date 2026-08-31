import * as React from "react"
import rawRegistryMeta from "./registry.json"

export interface ComponentRegistryItem {
  name: string
  title: string
  description: string
  category: "Data Display" | "Overlay" | "Form" | "Navigation" | string
  dependencies: string[]
  cliCommand: string
  demoComponent: React.ComponentType
  sourceCode: string
  usageCode: string
}

interface RawRegistryEntry {
  name: string
  title: string
  description: string
  category: string
  dependencies: string[]
  cliCommand: string
  demoName: string
  sourceFile: string
  demoFile: string
  usageFile?: string
}

// 1. Raw source code strings imported directly from component .tsx files
const sourceModules = import.meta.glob("./components/ui/*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>

// 2. Demo component modules for interactive preview
const demoModules = import.meta.glob("./examples/*.tsx", {
  eager: true,
}) as Record<string, Record<string, React.ComponentType>>

// 3. Raw usage/demo code strings for code preview tab
const demoSourceModules = import.meta.glob("./examples/*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>

export const registry: Record<string, ComponentRegistryItem> = {}

const metadataMap = rawRegistryMeta as Record<string, RawRegistryEntry>

for (const [key, item] of Object.entries(metadataMap)) {
  const sourcePath = `./components/ui/${item.sourceFile}`
  const demoPath = `./examples/${item.demoFile}`

  const sourceCode = sourceModules[sourcePath] || "// Source code not found"
  const usageCode = demoSourceModules[demoPath] || "// Usage example not found"
  const demoExports = demoModules[demoPath] || {}
  
  // Find exported demo component by name or fallback to default/first export
  const demoComponent =
    demoExports[item.demoName] ||
    (Object.values(demoExports)[0] as React.ComponentType) ||
    (() => React.createElement("div", { className: "p-4 text-muted-foreground" }, `Demo for ${item.title}`))

  registry[key] = {
    name: item.name,
    title: item.title,
    description: item.description,
    category: item.category,
    dependencies: item.dependencies || [],
    cliCommand: item.cliCommand || `npx uiman add ${item.name}`,
    demoComponent,
    sourceCode,
    usageCode,
  }
}

export function getRegistryItem(name: string): ComponentRegistryItem | undefined {
  return registry[name.toLowerCase()]
}

export function getAllRegistryItems(): ComponentRegistryItem[] {
  return Object.values(registry)
}
