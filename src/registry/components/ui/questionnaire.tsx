import * as React from "react"
import { Check } from "lucide-react"
import { cn } from "@/lib/utils"

const Questionnaire = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="questionnaire"
    className={cn(
      "flex w-full flex-col gap-5 rounded-xl border border-border bg-card p-6 text-card-foreground shadow-xs",
      className
    )}
    {...props}
  />
))
Questionnaire.displayName = "Questionnaire"

const QuestionnaireHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="questionnaire-header"
    className={cn("flex flex-col gap-1.5", className)}
    {...props}
  />
))
QuestionnaireHeader.displayName = "QuestionnaireHeader"

const QuestionnaireTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    data-slot="questionnaire-title"
    className={cn("text-base font-semibold tracking-tight", className)}
    {...props}
  />
))
QuestionnaireTitle.displayName = "QuestionnaireTitle"

const QuestionnaireDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    data-slot="questionnaire-description"
    className={cn("text-sm text-muted-foreground", className)}
    {...props}
  />
))
QuestionnaireDescription.displayName = "QuestionnaireDescription"

export interface QuestionnaireProgressProps
  extends React.HTMLAttributes<HTMLDivElement> {
  current: number
  total: number
}

const QuestionnaireProgress = React.forwardRef<
  HTMLDivElement,
  QuestionnaireProgressProps
>(({ current, total, className, ...props }, ref) => {
  const percentage = total > 0 ? Math.min(100, Math.round((current / total) * 100)) : 0
  return (
    <div
      ref={ref}
      data-slot="questionnaire-progress"
      className={cn("flex flex-col gap-1.5", className)}
      {...props}
    >
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>
          Step {current} of {total}
        </span>
        <span className="tabular-nums">{percentage}%</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-primary/15">
        <div
          style={{ width: `${percentage}%` }}
          className="h-full rounded-full bg-primary transition-all duration-300"
        />
      </div>
    </div>
  )
})
QuestionnaireProgress.displayName = "QuestionnaireProgress"

const QuestionnaireQuestion = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="questionnaire-question"
    className={cn("text-sm font-medium text-foreground", className)}
    {...props}
  />
))
QuestionnaireQuestion.displayName = "QuestionnaireQuestion"

const QuestionnaireOptions = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    role="radiogroup"
    data-slot="questionnaire-options"
    className={cn("flex flex-col gap-2", className)}
    {...props}
  />
))
QuestionnaireOptions.displayName = "QuestionnaireOptions"

export interface QuestionnaireOptionProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean
  description?: string
}

const QuestionnaireOption = React.forwardRef<
  HTMLButtonElement,
  QuestionnaireOptionProps
>(({ className, selected = false, description, children, ...props }, ref) => (
  <button
    ref={ref}
    type="button"
    role="radio"
    aria-checked={selected}
    data-selected={selected ? "true" : undefined}
    className={cn(
      "flex w-full cursor-pointer items-start justify-between gap-3 rounded-lg border border-border bg-background p-3 text-left transition-colors hover:bg-accent/60 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring data-[selected=true]:border-primary data-[selected=true]:bg-primary/5",
      className
    )}
    {...props}
  >
    <div className="flex flex-col gap-0.5">
      <span className="text-sm font-medium text-foreground">{children}</span>
      {description && (
        <span className="text-xs text-muted-foreground">{description}</span>
      )}
    </div>
    <span
      className={cn(
        "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-input transition-colors",
        selected && "border-primary bg-primary text-primary-foreground"
      )}
    >
      {selected && <Check className="h-3 w-3" />}
    </span>
  </button>
))
QuestionnaireOption.displayName = "QuestionnaireOption"

const QuestionnaireFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="questionnaire-footer"
    className={cn("flex items-center justify-between gap-2 pt-1", className)}
    {...props}
  />
))
QuestionnaireFooter.displayName = "QuestionnaireFooter"

export {
  Questionnaire,
  QuestionnaireDescription,
  QuestionnaireFooter,
  QuestionnaireHeader,
  QuestionnaireOption,
  QuestionnaireOptions,
  QuestionnaireProgress,
  QuestionnaireQuestion,
  QuestionnaireTitle,
}
