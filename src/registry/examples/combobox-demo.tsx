import * as React from "react"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
  ComboboxValue,
} from "@/registry/components/ui/combobox"

const frameworks = [
  { value: "next", label: "Next.js" },
  { value: "sveltekit", label: "SvelteKit" },
  { value: "nuxt", label: "Nuxt.js" },
  { value: "remix", label: "Remix" },
  { value: "astro", label: "Astro" },
]

const frameworkLabels = Object.fromEntries(
  frameworks.map((f) => [f.value, f.label])
)

export function ComboboxDemo() {
  const [framework, setFramework] = React.useState("next")
  const [timezone, setTimezone] = React.useState("")

  return (
    <div className="flex flex-col gap-6 p-4 w-full max-w-sm mx-auto min-h-[260px]">
      {/* Basic Framework Combobox */}
      <div className="space-y-1.5">
        <label className="text-xs font-medium text-muted-foreground">
          Framework
        </label>
        <Combobox value={framework} onValueChange={setFramework}>
          <ComboboxTrigger>
            <ComboboxValue
              placeholder="Select framework..."
              labels={frameworkLabels}
            />
          </ComboboxTrigger>
          <ComboboxContent>
            <ComboboxInput placeholder="Search framework..." />
            <ComboboxList>
              <ComboboxEmpty>No framework found.</ComboboxEmpty>
              {frameworks.map((item) => (
                <ComboboxItem
                  key={item.value}
                  value={item.value}
                  label={item.label}
                >
                  {item.label}
                </ComboboxItem>
              ))}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </div>

      {/* Grouped Combobox */}
      <div className="space-y-1.5">
        <label className="text-xs font-medium text-muted-foreground">
          Timezone
        </label>
        <Combobox value={timezone} onValueChange={setTimezone}>
          <ComboboxTrigger>
            <ComboboxValue placeholder="Select timezone..." />
          </ComboboxTrigger>
          <ComboboxContent>
            <ComboboxInput placeholder="Search timezone..." />
            <ComboboxList>
              <ComboboxEmpty>No timezone found.</ComboboxEmpty>
              <ComboboxGroup heading="North America">
                <ComboboxItem value="est" label="Eastern Standard Time (EST)">
                  Eastern Standard Time (EST)
                </ComboboxItem>
                <ComboboxItem value="pst" label="Pacific Standard Time (PST)">
                  Pacific Standard Time (PST)
                </ComboboxItem>
              </ComboboxGroup>
              <ComboboxGroup heading="Europe & Asia">
                <ComboboxItem value="gmt" label="Greenwich Mean Time (GMT)">
                  Greenwich Mean Time (GMT)
                </ComboboxItem>
                <ComboboxItem value="jst" label="Japan Standard Time (JST)">
                  Japan Standard Time (JST)
                </ComboboxItem>
              </ComboboxGroup>
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </div>
    </div>
  )
}
