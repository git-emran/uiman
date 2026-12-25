import * as React from "react"
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/registry/components/ui/breadcrumb"
import { Home, Slash } from "lucide-react"

export function BreadcrumbDemo() {
  const [expanded, setExpanded] = React.useState(false)

  return (
    <div className="flex flex-col gap-6 p-4">
      {/* Standard Chevron Breadcrumb with Interactive Ellipsis */}
      <div className="rounded-xl border border-border bg-card px-4 py-3 shadow-xs">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#home" onClick={(e) => e.preventDefault()}>
                <Home className="h-3.5 w-3.5" />
                <span>Home</span>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            {expanded ? (
              <>
                <BreadcrumbItem>
                  <BreadcrumbLink
                    href="#workspace"
                    onClick={(e) => e.preventDefault()}
                  >
                    Workspace
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink
                    href="#ui-kit"
                    onClick={(e) => e.preventDefault()}
                  >
                    UI Kit
                  </BreadcrumbLink>
                </BreadcrumbItem>
              </>
            ) : (
              <BreadcrumbItem>
                <button
                  type="button"
                  onClick={() => setExpanded(true)}
                  title="Expand path"
                  className="cursor-pointer rounded-md focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                >
                  <BreadcrumbEllipsis />
                </button>
              </BreadcrumbItem>
            )}
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink
                href="#components"
                onClick={(e) => e.preventDefault()}
              >
                Components
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      {/* Custom Slash Separator */}
      <div className="rounded-xl border border-border bg-card px-4 py-3 shadow-xs">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#docs" onClick={(e) => e.preventDefault()}>
                Docs
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator>
              <Slash />
            </BreadcrumbSeparator>
            <BreadcrumbItem>
              <BreadcrumbLink
                href="#navigation"
                onClick={(e) => e.preventDefault()}
              >
                Navigation
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator>
              <Slash />
            </BreadcrumbSeparator>
            <BreadcrumbItem>
              <BreadcrumbPage>Current Page</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
    </div>
  )
}
