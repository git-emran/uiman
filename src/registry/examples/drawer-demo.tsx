import * as React from "react"
import { Minus, Plus } from "lucide-react"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  type DrawerDirection,
} from "@/registry/components/ui/drawer"

export function DrawerDemo() {
  const [goal, setGoal] = React.useState(350)
  const [direction, setDirection] = React.useState<DrawerDirection>("bottom")

  const adjustGoal = (delta: number) => {
    setGoal((prev) => Math.max(200, Math.min(400, prev + delta)))
  }

  return (
    <div className="flex flex-col items-center justify-center gap-4 p-4">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {(["bottom", "right", "left", "top"] as const).map((side) => (
          <button
            key={side}
            type="button"
            onClick={() => setDirection(side)}
            className={`rounded-md border px-2.5 py-1 text-xs font-medium capitalize transition-colors cursor-pointer ${
              direction === side
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-background text-muted-foreground hover:text-foreground"
            }`}
          >
            {side}
          </button>
        ))}
      </div>

      <Drawer direction={direction}>
        <DrawerTrigger className="inline-flex h-9 items-center justify-center rounded-md border border-border bg-background px-4 py-2 text-sm font-medium text-foreground shadow-xs transition-colors hover:bg-accent cursor-pointer">
          Open Drawer ({direction})
        </DrawerTrigger>

        <DrawerContent>
          <div className="mx-auto w-full max-w-sm">
            <DrawerHeader>
              <DrawerTitle>Move Goal</DrawerTitle>
              <DrawerDescription>
                Set your daily activity goal.
              </DrawerDescription>
            </DrawerHeader>

            <div className="p-4 pb-0">
              <div className="flex items-center justify-center space-x-4">
                <button
                  type="button"
                  onClick={() => adjustGoal(-10)}
                  disabled={goal <= 200}
                  aria-label="Decrease goal"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background hover:bg-accent disabled:opacity-50 cursor-pointer"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <div className="flex-1 text-center">
                  <div className="text-5xl font-bold tracking-tighter">
                    {goal}
                  </div>
                  <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                    Calories / day
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => adjustGoal(10)}
                  disabled={goal >= 400}
                  aria-label="Increase goal"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background hover:bg-accent disabled:opacity-50 cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            <DrawerFooter>
              <DrawerClose className="inline-flex h-9 w-full items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-xs hover:bg-primary/90 cursor-pointer">
                Submit
              </DrawerClose>
              <DrawerClose className="inline-flex h-9 w-full items-center justify-center rounded-md border border-border bg-background px-4 py-2 text-sm font-medium text-foreground hover:bg-accent cursor-pointer">
                Cancel
              </DrawerClose>
            </DrawerFooter>
          </div>
        </DrawerContent>
      </Drawer>
    </div>
  )
}
