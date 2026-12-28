import type { ApiComponentDoc } from "@/registry/docs/types"
import { Keyboard } from "lucide-react"

interface ApiReferenceProps {
  api: ApiComponentDoc[]
  accessibility?: string[]
  notes?: string[]
}

export function ApiReference({ api, accessibility, notes }: ApiReferenceProps) {
  return (
    <div className="flex flex-col gap-8">
      {api.map((comp) => (
        <div key={comp.name} className="flex flex-col gap-3">
          <div className="flex flex-col gap-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-mono text-base font-semibold tracking-tight text-foreground">
                {comp.name}
              </h3>
              {comp.extends && (
                <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                  extends {comp.extends}
                </code>
              )}
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {comp.description}
            </p>
          </div>

          {comp.props && comp.props.length > 0 && (
            <div className="overflow-x-auto rounded-lg border border-border">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/40 text-xs font-medium text-muted-foreground">
                    <th className="px-4 py-2.5">Prop</th>
                    <th className="px-4 py-2.5">Type</th>
                    <th className="px-4 py-2.5">Default</th>
                    <th className="px-4 py-2.5">Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {comp.props.map((prop) => (
                    <tr key={prop.name} className="bg-background">
                      <td className="whitespace-nowrap px-4 py-3 align-top">
                        <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs font-medium text-foreground">
                          {prop.name}
                        </code>
                      </td>
                      <td className="px-4 py-3 align-top">
                        <code className="font-mono text-xs text-foreground/85">
                          {prop.type}
                        </code>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 align-top">
                        <code className="font-mono text-xs text-muted-foreground">
                          {prop.default ?? "—"}
                        </code>
                      </td>
                      <td className="px-4 py-3 align-top text-xs sm:text-sm text-muted-foreground leading-relaxed">
                        {prop.description}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {comp.dataAttributes && comp.dataAttributes.length > 0 && (
            <div className="overflow-x-auto rounded-lg border border-border">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/40 text-xs font-medium text-muted-foreground">
                    <th className="px-4 py-2">Data Attribute</th>
                    <th className="px-4 py-2">Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {comp.dataAttributes.map((attr) => (
                    <tr key={attr.name} className="bg-background">
                      <td className="whitespace-nowrap px-4 py-2.5 align-top">
                        <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs font-medium text-foreground">
                          {attr.name}
                        </code>
                      </td>
                      <td className="px-4 py-2.5 align-top text-xs sm:text-sm text-muted-foreground">
                        {attr.description}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ))}

      {accessibility && accessibility.length > 0 && (
        <div className="rounded-lg border border-border bg-muted/30 p-5">
          <div className="mb-2.5 flex items-center gap-2 text-sm font-semibold text-foreground">
            <Keyboard className="h-4 w-4 text-primary" />
            <span>Accessibility &amp; Keyboard Interactions</span>
          </div>
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">
            {accessibility.map((item) => (
              <li key={item} className="leading-relaxed">
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}

      {notes && notes.length > 0 && (
        <div className="rounded-lg border border-border bg-card p-5">
          <h4 className="mb-2 text-sm font-semibold text-foreground">Notes</h4>
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">
            {notes.map((note) => (
              <li key={note} className="leading-relaxed">
                {note}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
