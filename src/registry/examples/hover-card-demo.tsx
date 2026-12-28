import { CalendarDays } from "lucide-react"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/registry/components/ui/hover-card"

export function HoverCardDemo() {
  return (
    <div className="flex items-center justify-center p-8">
      <HoverCard openDelay={200} closeDelay={150}>
        <HoverCardTrigger
          href="#nextjs"
          onClick={(e) => e.preventDefault()}
          className="inline-flex items-center text-sm font-medium underline underline-offset-4 hover:text-primary"
        >
          @nextjs
        </HoverCardTrigger>

        <HoverCardContent className="w-80">
          <div className="flex justify-between gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
              N
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-semibold">@nextjs</h4>
              <p className="text-sm text-muted-foreground">
                The React Framework – created and maintained by @vercel.
              </p>
              <div className="flex items-center pt-2 text-xs text-muted-foreground">
                <CalendarDays className="mr-2 h-3.5 w-3.5 opacity-70" />
                Joined December 2021
              </div>
            </div>
          </div>
        </HoverCardContent>
      </HoverCard>
    </div>
  )
}
