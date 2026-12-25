import * as React from "react"
import {
  Bubble,
  BubbleAvatar,
  BubbleBody,
  BubbleContent,
  BubbleFooter,
  BubbleHeader,
} from "@/registry/components/ui/bubble"
import { Button } from "@/registry/components/ui/button"
import { Check, Copy, Sparkles, ThumbsUp, User } from "lucide-react"

export function BubbleDemo() {
  const [copied, setCopied] = React.useState(false)
  const [isTyping, setIsTyping] = React.useState(false)

  const handleCopy = () => {
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="flex w-full max-w-lg flex-col gap-5 p-4">
      <Bubble placement="end" shape="corner">
        <BubbleAvatar
          fallback={<User className="h-4 w-4" />}
          className="bg-primary text-primary-foreground border-primary"
        />
        <BubbleBody>
          <BubbleHeader>
            <span>You</span>
            <span>10:42 AM</span>
          </BubbleHeader>
          <BubbleContent>
            Can you summarize the design principles for our new component kit?
          </BubbleContent>
        </BubbleBody>
      </Bubble>

      <Bubble placement="start" variant="shadow" shape="corner">
        <BubbleAvatar
          fallback={<Sparkles className="h-4 w-4 text-primary" />}
          className="bg-primary/10 border-primary/20"
        />
        <BubbleBody>
          <BubbleHeader>
            <span>UIMAN Assistant</span>
            <span>10:42 AM</span>
          </BubbleHeader>
          <BubbleContent loading={isTyping}>
            Focus on composable primitives, accessible keyboard interactions, and
            consistent CSS variable tokens for effortless dark mode support.
          </BubbleContent>
          <BubbleFooter>
            <Button
              size="sm"
              variant="ghost"
              onClick={handleCopy}
              className="h-7 gap-1 px-2 text-xs text-muted-foreground"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy
                </>
              )}
            </Button>
            <Button
              size="sm"
              variant="ghost"
              className="h-7 gap-1 px-2 text-xs text-muted-foreground"
            >
              <ThumbsUp className="h-3.5 w-3.5" />
              Helpful
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setIsTyping((prev) => !prev)}
              className="h-7 px-2 text-xs text-muted-foreground"
            >
              {isTyping ? "Show text" : "Preview typing"}
            </Button>
          </BubbleFooter>
        </BubbleBody>
      </Bubble>
    </div>
  )
}
