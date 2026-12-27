import * as React from "react"
import {
  DatePicker,
  DateRangePicker,
  type DateRange,
} from "@/registry/components/ui/date-picker"

export function DatePickerDemo() {
  const [date, setDate] = React.useState<Date | undefined>(() => new Date())
  const [range, setRange] = React.useState<DateRange | undefined>(() => {
    const start = new Date()
    const end = new Date()
    end.setDate(start.getDate() + 5)
    return { from: start, to: end }
  })

  return (
    <div className="flex flex-col gap-6 p-4 w-full max-w-sm mx-auto min-h-[340px]">
      <div className="space-y-1.5">
        <label className="text-xs font-medium text-muted-foreground">
          Single Date
        </label>
        <DatePicker value={date} onChange={setDate} />
      </div>

      <div className="space-y-1.5">
        <label className="text-xs font-medium text-muted-foreground">
          Date Range
        </label>
        <DateRangePicker value={range} onChange={setRange} />
      </div>
    </div>
  )
}
