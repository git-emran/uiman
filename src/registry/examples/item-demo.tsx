import { BadgeCheck, ChevronRight, ShieldAlert } from "lucide-react"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@/registry/components/ui/item"

export function ItemDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-4 p-4 mx-auto">
      <Item variant="outline">
        <ItemContent>
          <ItemTitle>Basic Item</ItemTitle>
          <ItemDescription>
            A simple item with title, description, and an action button.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <button
            type="button"
            className="inline-flex h-8 items-center justify-center rounded-md border border-border bg-background px-3 text-xs font-medium text-foreground hover:bg-accent cursor-pointer"
          >
            Action
          </button>
        </ItemActions>
      </Item>

      <ItemGroup className="rounded-xl border border-border bg-card">
        <Item size="sm">
          <ItemMedia variant="icon">
            <BadgeCheck />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Your profile has been verified.</ItemTitle>
            <ItemDescription>Two-factor authentication is active.</ItemDescription>
          </ItemContent>
          <ItemActions>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </ItemActions>
        </Item>

        <ItemSeparator />

        <Item size="sm">
          <ItemMedia variant="icon">
            <ShieldAlert />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Security alert</ItemTitle>
            <ItemDescription>New sign-in detected from macOS.</ItemDescription>
          </ItemContent>
          <ItemActions>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </ItemActions>
        </Item>
      </ItemGroup>
    </div>
  )
}
