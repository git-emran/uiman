import {
  Trace,
  TraceHeader,
  TraceList,
  TraceStep,
  TraceStepContent,
  TraceStepTrigger,
  TraceSummary,
  TraceTitle,
} from "@/registry/components/ui/trace"

export function TraceDemo() {
  return (
    <div className="w-full max-w-md mx-auto p-4">
      <Trace>
        <TraceHeader>
          <TraceTitle>Agent Execution Trace</TraceTitle>
          <TraceSummary>3 steps · 412ms</TraceSummary>
        </TraceHeader>
        <TraceList>
          <TraceStep status="success" defaultOpen>
            <TraceStepTrigger duration="120ms">
              Read project configuration
            </TraceStepTrigger>
            <TraceStepContent>
              Loaded package.json and tsconfig.app.json without errors.
            </TraceStepContent>
          </TraceStep>
          <TraceStep status="success">
            <TraceStepTrigger duration="210ms">
              Build component registry
            </TraceStepTrigger>
            <TraceStepContent>
              Compiled 61 components to bin/registry.json.
            </TraceStepContent>
          </TraceStep>
          <TraceStep status="running">
            <TraceStepTrigger duration="82ms">
              Verify production bundle
            </TraceStepTrigger>
            <TraceStepContent>
              Running Vite client build and TypeScript checks...
            </TraceStepContent>
          </TraceStep>
        </TraceList>
      </Trace>
    </div>
  )
}
