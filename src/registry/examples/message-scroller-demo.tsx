import * as React from "react"
import { Plus } from "lucide-react"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
} from "@/registry/components/ui/message-scroller"

const initialMessages = [
  "Welcome to the workspace feed.",
  "Registry build pipeline initialized.",
  "TypeScript strict checks enabled.",
  "Tailwind CSS v4 tokens loaded.",
  "Scroll up to reveal the floating jump-to-bottom button.",
  "New messages auto-scroll when you are near the bottom.",
]

export function MessageScrollerDemo() {
  const [messages, setMessages] = React.useState(initialMessages)

  const addMessage = () => {
    setMessages((prev) => [
      ...prev,
      `Event #${prev.length + 1}: New message appended at ${new Date().toLocaleTimeString()}`,
    ])
  }

  return (
    <div className="flex w-full max-w-md flex-col gap-3 p-4 mx-auto">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={addMessage}
          className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-background px-3 text-xs font-medium text-foreground hover:bg-accent cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" />
          Append Message
        </button>
      </div>

      <MessageScroller className="h-56 rounded-xl border border-border bg-card">
        <MessageScrollerContent>
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className="rounded-lg border border-border bg-muted/40 px-3 py-2 text-xs text-foreground"
            >
              {msg}
            </div>
          ))}
        </MessageScrollerContent>
        <MessageScrollerButton />
      </MessageScroller>
    </div>
  )
}
