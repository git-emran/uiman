import {
  TypographyBlockquote,
  TypographyH1,
  TypographyH2,
  TypographyInlineCode,
  TypographyLead,
  TypographyList,
  TypographyMuted,
  TypographyP,
} from "@/registry/components/ui/typography"

export function TypographyDemo() {
  return (
    <div className="w-full max-w-lg mx-auto p-4 space-y-3">
      <TypographyH1>Design System</TypographyH1>
      <TypographyLead>
        Consistent typographic hierarchy built with Tailwind CSS utilities.
      </TypographyLead>
      <TypographyH2>Principles</TypographyH2>
      <TypographyP>
        Use <TypographyInlineCode>Typography</TypographyInlineCode> primitives
        to maintain uniform spacing, contrast, and scale across documentation
        and product surfaces.
      </TypographyP>
      <TypographyBlockquote>
        &ldquo;Simplicity is about subtracting the obvious and adding the
        meaningful.&rdquo;
      </TypographyBlockquote>
      <TypographyList>
        <li>Semantic HTML headings and lists</li>
        <li>Accessible contrast with design tokens</li>
      </TypographyList>
      <TypographyMuted>Last updated December 2026.</TypographyMuted>
    </div>
  )
}
