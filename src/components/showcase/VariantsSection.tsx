import { ComponentExample } from "./ComponentExample"
import type { VariantGroupDoc } from "@/registry/docs/types"

interface VariantsSectionProps {
  variants: VariantGroupDoc[]
}

export function VariantsSection({ variants }: VariantsSectionProps) {
  return (
    <div className="flex flex-col gap-8">
      {variants.map((group) => (
        <div
          key={`${group.component ?? "root"}-${group.name}`}
          className="flex flex-col gap-3"
        >
          <div className="flex flex-col gap-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-mono text-base font-semibold tracking-tight text-foreground">
                {group.name}
              </h3>
              {group.component && (
                <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                  {group.component}
                </code>
              )}
              {group.default && (
                <code className="rounded border border-border px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                  default: {group.default}
                </code>
              )}
            </div>
            {group.description && (
              <p className="text-sm text-muted-foreground leading-relaxed">
                {group.description}
              </p>
            )}
          </div>

          {group.preview && (
            <ComponentExample
              component={group.preview.component}
              code={group.preview.code}
              minHeight="min-h-[160px]"
            />
          )}

          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40 text-xs font-medium text-muted-foreground">
                  <th className="px-4 py-2.5">Option</th>
                  <th className="px-4 py-2.5">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {group.options.map((opt) => (
                  <tr key={opt.value} className="bg-background">
                    <td className="whitespace-nowrap px-4 py-2.5 align-top">
                      <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs font-medium text-foreground">
                        {opt.value}
                      </code>
                    </td>
                    <td className="px-4 py-2.5 align-top text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {opt.description}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  )
}
