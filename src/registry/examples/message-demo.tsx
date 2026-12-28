import * as React from "react"
import { Check, Copy, RotateCcw, ThumbsUp } from "lucide-react"
import {
  Message,
  MessageAction,
  MessageActions,
  MessageAvatar,
  MessageContent,
  MessageTimestamp,
} from "@/registry/components/ui/message"

export function MessageDemo() {
  const [copied, setCopied] = React.useState(false)
  const [liked, setLiked] = React.useState(false)

  return (
    <div className="flex w-full max-w-md flex-col gap-4 p-4 mx-auto">
      <Message from="user">
        <MessageAvatar fallback="U" />
        <div className="flex flex-col items-end gap-1">
          <MessageContent>
            How do I compose accessible UI primitives?
          </MessageContent>
          <MessageTimestamp>10:41 AM</MessageTimestamp>
        </div>
      </Message>

      <Message from="assistant">
        <MessageAvatar fallback="AI" />
        <div className="flex flex-col gap-1.5">
          <MessageContent>
            Start with semantic HTML elements, manage keyboard focus and ARIA
            roles, and keep styling composable via className merging.
          </MessageContent>
          <div className="flex items-center gap-2">
            <MessageActions>
              <MessageAction
                tooltip="Copy response"
                onClick={() => {
                  setCopied(true)
                  window.setTimeout(() => setCopied(false), 1200)
                }}
              >
                {copied ? <Check /> : <Copy />}
              </MessageAction>
              <MessageAction
                tooltip="Helpful"
                onClick={() => setLiked((prev) => !prev)}
                className={liked ? "text-primary" : undefined}
              >
                <ThumbsUp />
              </MessageAction>
              <MessageAction tooltip="Regenerate">
                <RotateCcw />
              </MessageAction>
            </MessageActions>
            <MessageTimestamp>10:41 AM</MessageTimestamp>
          </div>
        </div>
      </Message>
    </div>
  )
}
