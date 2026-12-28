import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

export interface MessageProps extends React.HTMLAttributes<HTMLDivElement> {
  from?: "user" | "assistant" | "system"
}

const Message = React.forwardRef<HTMLDivElement, MessageProps>(
  ({ className, from = "assistant", ...props }, ref) => (
    <div
      ref={ref}
      data-slot="message"
      data-from={from}
      className={cn(
        "group/message flex w-full gap-3",
        from === "user" && "is-user flex-row-reverse",
        from === "system" && "justify-center",
        className
      )}
      {...props}
    />
  )
)
Message.displayName = "Message"

const MessageAvatar = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { src?: string; alt?: string; fallback?: string }
>(({ className, src, alt, fallback, children, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="message-avatar"
    className={cn(
      "flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-muted text-xs font-semibold text-foreground",
      className
    )}
    {...props}
  >
    {src ? (
      <img src={src} alt={alt ?? "Avatar"} className="h-full w-full object-cover" />
    ) : (
      children ?? fallback
    )}
  </div>
))
MessageAvatar.displayName = "MessageAvatar"

const messageContentVariants = cva(
  "flex max-w-[85%] flex-col gap-1.5 text-sm leading-relaxed",
  {
    variants: {
      variant: {
        contained:
          "rounded-2xl px-4 py-2.5 bg-muted text-foreground group-data-[from=user]/message:bg-primary group-data-[from=user]/message:text-primary-foreground",
        flat: "text-foreground group-data-[from=user]/message:rounded-2xl group-data-[from=user]/message:bg-secondary group-data-[from=user]/message:px-4 group-data-[from=user]/message:py-2.5",
      },
    },
    defaultVariants: {
      variant: "contained",
    },
  }
)

export interface MessageContentProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof messageContentVariants> {}

const MessageContent = React.forwardRef<HTMLDivElement, MessageContentProps>(
  ({ className, variant = "contained", ...props }, ref) => (
    <div
      ref={ref}
      data-slot="message-content"
      className={cn(messageContentVariants({ variant }), className)}
      {...props}
    />
  )
)
MessageContent.displayName = "MessageContent"

const MessageActions = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="message-actions"
    className={cn(
      "flex items-center gap-1 text-muted-foreground",
      className
    )}
    {...props}
  />
))
MessageActions.displayName = "MessageActions"

const MessageAction = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & { tooltip?: string }
>(({ className, tooltip, type = "button", ...props }, ref) => (
  <button
    ref={ref}
    type={type}
    title={tooltip}
    aria-label={tooltip}
    className={cn(
      "inline-flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground cursor-pointer [&_svg:not([class*='size-'])]:size-3.5",
      className
    )}
    {...props}
  />
))
MessageAction.displayName = "MessageAction"

const MessageTimestamp = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(({ className, ...props }, ref) => (
  <span
    ref={ref}
    data-slot="message-timestamp"
    className={cn("text-[11px] text-muted-foreground", className)}
    {...props}
  />
))
MessageTimestamp.displayName = "MessageTimestamp"

export {
  Message,
  MessageAction,
  MessageActions,
  MessageAvatar,
  MessageContent,
  MessageTimestamp,
}
