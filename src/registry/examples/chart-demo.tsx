import * as React from "react"
import {
  BarChart,
  ChartContainer,
  ChartLegend,
  LineChart,
  type ChartConfig,
} from "@/registry/components/ui/chart"

const monthlyData = [
  { month: "Jan", desktop: 186, mobile: 80 },
  { month: "Feb", desktop: 305, mobile: 200 },
  { month: "Mar", desktop: 237, mobile: 120 },
  { month: "Apr", desktop: 273, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "Jun", desktop: 314, mobile: 170 },
]

const chartConfig: ChartConfig = {
  desktop: {
    label: "Desktop",
    color: "hsl(221 83% 53%)",
  },
  mobile: {
    label: "Mobile",
    color: "hsl(142 71% 45%)",
  },
}

export function ChartDemo() {
  const [chartType, setChartType] = React.useState<"bar" | "line">("bar")

  return (
    <div className="flex flex-col gap-6 p-4 w-full max-w-2xl mx-auto">
      <div className="rounded-xl border border-border bg-card p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="text-sm font-semibold text-foreground">
              Traffic Overview
            </h4>
            <p className="text-xs text-muted-foreground">
              Hover over data points to inspect monthly breakdown
            </p>
          </div>
          <div className="inline-flex rounded-lg border border-border bg-muted/50 p-0.5 text-xs">
            <button
              type="button"
              onClick={() => setChartType("bar")}
              className={`rounded-md px-2.5 py-1 font-medium transition-colors cursor-pointer ${
                chartType === "bar"
                  ? "bg-background text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Bar
            </button>
            <button
              type="button"
              onClick={() => setChartType("line")}
              className={`rounded-md px-2.5 py-1 font-medium transition-colors cursor-pointer ${
                chartType === "line"
                  ? "bg-background text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Area Line
            </button>
          </div>
        </div>

        <ChartContainer config={chartConfig}>
          {chartType === "bar" ? (
            <BarChart
              data={monthlyData}
              xKey="month"
              series={["desktop", "mobile"]}
              valueFormatter={(v) => `${v}k`}
            />
          ) : (
            <LineChart
              data={monthlyData}
              xKey="month"
              series={["desktop", "mobile"]}
              showArea
              valueFormatter={(v) => `${v}k`}
            />
          )}
          <ChartLegend />
        </ChartContainer>
      </div>
    </div>
  )
}
