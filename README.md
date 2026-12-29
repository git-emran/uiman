# UIMAN

A modern, accessible, zero-bloat **React + TypeScript + Tailwind CSS** component library and CLI registry inspired by **shadcn/ui**.

UIMAN gives you full ownership of your UI code. Instead of installing an opaque package, you copy components directly into your project via the CLI or manual setup—complete with Tailwind CSS v4 design tokens, dark mode support, and clean TypeScript APIs.

---

## Features

- **61 Production-Ready Components** across 5 categories: **Form (17)**, **Data Display (20)**, **Overlay (10)**, **Layout (7)**, and **Navigation (7)**.
- **Open Code Ownership**: Components are added as standalone `.tsx` files in `src/components/ui/`.
- **CLI & Manual Installation**: Add any component in seconds with `npx uiman add <component>`.
- **Tailwind CSS v4 & Design Tokens**: Semantic CSS variables for light and dark themes.
- **Accessible by Default**: Built with semantic HTML, ARIA attributes, focus management, and keyboard navigation.
- **Full Documentation App**: Includes live interactive previews, **Installation** (CLI + Manual), **Usage**, **Examples**, **Variants**, and **API Reference** pages for every component.

---

## Quick Start

### 1. Install Dependencies

Install the core utility and icon packages in your React + Tailwind CSS project:

```bash
npm install clsx tailwind-merge class-variance-authority lucide-react
```

### 2. Add the `cn` Utility Helper

Create `src/lib/utils.ts`:

```ts
import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

### 3. Configure Path Aliases

Ensure `@/*` resolves to `./src/*` in your `tsconfig.json` and bundler config (e.g., Vite):

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

### 4. Add Design System Tokens

Add the Tailwind CSS v4 import and theme variables to your global stylesheet (e.g., `src/index.css`):

```css
@import "tailwindcss";

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 240 10% 3.9%;
    --card: 0 0% 100%;
    --card-foreground: 240 10% 3.9%;
    --primary: 240 5.9% 10%;
    --primary-foreground: 0 0% 98%;
    --secondary: 240 4.8% 95.9%;
    --secondary-foreground: 240 5.9% 10%;
    --muted: 240 4.8% 95.9%;
    --muted-foreground: 240 3.8% 46.1%;
    --accent: 240 4.8% 95.9%;
    --accent-foreground: 240 5.9% 10%;
    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 0 0% 98%;
    --border: 240 5.9% 90%;
    --input: 240 5.9% 90%;
    --ring: 240 5.9% 10%;
    --radius: 0.5rem;
  }

  .dark {
    --background: 240 10% 3.9%;
    --foreground: 0 0% 98%;
    --card: 240 10% 3.9%;
    --card-foreground: 0 0% 98%;
    --primary: 0 0% 98%;
    --primary-foreground: 240 5.9% 10%;
    --secondary: 240 3.7% 15.9%;
    --secondary-foreground: 0 0% 98%;
    --muted: 240 3.7% 15.9%;
    --muted-foreground: 240 5% 64.9%;
    --accent: 240 3.7% 15.9%;
    --accent-foreground: 0 0% 98%;
    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 0 0% 98%;
    --border: 240 3.7% 15.9%;
    --input: 240 3.7% 15.9%;
    --ring: 240 4.9% 83.9%;
  }
}
```

---

## CLI Usage

Use the `uiman` CLI to copy any component from the registry directly into `src/components/ui/<component>.tsx`:

```bash
# npm
npx uiman add input

# pnpm
pnpm dlx uiman add input

# yarn
yarn dlx uiman add input

# bun
bunx --bun uiman add input
```

Check setup instructions anytime:

```bash
npx uiman init
```

When running from a local clone of this repository:

```bash
node bin/cli.js add card
```

---

## Example Usage

Once added, import and compose components directly in your app:

```tsx
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

export function SubscribeForm() {
  return (
    <form className="flex w-full max-w-sm flex-col gap-3">
      <div className="grid gap-1.5">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" placeholder="you@example.com" />
      </div>
      <Button type="submit">Subscribe</Button>
    </form>
  )
}
```

---

## Component Catalog (61 Components)

### Form (17)
`checkbox` · `combobox` · `date-picker` · `field` · `input` · `input-group` · `input-otp` · `label` · `native-select` · `questionnaire` · `radio-group` · `select` · `slider` · `switch` · `textarea` · `toggle` · `toggle-group`

### Data Display (20)
`attachment` · `avatar` · `badge` · `bubble` · `card` · `carousel` · `chart` · `code-block` · `data-table` · `empty` · `item` · `kbd` · `marker` · `message` · `progress` · `skeleton` · `spinner` · `table` · `trace` · `typography`

### Overlay (10)
`alert-dialog` · `context-menu` · `dialog` · `drawer` · `dropdown-menu` · `hover-card` · `popover` · `sheet` · `toast` · `tooltip`

### Layout (7)
`aspect-ratio` · `collapsible` · `direction` · `message-scroller` · `resizable` · `scroll-area` · `separator`

### Navigation (7)
`breadcrumb` · `command` · `menubar` · `navigation-menu` · `pagination` · `sidebar` · `tabs`

---

## Local Development & Scripts

Clone the repository and start the interactive documentation site:

```bash
git clone https://github.com/git-emran/uiman.git
cd uiman
npm install
npm run dev
```

### Available Scripts

| Script | Description |
| :--- | :--- |
| `npm run dev` | Builds `bin/registry.json` and starts the Vite dev server |
| `npm run build` | Builds the CLI registry, runs `tsc -b`, and bundles with Vite |
| `npm run build:registry` | Compiles `src/registry/components/ui/*.tsx` into `bin/registry.json` |
| `npm run create:component <name> [category] [description]` | Scaffolds a new component, demo, and registry entry |
| `npm run lint` | Runs `oxlint` across the codebase |
| `npm run preview` | Previews the production Vite build locally |

---

## Project Structure

```text
uiman/
├── bin/
│   ├── cli.js                    # CLI executable (`npx uiman add <name>`)
│   └── registry.json             # Auto-generated CLI component registry
├── scripts/
│   ├── build-registry.mjs        # Compiles component sources into bin/registry.json
│   └── create-component.mjs      # Scaffolds new components + demos + metadata
└── src/
    ├── components/
    │   ├── docs/                 # Header, Sidebar, TableOfContents, Footer
    │   ├── showcase/             # ComponentExample, InstallationTabs, VariantsSection, ApiReference
    │   └── ui/                   # Core UI primitives used by the docs app
    ├── pages/                    # Home, DocsPage, ComponentDetailPage
    └── registry/
        ├── components/ui/        # Source of truth for all 61 registry components
        ├── examples/             # Interactive demos for each component
        ├── docs/                 # Usage, examples, variants, and API docs per category
        ├── registry.json         # Component metadata manifest
        └── index.ts              # Dynamic Vite registry loader
```

---

## Contributing New Components

Use the built-in generator to scaffold a new component, demo, and registry entry:

```bash
npm run create:component my-component "Data Display" "Short description of the component."
```

Then add its documentation entry under `src/registry/docs/` and verify with:

```bash
npm run build && npm run lint
```

For full maintenance details, see [maintanance.md](./maintanance.md).
