import { Badge } from "@/registry/components/ui/badge"
import { AlertCircle, CheckCircle2, Sparkles, Zap } from "lucide-react"

export function BadgeDemo() {
  return (
    <div className="flex flex-col items-center gap-5 p-4">
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <Badge>Default</Badge>
        <Badge variant="secondary">Secondary</Badge>
        <Badge variant="outline">Outline</Badge>
        <Badge variant="destructive">Destructive</Badge>
        <Badge variant="success">
          <CheckCircle2 className="h-3 w-3" />
          Operational
        </Badge>
        <Badge variant="warning">
          <AlertCircle className="h-3 w-3" />
          Pending
        </Badge>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <Badge size="sm" rounded="default">
          v2.4.0
        </Badge>
        <Badge variant="secondary" rounded="full">
          <Sparkles className="h-3 w-3" />
          New Release
        </Badge>
        <Badge variant="outline" size="lg" rounded="full">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          Live Preview
        </Badge>
        <Badge variant="default" size="lg" rounded="default">
          <Zap className="h-3.5 w-3.5" />
          Pro Plan
        </Badge>
      </div>
    </div>
  )
}
