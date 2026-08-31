import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/components/ui/card"
import { Button } from "@/registry/components/ui/button"
import { BellRing, Check, ShieldAlert } from "lucide-react"

export function CardDemo() {
  return (
    <Card className="w-full max-w-[380px] border-border bg-card shadow-lg transition-all duration-300 hover:shadow-xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BellRing className="h-5 w-5 text-primary" />
          Notifications
        </CardTitle>
        <CardDescription>
          You have 3 unread messages and 1 security alert.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="flex items-center space-x-4 rounded-md border p-4 bg-muted/30">
          <ShieldAlert className="h-6 w-6 text-amber-500" />
          <div className="flex-1 space-y-1">
            <p className="text-sm font-medium leading-none">
              Security Protocol
            </p>
            <p className="text-sm text-muted-foreground">
              2FA authentication active
            </p>
          </div>
        </div>
        <div className="space-y-2">
          {[
            { title: "Your call has been confirmed.", time: "1 hour ago" },
            { title: "You have a new message!", time: "1 hour ago" },
            { title: "Your subscription is expiring.", time: "2 hours ago" },
          ].map((item, index) => (
            <div
              key={index}
              className="mb-2 grid grid-cols-[25px_1fr] items-start pb-2 last:mb-0 last:pb-0"
            >
              <span className="flex h-2 w-2 translate-y-1.5 rounded-full bg-sky-500" />
              <div className="space-y-1">
                <p className="text-sm font-medium leading-none">
                  {item.title}
                </p>
                <p className="text-sm text-muted-foreground">{item.time}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full gap-2">
          <Check className="h-4 w-4" /> Mark all as read
        </Button>
      </CardFooter>
    </Card>
  )
}
