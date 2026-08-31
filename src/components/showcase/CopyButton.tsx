import * as React from "react"
import { Check, Copy } from "lucide-react"
import { cn } from "@/lib/utils"

interface CopyButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string
  label?: string
}

export function CopyButton({ value, label, className, ...props }: CopyButtonProps) {
  const [hasCopied, setHasCopied] = React.useState(false)

  React.useEffect(() => {
    if (hasCopied) {
      const timer = setTimeout(() => setHasCopied(false), 2000)
      return () => clearTimeout(timer)
    }
  }, [hasCopied])

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setHasCopied(true)
    } catch (err) {
      console.error("Failed to copy code: ", err)
    }
  }

  return (
    <button
      type="button"
      className={cn(
        "relative z-10 inline-flex items-center gap-1.5 rounded-md border border-border bg-background/80 px-2.5 py-1.5 text-xs font-medium backdrop-blur-xs transition-all duration-150 hover:bg-muted focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring cursor-pointer select-none",
        className
      )}
      onClick={copyToClipboard}
      {...props}
    >
      {hasCopied ? (
        <>
          <Check className="h-3.5 w-3.5 text-emerald-500 animate-in zoom-in-50 duration-200" />
          <span className="text-emerald-500 font-semibold">{label || "Copied!"}</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5 text-muted-foreground" />
          <span>{label || "Copy"}</span>
        </>
      )}
    </button>
  )
}
