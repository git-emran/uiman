import * as React from "react"
import {
  Questionnaire,
  QuestionnaireDescription,
  QuestionnaireFooter,
  QuestionnaireHeader,
  QuestionnaireOption,
  QuestionnaireOptions,
  QuestionnaireProgress,
  QuestionnaireQuestion,
  QuestionnaireTitle,
} from "@/registry/components/ui/questionnaire"

const steps = [
  {
    question: "What are you building with UIMAN?",
    options: [
      { value: "saas", label: "SaaS Web App", description: "Dashboards, billing, and user settings" },
      { value: "ai", label: "AI Assistant", description: "Chat interfaces and streaming workflows" },
      { value: "docs", label: "Marketing / Docs", description: "Landing pages and documentation sites" },
    ],
  },
  {
    question: "Which styling setup do you prefer?",
    options: [
      { value: "tailwind", label: "Tailwind CSS v4", description: "CSS variables and utility classes" },
      { value: "tokens", label: "Custom Design Tokens", description: "Themed semantic color palette" },
    ],
  },
]

export function QuestionnaireDemo() {
  const [stepIndex, setStepIndex] = React.useState(0)
  const [answers, setAnswers] = React.useState<Record<number, string>>({
    0: "saas",
  })

  const currentStep = steps[stepIndex]
  const selected = answers[stepIndex]

  return (
    <div className="w-full max-w-md mx-auto p-4">
      <Questionnaire>
        <QuestionnaireHeader>
          <QuestionnaireTitle>Quick Onboarding</QuestionnaireTitle>
          <QuestionnaireDescription>
            Help us tailor your starter components.
          </QuestionnaireDescription>
        </QuestionnaireHeader>

        <QuestionnaireProgress current={stepIndex + 1} total={steps.length} />

        <div className="flex flex-col gap-3">
          <QuestionnaireQuestion>{currentStep.question}</QuestionnaireQuestion>
          <QuestionnaireOptions>
            {currentStep.options.map((opt) => (
              <QuestionnaireOption
                key={opt.value}
                selected={selected === opt.value}
                description={opt.description}
                onClick={() =>
                  setAnswers((prev) => ({ ...prev, [stepIndex]: opt.value }))
                }
              >
                {opt.label}
              </QuestionnaireOption>
            ))}
          </QuestionnaireOptions>
        </div>

        <QuestionnaireFooter>
          <button
            type="button"
            disabled={stepIndex === 0}
            onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
            className="inline-flex h-8 items-center justify-center rounded-md border border-border bg-background px-3 text-xs font-medium text-foreground hover:bg-accent disabled:opacity-50 cursor-pointer"
          >
            Back
          </button>
          <button
            type="button"
            onClick={() =>
              setStepIndex((i) => (i < steps.length - 1 ? i + 1 : 0))
            }
            className="inline-flex h-8 items-center justify-center rounded-md bg-primary px-3 text-xs font-medium text-primary-foreground hover:bg-primary/90 cursor-pointer"
          >
            {stepIndex < steps.length - 1 ? "Next" : "Restart"}
          </button>
        </QuestionnaireFooter>
      </Questionnaire>
    </div>
  )
}
