import * as React from "react"
import { cn } from "@/lib/utils"

export type ChartConfig = Record<
  string,
  {
    label?: React.ReactNode
    color?: string
  }
>

const DEFAULT_PALETTE = [
  "hsl(221 83% 53%)",
  "hsl(142 71% 45%)",
  "hsl(38 92% 50%)",
  "hsl(280 65% 60%)",
  "hsl(346 77% 50%)",
]

interface ChartContextValue {
  config: ChartConfig
  getColor: (key: string, index?: number) => string
}

const ChartContext = React.createContext<ChartContextValue | null>(null)

function useChart() {
  const context = React.useContext(ChartContext)
  if (!context) {
    throw new Error("useChart must be used within a <ChartContainer />")
  }
  return context
}

export interface ChartContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  config: ChartConfig
}

const ChartContainer = React.forwardRef<HTMLDivElement, ChartContainerProps>(
  ({ config, className, style, children, ...props }, ref) => {
    const colorVars = React.useMemo(() => {
      const vars: Record<string, string> = {}
      Object.entries(config).forEach(([key, item], index) => {
        vars[`--color-${key}`] =
          item.color || DEFAULT_PALETTE[index % DEFAULT_PALETTE.length]
      })
      return vars
    }, [config])

    const getColor = React.useCallback(
      (key: string, index = 0) =>
        config[key]?.color || DEFAULT_PALETTE[index % DEFAULT_PALETTE.length],
      [config]
    )

    return (
      <ChartContext.Provider value={{ config, getColor }}>
        <div
          ref={ref}
          style={{ ...colorVars, ...style } as React.CSSProperties}
          className={cn(
            "relative flex w-full flex-col gap-3 text-xs",
            className
          )}
          {...props}
        >
          {children}
        </div>
      </ChartContext.Provider>
    )
  }
)
ChartContainer.displayName = "ChartContainer"

export interface ChartLegendProps extends React.HTMLAttributes<HTMLDivElement> {
  keys?: string[]
}

const ChartLegend = React.forwardRef<HTMLDivElement, ChartLegendProps>(
  ({ keys, className, ...props }, ref) => {
    const { config, getColor } = useChart()
    const entries = keys
      ? keys.map((k, idx) => [k, config[k] ?? { label: k }, idx] as const)
      : Object.entries(config).map(([k, v], idx) => [k, v, idx] as const)

    return (
      <div
        ref={ref}
        className={cn(
          "flex flex-wrap items-center justify-center gap-4 text-xs text-muted-foreground",
          className
        )}
        {...props}
      >
        {entries.map(([key, item, idx]) => (
          <div key={key} className="inline-flex items-center gap-1.5">
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-[2px]"
              style={{ backgroundColor: getColor(key, idx) }}
            />
            <span className="font-medium text-foreground">
              {item.label ?? key}
            </span>
          </div>
        ))}
      </div>
    )
  }
)
ChartLegend.displayName = "ChartLegend"

export interface TooltipItem {
  key: string
  label: React.ReactNode
  value: number | string
  color: string
}

export interface ChartTooltipContentProps {
  title?: React.ReactNode
  items: TooltipItem[]
  valueFormatter?: (value: number | string) => string
  className?: string
}

function ChartTooltipContent({
  title,
  items,
  valueFormatter,
  className,
}: ChartTooltipContentProps) {
  return (
    <div
      className={cn(
        "pointer-events-none rounded-lg border border-border bg-popover px-3 py-2 text-xs text-popover-foreground shadow-md",
        className
      )}
    >
      {title !== undefined && (
        <div className="mb-1.5 font-medium text-foreground">{title}</div>
      )}
      <div className="flex flex-col gap-1">
        {items.map((item) => (
          <div
            key={item.key}
            className="flex items-center justify-between gap-4"
          >
            <span className="inline-flex items-center gap-1.5 text-muted-foreground">
              <span
                className="h-2 w-2 shrink-0 rounded-[2px]"
                style={{ backgroundColor: item.color }}
              />
              {item.label}
            </span>
            <span className="font-mono font-medium tabular-nums text-foreground">
              {valueFormatter ? valueFormatter(item.value) : item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export type ChartDatum = Record<string, string | number>

export interface BarChartProps extends React.HTMLAttributes<HTMLDivElement> {
  data: ChartDatum[]
  xKey: string
  series: string[]
  height?: number
  showGrid?: boolean
  valueFormatter?: (value: number | string) => string
}

const BarChart = React.forwardRef<HTMLDivElement, BarChartProps>(
  (
    {
      data,
      xKey,
      series,
      height = 240,
      showGrid = true,
      valueFormatter,
      className,
      ...props
    },
    ref
  ) => {
    const { config, getColor } = useChart()
    const [hoveredIndex, setHoveredIndex] = React.useState<number | null>(null)

    const width = 560
    const padding = { top: 16, right: 16, bottom: 28, left: 44 }
    const plotW = width - padding.left - padding.right
    const plotH = height - padding.top - padding.bottom

    const maxValue = React.useMemo(() => {
      let max = 0
      data.forEach((d) => {
        series.forEach((key) => {
          const val = Number(d[key] ?? 0)
          if (val > max) max = val
        })
      })
      return max === 0 ? 10 : Math.ceil(max * 1.1)
    }, [data, series])

    const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => Math.round(maxValue * t))
    const groupWidth = data.length > 0 ? plotW / data.length : plotW
    const barGap = 4
    const groupPadding = Math.min(18, groupWidth * 0.22)
    const barWidth = Math.max(
      6,
      (groupWidth - groupPadding * 2 - barGap * (series.length - 1)) /
        series.length
    )

    const hoveredDatum = hoveredIndex !== null ? data[hoveredIndex] : null

    return (
      <div
        ref={ref}
        className={cn("relative w-full select-none", className)}
        onMouseLeave={() => setHoveredIndex(null)}
        {...props}
      >
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto overflow-visible"
          role="img"
          aria-label="Bar chart"
        >
          {/* Grid lines and Y ticks */}
          {ticks.map((tick, i) => {
            const y = padding.top + plotH - (tick / maxValue) * plotH
            return (
              <g key={i}>
                {showGrid && (
                  <line
                    x1={padding.left}
                    y1={y}
                    x2={width - padding.right}
                    y2={y}
                    stroke="currentColor"
                    className="text-border"
                    strokeDasharray={i === 0 ? undefined : "3 3"}
                  />
                )}
                <text
                  x={padding.left - 8}
                  y={y + 3.5}
                  textAnchor="end"
                  className="fill-muted-foreground text-[10px]"
                >
                  {valueFormatter ? valueFormatter(tick) : tick}
                </text>
              </g>
            )
          })}

          {/* Bar Groups */}
          {data.map((datum, idx) => {
            const groupX = padding.left + idx * groupWidth
            const isHovered = hoveredIndex === idx

            return (
              <g
                key={idx}
                onMouseEnter={() => setHoveredIndex(idx)}
                className="cursor-pointer"
              >
                {/* Hover column highlight */}
                <rect
                  x={groupX}
                  y={padding.top}
                  width={groupWidth}
                  height={plotH}
                  rx={4}
                  className={cn(
                    "transition-opacity duration-150",
                    isHovered ? "fill-muted/50 opacity-100" : "opacity-0"
                  )}
                />

                {series.map((key, sIdx) => {
                  const raw = Number(datum[key] ?? 0)
                  const barH = Math.max(0, (raw / maxValue) * plotH)
                  const x =
                    groupX +
                    (groupWidth -
                      (series.length * barWidth +
                        (series.length - 1) * barGap)) /
                      2 +
                    sIdx * (barWidth + barGap)
                  const y = padding.top + plotH - barH

                  return (
                    <rect
                      key={key}
                      x={x}
                      y={y}
                      width={barWidth}
                      height={barH}
                      rx={4}
                      fill={getColor(key, sIdx)}
                      className="transition-opacity duration-150"
                      opacity={
                        hoveredIndex === null || isHovered ? 0.92 : 0.45
                      }
                    />
                  )
                })}

                {/* X-axis label */}
                <text
                  x={groupX + groupWidth / 2}
                  y={height - 8}
                  textAnchor="middle"
                  className="fill-muted-foreground text-[10px]"
                >
                  {String(datum[xKey] ?? "")}
                </text>
              </g>
            )
          })}
        </svg>

        {hoveredDatum && hoveredIndex !== null && (
          <div
            className="absolute top-2 z-20 transition-all duration-100"
            style={{
              left: `${Math.min(
                75,
                Math.max(8, ((hoveredIndex + 0.5) / data.length) * 100)
              )}%`,
              transform: "translateX(-50%)",
            }}
          >
            <ChartTooltipContent
              title={String(hoveredDatum[xKey] ?? "")}
              valueFormatter={valueFormatter}
              items={series.map((key, idx) => ({
                key,
                label: config[key]?.label ?? key,
                value: hoveredDatum[key] ?? 0,
                color: getColor(key, idx),
              }))}
            />
          </div>
        )}
      </div>
    )
  }
)
BarChart.displayName = "BarChart"

export interface LineChartProps extends React.HTMLAttributes<HTMLDivElement> {
  data: ChartDatum[]
  xKey: string
  series: string[]
  height?: number
  showArea?: boolean
  showGrid?: boolean
  valueFormatter?: (value: number | string) => string
}

const LineChart = React.forwardRef<HTMLDivElement, LineChartProps>(
  (
    {
      data,
      xKey,
      series,
      height = 240,
      showArea = false,
      showGrid = true,
      valueFormatter,
      className,
      ...props
    },
    ref
  ) => {
    const { config, getColor } = useChart()
    const [hoveredIndex, setHoveredIndex] = React.useState<number | null>(null)
    const chartId = React.useId()

    const width = 560
    const padding = { top: 16, right: 16, bottom: 28, left: 44 }
    const plotW = width - padding.left - padding.right
    const plotH = height - padding.top - padding.bottom

    const maxValue = React.useMemo(() => {
      let max = 0
      data.forEach((d) => {
        series.forEach((key) => {
          const val = Number(d[key] ?? 0)
          if (val > max) max = val
        })
      })
      return max === 0 ? 10 : Math.ceil(max * 1.1)
    }, [data, series])

    const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => Math.round(maxValue * t))

    const getX = (idx: number) => {
      if (data.length <= 1) return padding.left + plotW / 2
      return padding.left + (idx / (data.length - 1)) * plotW
    }

    const getY = (val: number) =>
      padding.top + plotH - (val / maxValue) * plotH

    const hoveredDatum = hoveredIndex !== null ? data[hoveredIndex] : null

    return (
      <div
        ref={ref}
        className={cn("relative w-full select-none", className)}
        onMouseLeave={() => setHoveredIndex(null)}
        {...props}
      >
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto overflow-visible"
          role="img"
          aria-label="Line chart"
        >
          <defs>
            {series.map((key, idx) => (
              <linearGradient
                key={key}
                id={`${chartId}-grad-${idx}`}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor={getColor(key, idx)}
                  stopOpacity={0.28}
                />
                <stop
                  offset="100%"
                  stopColor={getColor(key, idx)}
                  stopOpacity={0.0}
                />
              </linearGradient>
            ))}
          </defs>

          {/* Grid & Y ticks */}
          {ticks.map((tick, i) => {
            const y = getY(tick)
            return (
              <g key={i}>
                {showGrid && (
                  <line
                    x1={padding.left}
                    y1={y}
                    x2={width - padding.right}
                    y2={y}
                    stroke="currentColor"
                    className="text-border"
                    strokeDasharray={i === 0 ? undefined : "3 3"}
                  />
                )}
                <text
                  x={padding.left - 8}
                  y={y + 3.5}
                  textAnchor="end"
                  className="fill-muted-foreground text-[10px]"
                >
                  {valueFormatter ? valueFormatter(tick) : tick}
                </text>
              </g>
            )
          })}

          {/* Lines & Areas */}
          {series.map((key, sIdx) => {
            const points = data.map((d, idx) => ({
              x: getX(idx),
              y: getY(Number(d[key] ?? 0)),
            }))
            if (points.length === 0) return null

            const linePath = points
              .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
              .join(" ")
            const areaPath = `${linePath} L ${points[points.length - 1].x} ${
              padding.top + plotH
            } L ${points[0].x} ${padding.top + plotH} Z`

            return (
              <g key={key}>
                {showArea && (
                  <path
                    d={areaPath}
                    fill={`url(#${chartId}-grad-${sIdx})`}
                  />
                )}
                <path
                  d={linePath}
                  fill="none"
                  stroke={getColor(key, sIdx)}
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {points.map((p, idx) => (
                  <circle
                    key={idx}
                    cx={p.x}
                    cy={p.y}
                    r={hoveredIndex === idx ? 4.5 : 2.5}
                    fill={getColor(key, sIdx)}
                    stroke="hsl(var(--background))"
                    strokeWidth={1.5}
                    className="transition-all duration-150"
                  />
                ))}
              </g>
            )
          })}

          {/* Hover Crosshair & Interactive Columns */}
          {hoveredIndex !== null && (
            <line
              x1={getX(hoveredIndex)}
              y1={padding.top}
              x2={getX(hoveredIndex)}
              y2={padding.top + plotH}
              stroke="currentColor"
              className="text-muted-foreground/40"
              strokeDasharray="3 3"
            />
          )}

          {data.map((datum, idx) => {
            const colW = data.length > 1 ? plotW / (data.length - 1) : plotW
            const x = getX(idx) - colW / 2
            return (
              <g
                key={idx}
                onMouseEnter={() => setHoveredIndex(idx)}
                className="cursor-pointer"
              >
                <rect
                  x={Math.max(padding.left, x)}
                  y={padding.top}
                  width={colW}
                  height={plotH}
                  fill="transparent"
                />
                <text
                  x={getX(idx)}
                  y={height - 8}
                  textAnchor="middle"
                  className="fill-muted-foreground text-[10px]"
                >
                  {String(datum[xKey] ?? "")}
                </text>
              </g>
            )
          })}
        </svg>

        {hoveredDatum && hoveredIndex !== null && (
          <div
            className="absolute top-2 z-20 transition-all duration-100"
            style={{
              left: `${Math.min(
                78,
                Math.max(10, (hoveredIndex / Math.max(1, data.length - 1)) * 100)
              )}%`,
              transform: "translateX(-50%)",
            }}
          >
            <ChartTooltipContent
              title={String(hoveredDatum[xKey] ?? "")}
              valueFormatter={valueFormatter}
              items={series.map((key, idx) => ({
                key,
                label: config[key]?.label ?? key,
                value: hoveredDatum[key] ?? 0,
                color: getColor(key, idx),
              }))}
            />
          </div>
        )}
      </div>
    )
  }
)
LineChart.displayName = "LineChart"

export {
  ChartContainer,
  ChartLegend,
  ChartTooltipContent,
  BarChart,
  LineChart,
  useChart,
}
