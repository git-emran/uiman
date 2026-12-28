import * as React from "react"
import { ArrowUp, Globe, Search, X } from "lucide-react"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "@/registry/components/ui/input-group"

export function InputGroupDemo() {
  const [query, setQuery] = React.useState("")
  const [domain, setDomain] = React.useState("uiman")

  return (
    <div className="flex w-full max-w-sm flex-col gap-4 p-4 mx-auto">
      <InputGroup>
        <InputGroupAddon>
          <Search />
        </InputGroupAddon>
        <InputGroupInput
          placeholder="Search components..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {query && (
          <InputGroupAddon align="inline-end">
            <InputGroupButton
              size="icon-xs"
              aria-label="Clear search"
              onClick={() => setQuery("")}
            >
              <X />
            </InputGroupButton>
          </InputGroupAddon>
        )}
      </InputGroup>

      <InputGroup>
        <InputGroupAddon>
          <InputGroupText>
            <Globe />
            https://
          </InputGroupText>
        </InputGroupAddon>
        <InputGroupInput
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
          placeholder="example"
        />
        <InputGroupAddon align="inline-end">
          <InputGroupText>.dev</InputGroupText>
        </InputGroupAddon>
      </InputGroup>

      <InputGroup>
        <InputGroupTextarea placeholder="Ask, search, or write a note..." />
        <InputGroupAddon align="block-end" className="justify-between">
          <InputGroupText className="text-xs">Markdown supported</InputGroupText>
          <InputGroupButton variant="primary" size="xs">
            Send
            <ArrowUp />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}
