import * as React from "react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/registry/components/ui/checkbox"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
  ComboboxValue,
} from "@/registry/components/ui/combobox"
import {
  DatePickerCalendar,
  DateRangePicker,
  type DateRange,
} from "@/registry/components/ui/date-picker"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@/registry/components/ui/field"
import { Input } from "@/registry/components/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "@/registry/components/ui/input-group"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/registry/components/ui/input-otp"
import { Label } from "@/registry/components/ui/label"
import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
} from "@/registry/components/ui/native-select"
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
import { RadioGroup, RadioGroupItem } from "@/registry/components/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/registry/components/ui/select"
import { Slider } from "@/registry/components/ui/slider"
import { Switch } from "@/registry/components/ui/switch"
import { Textarea } from "@/registry/components/ui/textarea"
import { Toggle } from "@/registry/components/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/registry/components/ui/toggle-group"
import { AlignRight, Bold, Italic, Search, Underline } from "lucide-react"
import type { ComponentDoc } from "./types"

function InputControlledExample() {
  const [value, setValue] = React.useState("")
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
      }}
      className="flex w-full max-w-sm flex-col gap-3"
    >
      <div className="grid gap-1.5">
        <Label htmlFor="username-form">Username</Label>
        <Input
          id="username-form"
          placeholder="shadcn"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <p className="text-xs text-muted-foreground">
          {value ? `Preview: @${value}` : "This is your public display name."}
        </p>
      </div>
      <Button type="submit" size="sm" className="w-fit">
        Save
      </Button>
    </form>
  )
}

function CheckboxControlledExample() {
  const [checked, setChecked] = React.useState<boolean | "indeterminate">("indeterminate")
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center space-x-2">
        <Checkbox
          id="cb-indeterminate"
          checked={checked}
          onCheckedChange={(val) => setChecked(val)}
        />
        <Label htmlFor="cb-indeterminate">
          State: {String(checked)}
        </Label>
      </div>
      <div className="flex gap-2">
        <Button size="sm" variant="outline" onClick={() => setChecked("indeterminate")}>
          Set Indeterminate
        </Button>
        <Button size="sm" variant="outline" onClick={() => setChecked(false)}>
          Reset
        </Button>
      </div>
    </div>
  )
}

function ComboboxControlledExample() {
  const [value, setValue] = React.useState("next")
  const labels: Record<string, string> = {
    next: "Next.js",
    vite: "Vite",
    astro: "Astro",
    remix: "Remix",
  }
  return (
    <div className="flex flex-col gap-2 w-full max-w-xs">
      <Combobox value={value} onValueChange={setValue} deselectable>
        <ComboboxTrigger className="w-full">
          <ComboboxValue placeholder="Select framework..." labels={labels} />
        </ComboboxTrigger>
        <ComboboxContent>
          <ComboboxInput placeholder="Search framework..." />
          <ComboboxList>
            <ComboboxEmpty>No framework found.</ComboboxEmpty>
            <ComboboxGroup heading="Frameworks">
              <ComboboxItem value="next" label="Next.js">Next.js</ComboboxItem>
              <ComboboxItem value="vite" label="Vite">Vite</ComboboxItem>
              <ComboboxItem value="astro" label="Astro">Astro</ComboboxItem>
              <ComboboxItem value="remix" label="Remix" disabled>Remix (Soon)</ComboboxItem>
            </ComboboxGroup>
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <p className="text-xs text-muted-foreground">Selected: {value || "none"}</p>
    </div>
  )
}

function DatePickerRangeExample() {
  const [range, setRange] = React.useState<DateRange | undefined>({
    from: new Date(),
    to: new Date(Date.now() + 3 * 86400000),
  })
  return (
    <div className="w-full max-w-xs">
      <DateRangePicker value={range} onChange={setRange} />
    </div>
  )
}

function InputOTPControlledExample() {
  const [value, setValue] = React.useState("")
  return (
    <div className="flex flex-col items-center gap-2">
      <InputOTP
        maxLength={6}
        pattern={/^\d+$/}
        value={value}
        onChange={setValue}
      >
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>
      <p className="text-xs text-muted-foreground">
        {value ? `Entered: ${value}` : "Enter your 6-digit one-time password."}
      </p>
    </div>
  )
}

function QuestionnaireInteractiveExample() {
  const [selected, setSelected] = React.useState("react")
  return (
    <Questionnaire className="w-full max-w-md">
      <QuestionnaireHeader>
        <QuestionnaireProgress current={1} total={3} />
        <QuestionnaireTitle>Quick Survey</QuestionnaireTitle>
        <QuestionnaireDescription>Help us tailor your workspace.</QuestionnaireDescription>
      </QuestionnaireHeader>
      <QuestionnaireQuestion>Which UI stack do you prefer?</QuestionnaireQuestion>
      <QuestionnaireOptions>
        <QuestionnaireOption
          selected={selected === "react"}
          onClick={() => setSelected("react")}
          description="Component-first with hooks and TypeScript"
        >
          React + Tailwind CSS
        </QuestionnaireOption>
        <QuestionnaireOption
          selected={selected === "next"}
          onClick={() => setSelected("next")}
          description="Full-stack React with server components"
        >
          Next.js App Router
        </QuestionnaireOption>
      </QuestionnaireOptions>
      <QuestionnaireFooter>
        <Button size="sm" variant="outline">Back</Button>
        <Button size="sm">Continue</Button>
      </QuestionnaireFooter>
    </Questionnaire>
  )
}

function SliderRangeExample() {
  const [value, setValue] = React.useState([25, 75])
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>Price Range</span>
        <span className="font-mono text-foreground">${value[0]} – ${value[1]}</span>
      </div>
      <Slider value={value} onValueChange={setValue} min={0} max={100} step={5} />
    </div>
  )
}

function SwitchControlledExample() {
  const [enabled, setEnabled] = React.useState(true)
  return (
    <div className="flex items-center space-x-2">
      <Switch id="marketing-emails" checked={enabled} onCheckedChange={setEnabled} />
      <Label htmlFor="marketing-emails">
        Marketing emails ({enabled ? "On" : "Off"})
      </Label>
    </div>
  )
}

export const formDocs: Record<string, ComponentDoc> = {
  input: {
    usage: {
      imports: `import { Input } from "@/components/ui/input"`,
      code: `<Input type="email" placeholder="Email" />`,
    },
    examples: [
      {
        id: "default",
        title: "Default",
        description: "Standard text or email input with focus ring and placeholder styling.",
        component: () => (
          <div className="w-full max-w-sm">
            <Input type="email" placeholder="Email" />
          </div>
        ),
        code: `import { Input } from "@/components/ui/input"

export function InputDefault() {
  return <Input type="email" placeholder="Email" />
}`,
      },
      {
        id: "file",
        title: "File",
        description: "Use type=\"file\" to render a styled file upload input.",
        component: () => (
          <div className="grid w-full max-w-sm items-center gap-1.5">
            <Label htmlFor="picture">Picture</Label>
            <Input id="picture" type="file" />
          </div>
        ),
        code: `import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function InputFile() {
  return (
    <div className="grid w-full max-w-sm items-center gap-1.5">
      <Label htmlFor="picture">Picture</Label>
      <Input id="picture" type="file" />
    </div>
  )
}`,
      },
      {
        id: "disabled",
        title: "Disabled",
        description: "Add the disabled attribute to prevent interaction and apply muted styling.",
        component: () => (
          <div className="w-full max-w-sm">
            <Input disabled type="email" placeholder="Email" />
          </div>
        ),
        code: `import { Input } from "@/components/ui/input"

export function InputDisabled() {
  return <Input disabled type="email" placeholder="Email" />
}`,
      },
      {
        id: "with-label",
        title: "With Label",
        description: "Pair Input with Label using matching id and htmlFor attributes.",
        component: () => (
          <div className="grid w-full max-w-sm items-center gap-1.5">
            <Label htmlFor="email-label">Email</Label>
            <Input type="email" id="email-label" placeholder="Email" />
          </div>
        ),
        code: `import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function InputWithLabel() {
  return (
    <div className="grid w-full max-w-sm items-center gap-1.5">
      <Label htmlFor="email">Email</Label>
      <Input type="email" id="email" placeholder="Email" />
    </div>
  )
}`,
      },
      {
        id: "with-text",
        title: "With Text",
        description: "Include helper text beneath the input for format hints or guidance.",
        component: () => (
          <div className="grid w-full max-w-sm items-center gap-1.5">
            <Label htmlFor="email-helper">Email</Label>
            <Input type="email" id="email-helper" placeholder="Email" />
            <p className="text-xs text-muted-foreground">Enter your work email address.</p>
          </div>
        ),
        code: `import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function InputWithText() {
  return (
    <div className="grid w-full max-w-sm items-center gap-1.5">
      <Label htmlFor="email">Email</Label>
      <Input type="email" id="email" placeholder="Email" />
      <p className="text-xs text-muted-foreground">Enter your work email address.</p>
    </div>
  )
}`,
      },
      {
        id: "with-button",
        title: "With Button",
        description: "Combine Input and Button in a flex row for search bars or newsletter signups.",
        component: () => (
          <div className="flex w-full max-w-sm items-center gap-2">
            <Input type="email" placeholder="Email" />
            <Button type="submit">Subscribe</Button>
          </div>
        ),
        code: `import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function InputWithButton() {
  return (
    <div className="flex w-full max-w-sm items-center gap-2">
      <Input type="email" placeholder="Email" />
      <Button type="submit">Subscribe</Button>
    </div>
  )
}`,
      },
      {
        id: "invalid",
        title: "Invalid",
        description: "Set aria-invalid=\"true\" to display destructive border and ring tokens.",
        component: () => (
          <div className="grid w-full max-w-sm items-center gap-1.5">
            <Label htmlFor="email-invalid">Email</Label>
            <Input
              id="email-invalid"
              type="email"
              defaultValue="invalid-email"
              aria-invalid="true"
            />
            <p className="text-xs text-destructive">Please enter a valid email address.</p>
          </div>
        ),
        code: `import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function InputInvalid() {
  return (
    <div className="grid w-full max-w-sm items-center gap-1.5">
      <Label htmlFor="email-invalid">Email</Label>
      <Input id="email-invalid" type="email" defaultValue="invalid-email" aria-invalid="true" />
      <p className="text-xs text-destructive">Please enter a valid email address.</p>
    </div>
  )
}`,
      },
      {
        id: "form",
        title: "Form",
        description: "Controlled input inside a form with live state feedback.",
        component: InputControlledExample,
        code: `import * as React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function InputForm() {
  const [value, setValue] = React.useState("")
  return (
    <form onSubmit={(e) => e.preventDefault()} className="flex w-full max-w-sm flex-col gap-3">
      <div className="grid gap-1.5">
        <Label htmlFor="username">Username</Label>
        <Input
          id="username"
          placeholder="shadcn"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <p className="text-xs text-muted-foreground">
          {value ? \`Preview: @\${value}\` : "This is your public display name."}
        </p>
      </div>
      <Button type="submit" size="sm" className="w-fit">Save</Button>
    </form>
  )
}`,
      },
    ],
    api: [
      {
        name: "Input",
        extends: 'React.InputHTMLAttributes<HTMLInputElement>',
        description:
          "Styled native <input> element with design-system border, focus-visible, file, disabled, and aria-invalid tokens.",
        props: [
          { name: "type", type: "React.HTMLInputTypeAttribute", default: '"text"', description: "Native HTML input type (text, email, password, file, number, search, etc.)." },
          { name: "disabled", type: "boolean", default: "false", description: "Disables pointer events and dims the input." },
          { name: "aria-invalid", type: "boolean | 'true' | 'false'", default: "undefined", description: "Applies destructive border and ring styles when true." },
          { name: "className", type: "string", default: "undefined", description: "Additional Tailwind classes merged via cn()." },
        ],
        dataAttributes: [
          { name: 'data-slot="input"', description: "Identifies the input element for parent layout selectors such as Field or InputGroup." },
        ],
      },
    ],
    accessibility: [
      "Always associate a <Label htmlFor=...> or aria-label with every Input.",
      "Use aria-invalid=\"true\" and aria-describedby to announce validation errors to screen readers.",
      "Keyboard focus uses focus-visible ring tokens without removing outline accessibility.",
    ],
  },

  checkbox: {
    usage: {
      imports: `import { Checkbox } from "@/components/ui/checkbox"`,
      code: `<Checkbox id="terms" />`,
    },
    examples: [
      {
        id: "with-text",
        title: "With Text",
        description: "Pair a Checkbox with a Label and supporting description.",
        component: () => (
          <div className="items-top flex space-x-2">
            <Checkbox id="terms1" />
            <div className="grid gap-1.5 leading-none">
              <Label htmlFor="terms1">Accept terms and conditions</Label>
              <p className="text-xs text-muted-foreground">
                You agree to our Terms of Service and Privacy Policy.
              </p>
            </div>
          </div>
        ),
        code: `<div className="items-top flex space-x-2">
  <Checkbox id="terms1" />
  <div className="grid gap-1.5 leading-none">
    <Label htmlFor="terms1">Accept terms and conditions</Label>
    <p className="text-xs text-muted-foreground">
      You agree to our Terms of Service and Privacy Policy.
    </p>
  </div>
</div>`,
      },
      {
        id: "sizes",
        title: "Sizes",
        description: "Supports sm, default, and lg size variants.",
        component: () => (
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Checkbox id="cb-sm" size="sm" defaultChecked />
              <Label htmlFor="cb-sm">Small</Label>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id="cb-md" size="default" defaultChecked />
              <Label htmlFor="cb-md">Default</Label>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id="cb-lg" size="lg" defaultChecked />
              <Label htmlFor="cb-lg">Large</Label>
            </div>
          </div>
        ),
        code: `<Checkbox size="sm" defaultChecked />
<Checkbox size="default" defaultChecked />
<Checkbox size="lg" defaultChecked />`,
      },
      {
        id: "indeterminate",
        title: "Controlled & Indeterminate",
        description: "Pass checked=\"indeterminate\" for partial selection states.",
        component: CheckboxControlledExample,
        code: `const [checked, setChecked] = React.useState<boolean | "indeterminate">("indeterminate")
return (
  <Checkbox checked={checked} onCheckedChange={setChecked} />
)`,
      },
    ],
    variants: [
      {
        name: "size",
        default: '"default"',
        description: "Controls the width and height of the checkbox box.",
        options: [
          { value: "sm", description: "Compact 14px (h-3.5 w-3.5) checkbox." },
          { value: "default", description: "Standard 16px (h-4 w-4) checkbox." },
          { value: "lg", description: "Large 20px (h-5 w-5) checkbox." },
        ],
        preview: {
          component: () => (
            <div className="flex items-center gap-6">
              <Checkbox size="sm" defaultChecked aria-label="Small" />
              <Checkbox size="default" defaultChecked aria-label="Default" />
              <Checkbox size="lg" defaultChecked aria-label="Large" />
            </div>
          ),
          code: `<Checkbox size="sm" defaultChecked />
<Checkbox size="default" defaultChecked />
<Checkbox size="lg" defaultChecked />`,
        },
      },
    ],
    api: [
      {
        name: "Checkbox",
        description: "Accessible button[role='checkbox'] supporting checked, unchecked, and indeterminate states with optional hidden native input for forms.",
        props: [
          { name: "checked", type: 'boolean | "indeterminate"', default: "undefined", description: "Controlled checked state." },
          { name: "defaultChecked", type: "boolean", default: "false", description: "Initial uncontrolled checked state." },
          { name: "onCheckedChange", type: "(checked: boolean) => void", default: "undefined", description: "Callback fired when the checked state toggles." },
          { name: "size", type: '"sm" | "default" | "lg"', default: '"default"', description: "Visual size of the checkbox box." },
          { name: "name", type: "string", default: "undefined", description: "Renders a hidden <input type='checkbox'> for native form submission." },
          { name: "required", type: "boolean", default: "false", description: "Marks the hidden form input as required." },
        ],
        dataAttributes: [
          { name: "data-state", description: '"checked", "unchecked", or "indeterminate".' },
        ],
      },
    ],
    accessibility: [
      "Uses role=\"checkbox\" and aria-checked (including \"mixed\" for indeterminate).",
      "Space key toggles the checked state when focused.",
    ],
  },

  combobox: {
    usage: {
      imports: `import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxGroup, ComboboxInput, ComboboxItem, ComboboxList, ComboboxTrigger, ComboboxValue } from "@/components/ui/combobox"`,
      code: `<Combobox>
  <ComboboxTrigger>
    <ComboboxValue placeholder="Select option..." />
  </ComboboxTrigger>
  <ComboboxContent>
    <ComboboxInput placeholder="Search..." />
    <ComboboxList>
      <ComboboxEmpty>No results.</ComboboxEmpty>
      <ComboboxItem value="next">Next.js</ComboboxItem>
    </ComboboxList>
  </ComboboxContent>
</Combobox>`,
    },
    examples: [
      {
        id: "controlled",
        title: "Controlled with Deselect",
        description: "Filter options by label or keywords, with optional deselectable support.",
        component: ComboboxControlledExample,
        code: `<Combobox value={value} onValueChange={setValue} deselectable>
  <ComboboxTrigger className="w-full">
    <ComboboxValue placeholder="Select framework..." labels={labels} />
  </ComboboxTrigger>
  <ComboboxContent>
    <ComboboxInput placeholder="Search framework..." />
    <ComboboxList>
      <ComboboxEmpty>No framework found.</ComboboxEmpty>
      <ComboboxGroup heading="Frameworks">
        <ComboboxItem value="next" label="Next.js">Next.js</ComboboxItem>
        <ComboboxItem value="vite" label="Vite">Vite</ComboboxItem>
      </ComboboxGroup>
    </ComboboxList>
  </ComboboxContent>
</Combobox>`,
      },
    ],
    api: [
      {
        name: "Combobox",
        description: "Root state provider managing open state, selected value, and search filtering.",
        props: [
          { name: "value", type: "string", default: "undefined", description: "Controlled selected value." },
          { name: "defaultValue", type: "string", default: '""', description: "Initial uncontrolled value." },
          { name: "onValueChange", type: "(value: string) => void", default: "undefined", description: "Fired when selection changes." },
          { name: "open", type: "boolean", default: "undefined", description: "Controlled popover open state." },
          { name: "onOpenChange", type: "(open: boolean) => void", default: "undefined", description: "Callback fired when the popover opens or closes." },
          { name: "deselectable", type: "boolean", default: "false", description: "Allows clicking the active item again to clear the selection." },
        ],
      },
      {
        name: "ComboboxValue",
        description: "Displays the currently selected label or placeholder inside ComboboxTrigger.",
        props: [
          { name: "placeholder", type: "string", default: "undefined", description: "Fallback text when no value is selected." },
          { name: "labels", type: "Record<string, string>", default: "undefined", description: "Optional value-to-label lookup map." },
        ],
      },
      {
        name: "ComboboxItem",
        description: "Selectable option row with check indicator and keyboard highlight.",
        props: [
          { name: "value", type: "string", default: "required", description: "Unique option value." },
          { name: "label", type: "string", default: "undefined", description: "Human-readable label used for display and search matching." },
          { name: "keywords", type: "string[]", default: "undefined", description: "Additional search terms matched by ComboboxInput." },
          { name: "disabled", type: "boolean", default: "false", description: "Prevents selection and keyboard focus." },
        ],
      },
    ],
    accessibility: [
      "ArrowUp / ArrowDown moves active highlight across enabled visible items.",
      "Enter selects the highlighted item; Escape closes the popover.",
    ],
  },

  "date-picker": {
    usage: {
      imports: `import { DatePicker } from "@/components/ui/date-picker"`,
      code: `<DatePicker placeholder="Pick a date" />`,
    },
    examples: [
      {
        id: "range",
        title: "Date Range Picker",
        description: "Select a start and end date with hover range preview.",
        component: DatePickerRangeExample,
        code: `const [range, setRange] = React.useState<DateRange | undefined>()
return <DateRangePicker value={range} onChange={setRange} />`,
      },
      {
        id: "calendar",
        title: "Standalone Calendar",
        description: "Render DatePickerCalendar inline without a popover trigger.",
        component: () => <DatePickerCalendar mode="single" />,
        code: `<DatePickerCalendar mode="single" />`,
      },
    ],
    variants: [
      {
        name: "mode",
        component: "DatePickerCalendar",
        default: '"single"',
        description: "Switches the calendar between single-date and date-range selection.",
        options: [
          { value: "single", description: "Selects a single Date value." },
          { value: "range", description: "Selects a DateRange ({ from, to }) with hover preview." },
        ],
      },
    ],
    api: [
      {
        name: "DatePicker",
        description: "Single-date popover picker with optional clear button.",
        props: [
          { name: "value", type: "Date", default: "undefined", description: "Controlled selected date." },
          { name: "defaultValue", type: "Date", default: "undefined", description: "Initial uncontrolled selected date." },
          { name: "onChange", type: "(date: Date | undefined) => void", default: "undefined", description: "Callback fired when date changes." },
          { name: "minDate", type: "Date", default: "undefined", description: "Earliest selectable date." },
          { name: "maxDate", type: "Date", default: "undefined", description: "Latest selectable date." },
          { name: "disabled", type: "(date: Date) => boolean", default: "undefined", description: "Predicate to disable specific dates." },
          { name: "clearable", type: "boolean", default: "true", description: "Shows a clear button when a date is selected." },
          { name: "locale", type: "string", default: '"en-US"', description: "Locale passed to Intl.DateTimeFormat." },
        ],
      },
      {
        name: "DateRangePicker",
        description: "Start-to-end date range picker with hover preview.",
        props: [
          { name: "value", type: "DateRange", default: "undefined", description: "Controlled range with optional from and to Date properties." },
          { name: "defaultValue", type: "DateRange", default: "undefined", description: "Initial uncontrolled date range." },
          { name: "onChange", type: "(range: DateRange | undefined) => void", default: "undefined", description: "Callback fired when range updates." },
        ],
      },
      {
        name: "DatePickerCalendar",
        description: "Standalone month calendar grid with Today quick-jump.",
        props: [
          { name: "mode", type: '"single" | "range"', default: '"single"', description: "Selection mode." },
        ],
      },
    ],
  },

  field: {
    usage: {
      imports: `import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"`,
      code: `<Field>
  <FieldLabel htmlFor="name">Name</FieldLabel>
  <Input id="name" placeholder="Jane Doe" />
  <FieldDescription>Your public profile name.</FieldDescription>
</Field>`,
    },
    examples: [
      {
        id: "fieldset-errors",
        title: "FieldSet & Validation Error",
        description: "Group related fields with FieldLegend, horizontal orientation, and FieldError.",
        component: () => (
          <FieldSet className="w-full max-w-md">
            <FieldLegend>Account Details</FieldLegend>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="f-email">Email</FieldLabel>
                <Input id="f-email" type="email" defaultValue="bad-email" aria-invalid="true" />
                <FieldError errors={[{ message: "Please enter a valid email." }]} />
              </Field>
              <FieldSeparator>Preferences</FieldSeparator>
              <Field orientation="horizontal">
                <FieldContent>
                  <FieldLabel htmlFor="f-alerts">Security alerts</FieldLabel>
                  <FieldDescription>Receive emails for new sign-ins.</FieldDescription>
                </FieldContent>
                <Switch id="f-alerts" defaultChecked />
              </Field>
            </FieldGroup>
          </FieldSet>
        ),
        code: `<FieldSet>
  <FieldLegend>Account Details</FieldLegend>
  <FieldGroup>
    <Field>
      <FieldLabel htmlFor="f-email">Email</FieldLabel>
      <Input id="f-email" type="email" aria-invalid="true" />
      <FieldError errors={[{ message: "Please enter a valid email." }]} />
    </Field>
    <FieldSeparator>Preferences</FieldSeparator>
    <Field orientation="horizontal">
      <FieldContent>
        <FieldLabel htmlFor="f-alerts">Security alerts</FieldLabel>
        <FieldDescription>Receive emails for new sign-ins.</FieldDescription>
      </FieldContent>
      <Switch id="f-alerts" defaultChecked />
    </Field>
  </FieldGroup>
</FieldSet>`,
      },
    ],
    variants: [
      {
        name: "orientation",
        component: "Field",
        default: '"vertical"',
        description: "Controls how FieldLabel and the form control are arranged.",
        options: [
          { value: "vertical", description: "Stacks label above the control." },
          { value: "horizontal", description: "Places label and control side-by-side in a row." },
          { value: "responsive", description: "Vertical on small containers, horizontal at @md/field-group." },
        ],
      },
      {
        name: "variant",
        component: "FieldLegend",
        default: '"legend"',
        description: "Adjusts typography scale of the fieldset legend.",
        options: [
          { value: "legend", description: "Larger section heading style." },
          { value: "label", description: "Compact label-sized heading." },
        ],
      },
    ],
    api: [
      {
        name: "Field",
        description: "Layout wrapper for a form control, its label, description, and error.",
        props: [
          { name: "orientation", type: '"vertical" | "horizontal" | "responsive"', default: '"vertical"', description: "Controls label-to-control layout." },
          { name: "invalid", type: "boolean", default: "false", description: "Sets data-invalid=\"true\" and destructive label styling." },
        ],
      },
      {
        name: "FieldError",
        description: "Renders single or bulleted validation error messages with role=\"alert\".",
        props: [
          { name: "errors", type: "Array<{ message?: string } | undefined>", default: "undefined", description: "Array of field error objects (deduplicated automatically)." },
        ],
      },
      { name: "FieldSet", extends: 'React.FieldsetHTMLAttributes<HTMLFieldSetElement>', description: "Semantic <fieldset> container for grouping related fields." },
      { name: "FieldLegend", extends: 'React.HTMLAttributes<HTMLLegendElement>', description: "Legend heading for a FieldSet." },
      { name: "FieldGroup", extends: 'React.HTMLAttributes<HTMLDivElement>', description: "Vertical stack container for multiple Field items." },
      { name: "FieldLabel", extends: 'React.LabelHTMLAttributes<HTMLLabelElement>', description: "Accessible label aligned with the field control." },
      { name: "FieldDescription", extends: 'React.HTMLAttributes<HTMLParagraphElement>', description: "Muted helper text beneath a field control." },
      { name: "FieldSeparator", extends: 'React.HTMLAttributes<HTMLDivElement>', description: "Horizontal divider with optional centered label." },
    ],
  },

  "input-group": {
    usage: {
      imports: `import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"`,
      code: `<InputGroup>
  <InputGroupAddon align="inline-start">
    <Search className="size-4" />
  </InputGroupAddon>
  <InputGroupInput placeholder="Search..." />
</InputGroup>`,
    },
    examples: [
      {
        id: "addons",
        title: "Inline & Block Addons",
        description: "Attach icons, text prefixes, or action buttons to inputs and textareas.",
        component: () => (
          <div className="flex w-full max-w-sm flex-col gap-4">
            <InputGroup>
              <InputGroupAddon align="inline-start">
                <Search className="size-4" />
              </InputGroupAddon>
              <InputGroupInput placeholder="Search docs..." />
              <InputGroupAddon align="inline-end">
                <InputGroupButton variant="secondary" size="xs">Go</InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
            <InputGroup>
              <InputGroupTextarea placeholder="Write a comment..." rows={2} />
              <InputGroupAddon align="block-end" className="justify-between">
                <InputGroupText>Markdown supported</InputGroupText>
                <InputGroupButton variant="primary" size="xs">Post</InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
          </div>
        ),
        code: `<InputGroup>
  <InputGroupAddon align="inline-start">
    <Search className="size-4" />
  </InputGroupAddon>
  <InputGroupInput placeholder="Search docs..." />
  <InputGroupAddon align="inline-end">
    <InputGroupButton variant="secondary" size="xs">Go</InputGroupButton>
  </InputGroupAddon>
</InputGroup>`,
      },
    ],
    variants: [
      {
        name: "align",
        component: "InputGroupAddon",
        default: '"inline-start"',
        description: "Positions addons before, after, above, or below the input control.",
        options: [
          { value: "inline-start", description: "Leading inline slot inside the input." },
          { value: "inline-end", description: "Trailing inline slot inside the input." },
          { value: "block-start", description: "Full-width header bar above the control." },
          { value: "block-end", description: "Full-width footer bar below the control." },
        ],
      },
      {
        name: "variant",
        component: "InputGroupButton",
        default: '"ghost"',
        description: "Visual style for buttons inside an InputGroupAddon.",
        options: [
          { value: "ghost", description: "Transparent background with subtle hover accent." },
          { value: "secondary", description: "Muted secondary button surface." },
          { value: "primary", description: "High-emphasis primary action button." },
        ],
        preview: {
          component: () => (
            <div className="flex flex-wrap items-center gap-2">
              <InputGroupButton variant="ghost">Ghost</InputGroupButton>
              <InputGroupButton variant="secondary">Secondary</InputGroupButton>
              <InputGroupButton variant="primary">Primary</InputGroupButton>
            </div>
          ),
          code: `<InputGroupButton variant="ghost">Ghost</InputGroupButton>
<InputGroupButton variant="secondary">Secondary</InputGroupButton>
<InputGroupButton variant="primary">Primary</InputGroupButton>`,
        },
      },
      {
        name: "size",
        component: "InputGroupButton",
        default: '"xs"',
        description: "Compact button sizing for inline input bars.",
        options: [
          { value: "xs", description: "Extra-small text button (h-6)." },
          { value: "sm", description: "Small text button (h-7)." },
          { value: "icon-xs", description: "Extra-small square icon button (size-6)." },
          { value: "icon-sm", description: "Small square icon button (size-7)." },
        ],
      },
    ],
    api: [
      {
        name: "InputGroupAddon",
        description: "Positions icons, text, or buttons inside an InputGroup and focuses the control when clicked.",
        props: [
          { name: "align", type: '"inline-start" | "inline-end" | "block-start" | "block-end"', default: '"inline-start"', description: "Placement relative to the input or textarea." },
        ],
      },
      {
        name: "InputGroupButton",
        description: "Compact button tailored for inside an InputGroupAddon.",
        props: [
          { name: "variant", type: '"ghost" | "secondary" | "primary"', default: '"ghost"', description: "Button visual style." },
          { name: "size", type: '"xs" | "sm" | "icon-xs" | "icon-sm"', default: '"xs"', description: "Compact button sizing." },
        ],
      },
      { name: "InputGroup", extends: 'React.HTMLAttributes<HTMLDivElement>', description: "Root container wrapping an input or textarea with addons." },
      { name: "InputGroupInput", extends: 'React.InputHTMLAttributes<HTMLInputElement>', description: "Unstyled input control nested inside InputGroup." },
      { name: "InputGroupTextarea", extends: 'React.TextareaHTMLAttributes<HTMLTextAreaElement>', description: "Unstyled textarea control nested inside InputGroup." },
      { name: "InputGroupText", extends: 'React.HTMLAttributes<HTMLSpanElement>', description: "Muted text helper inside an InputGroupAddon." },
    ],
  },

  "input-otp": {
    usage: {
      imports: `import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"`,
      code: `<InputOTP maxLength={6}>
  <InputOTPGroup>
    <InputOTPSlot index={0} />
    <InputOTPSlot index={1} />
    <InputOTPSlot index={2} />
  </InputOTPGroup>
</InputOTP>`,
    },
    examples: [
      {
        id: "digits-separator",
        title: "Digits Pattern & Separator",
        description: "Restrict input to digits using a regex pattern and group slots with InputOTPSeparator.",
        component: InputOTPControlledExample,
        code: `<InputOTP maxLength={6} pattern={/^\\d+$/} value={value} onChange={setValue}>
  <InputOTPGroup>
    <InputOTPSlot index={0} />
    <InputOTPSlot index={1} />
    <InputOTPSlot index={2} />
  </InputOTPGroup>
  <InputOTPSeparator />
  <InputOTPGroup>
    <InputOTPSlot index={3} />
    <InputOTPSlot index={4} />
    <InputOTPSlot index={5} />
  </InputOTPGroup>
</InputOTP>`,
      },
    ],
    api: [
      {
        name: "InputOTP",
        description: "Hidden input controller managing OTP value, paste, cursor position, and pattern validation.",
        props: [
          { name: "maxLength", type: "number", default: "required", description: "Total number of OTP characters." },
          { name: "value", type: "string", default: "undefined", description: "Controlled OTP string." },
          { name: "defaultValue", type: "string", default: '""', description: "Initial uncontrolled OTP string." },
          { name: "onChange", type: "(value: string) => void", default: "undefined", description: "Fired on every character change." },
          { name: "onComplete", type: "(value: string) => void", default: "undefined", description: "Fired when value length reaches maxLength." },
          { name: "pattern", type: "RegExp", default: "undefined", description: "Regex filter (e.g. /^\\d+$/) for allowed characters." },
          { name: "disabled", type: "boolean", default: "false", description: "Disables OTP input." },
        ],
      },
      {
        name: "InputOTPSlot",
        description: "Visual character cell with active caret indicator.",
        props: [
          { name: "index", type: "number", default: "required", description: "Zero-based slot index." },
        ],
      },
    ],
  },

  label: {
    usage: {
      imports: `import { Label } from "@/components/ui/label"`,
      code: `<Label htmlFor="email">Your email address</Label>`,
    },
    examples: [
      {
        id: "with-checkbox",
        title: "With Checkbox",
        description: "Automatically dims when a peer control is disabled.",
        component: () => (
          <div className="flex items-center space-x-2">
            <Checkbox id="label-terms" />
            <Label htmlFor="label-terms">Accept terms and conditions</Label>
          </div>
        ),
        code: `<div className="flex items-center space-x-2">
  <Checkbox id="terms" />
  <Label htmlFor="terms">Accept terms and conditions</Label>
</div>`,
      },
    ],
    api: [
      {
        name: "Label",
        description: "Accessible <label> element supporting peer-disabled and group-data-[disabled] styling.",
        props: [
          { name: "htmlFor", type: "string", default: "undefined", description: "Associates the label with a form control ID." },
        ],
      },
    ],
  },

  "native-select": {
    usage: {
      imports: `import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"`,
      code: `<NativeSelect>
  <NativeSelectOption value="">Select status</NativeSelectOption>
  <NativeSelectOption value="todo">Todo</NativeSelectOption>
  <NativeSelectOption value="done">Done</NativeSelectOption>
</NativeSelect>`,
    },
    examples: [
      {
        id: "groups-sizes",
        title: "Option Groups & Sizes",
        description: "Supports NativeSelectOptGroup and sm/default sizes.",
        component: () => (
          <div className="flex w-full max-w-xs flex-col gap-3">
            <NativeSelect size="sm" defaultValue="react">
              <NativeSelectOptGroup label="Frontend">
                <NativeSelectOption value="react">React</NativeSelectOption>
                <NativeSelectOption value="vue">Vue</NativeSelectOption>
              </NativeSelectOptGroup>
              <NativeSelectOptGroup label="Backend">
                <NativeSelectOption value="node">Node.js</NativeSelectOption>
              </NativeSelectOptGroup>
            </NativeSelect>
          </div>
        ),
        code: `<NativeSelect size="sm" defaultValue="react">
  <NativeSelectOptGroup label="Frontend">
    <NativeSelectOption value="react">React</NativeSelectOption>
    <NativeSelectOption value="vue">Vue</NativeSelectOption>
  </NativeSelectOptGroup>
</NativeSelect>`,
      },
    ],
    variants: [
      {
        name: "size",
        default: '"default"',
        description: "Controls the height and padding of the native select element.",
        options: [
          { value: "sm", description: "Compact height (h-8)." },
          { value: "default", description: "Standard height (h-9)." },
        ],
        preview: {
          component: () => (
            <div className="flex items-center gap-4">
              <NativeSelect size="sm" defaultValue="sm">
                <NativeSelectOption value="sm">Small</NativeSelectOption>
              </NativeSelect>
              <NativeSelect size="default" defaultValue="default">
                <NativeSelectOption value="default">Default</NativeSelectOption>
              </NativeSelect>
            </div>
          ),
          code: `<NativeSelect size="sm">...</NativeSelect>
<NativeSelect size="default">...</NativeSelect>`,
        },
      },
    ],
    api: [
      {
        name: "NativeSelect",
        description: "Styled native <select> with custom chevron icon.",
        props: [
          { name: "size", type: '"sm" | "default"', default: '"default"', description: "Height and text sizing." },
          { name: "disabled", type: "boolean", default: "false", description: "Disables the select." },
        ],
      },
      { name: "NativeSelectOption", extends: 'React.OptionHTMLAttributes<HTMLOptionElement>', description: "Styled <option> element." },
      { name: "NativeSelectOptGroup", extends: 'React.OptgroupHTMLAttributes<HTMLOptGroupElement>', description: "Styled <optgroup> element." },
    ],
  },

  questionnaire: {
    usage: {
      imports: `import { Questionnaire, QuestionnaireHeader, QuestionnaireTitle, QuestionnaireOptions, QuestionnaireOption } from "@/components/ui/questionnaire"`,
      code: `<Questionnaire>
  <QuestionnaireHeader>
    <QuestionnaireTitle>Feedback</QuestionnaireTitle>
  </QuestionnaireHeader>
  <QuestionnaireOptions>
    <QuestionnaireOption selected>Option A</QuestionnaireOption>
  </QuestionnaireOptions>
</Questionnaire>`,
    },
    examples: [
      {
        id: "interactive",
        title: "Interactive Survey Step",
        description: "Includes progress bar, selectable option cards, and footer navigation.",
        component: QuestionnaireInteractiveExample,
        code: `<Questionnaire>
  <QuestionnaireHeader>
    <QuestionnaireProgress current={1} total={3} />
    <QuestionnaireTitle>Quick Survey</QuestionnaireTitle>
  </QuestionnaireHeader>
  <QuestionnaireQuestion>Which UI stack do you prefer?</QuestionnaireQuestion>
  <QuestionnaireOptions>
    <QuestionnaireOption selected={selected === "react"} onClick={() => setSelected("react")}>
      React + Tailwind CSS
    </QuestionnaireOption>
  </QuestionnaireOptions>
  <QuestionnaireFooter>
    <Button size="sm">Continue</Button>
  </QuestionnaireFooter>
</Questionnaire>`,
      },
    ],
    api: [
      {
        name: "QuestionnaireProgress",
        description: "Displays step counter and animated progress bar.",
        props: [
          { name: "current", type: "number", default: "required", description: "Current step number." },
          { name: "total", type: "number", default: "required", description: "Total number of steps." },
        ],
      },
      {
        name: "QuestionnaireOption",
        description: "Selectable card button with optional description.",
        props: [
          { name: "selected", type: "boolean", default: "false", description: "Highlights the option as selected." },
          { name: "description", type: "string", default: "undefined", description: "Secondary helper text under the option label." },
        ],
      },
    ],
  },

  "radio-group": {
    usage: {
      imports: `import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"`,
      code: `<RadioGroup defaultValue="comfortable">
  <div className="flex items-center space-x-2">
    <RadioGroupItem value="default" id="r1" />
    <Label htmlFor="r1">Default</Label>
  </div>
</RadioGroup>`,
    },
    examples: [
      {
        id: "options",
        title: "Density Options",
        description: "Controlled or uncontrolled single-choice radio list.",
        component: () => (
          <RadioGroup defaultValue="comfortable">
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="default" id="rg-1" />
              <Label htmlFor="rg-1">Default</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="comfortable" id="rg-2" />
              <Label htmlFor="rg-2">Comfortable</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="compact" id="rg-3" disabled />
              <Label htmlFor="rg-3">Compact (Disabled)</Label>
            </div>
          </RadioGroup>
        ),
        code: `<RadioGroup defaultValue="comfortable">
  <div className="flex items-center space-x-2">
    <RadioGroupItem value="default" id="r1" />
    <Label htmlFor="r1">Default</Label>
  </div>
  <div className="flex items-center space-x-2">
    <RadioGroupItem value="comfortable" id="r2" />
    <Label htmlFor="r2">Comfortable</Label>
  </div>
</RadioGroup>`,
      },
    ],
    api: [
      {
        name: "RadioGroup",
        description: "Accessible role=\"radiogroup\" container managing active value.",
        props: [
          { name: "value", type: "string", default: "undefined", description: "Controlled selected value." },
          { name: "defaultValue", type: "string", default: "undefined", description: "Initial uncontrolled selected value." },
          { name: "onValueChange", type: "(value: string) => void", default: "undefined", description: "Called when selection changes." },
          { name: "disabled", type: "boolean", default: "false", description: "Disables all radio items in the group." },
          { name: "name", type: "string", default: "undefined", description: "Renders a hidden input for form submission." },
        ],
      },
      {
        name: "RadioGroupItem",
        description: "Individual radio button with role=\"radio\".",
        props: [
          { name: "value", type: "string", default: "required", description: "Unique value represented by this item." },
        ],
      },
    ],
  },

  select: {
    usage: {
      imports: `import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"`,
      code: `<Select>
  <SelectTrigger className="w-[180px]">
    <SelectValue placeholder="Theme" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="light">Light</SelectItem>
    <SelectItem value="dark">Dark</SelectItem>
  </SelectContent>
</Select>`,
    },
    examples: [
      {
        id: "grouped",
        title: "Grouped Items",
        description: "Organize options using SelectGroup, SelectLabel, and SelectSeparator.",
        component: () => (
          <Select defaultValue="est">
            <SelectTrigger className="w-[220px]">
              <SelectValue placeholder="Select a timezone" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>North America</SelectLabel>
                <SelectItem value="est">Eastern Standard Time</SelectItem>
                <SelectItem value="pst">Pacific Standard Time</SelectItem>
              </SelectGroup>
              <SelectSeparator />
              <SelectGroup>
                <SelectLabel>Europe</SelectLabel>
                <SelectItem value="gmt">Greenwich Mean Time</SelectItem>
                <SelectItem value="cet" disabled>Central European Time</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        ),
        code: `<Select defaultValue="est">
  <SelectTrigger className="w-[220px]">
    <SelectValue placeholder="Select a timezone" />
  </SelectTrigger>
  <SelectContent>
    <SelectGroup>
      <SelectLabel>North America</SelectLabel>
      <SelectItem value="est">Eastern Standard Time</SelectItem>
      <SelectItem value="pst">Pacific Standard Time</SelectItem>
    </SelectGroup>
    <SelectSeparator />
    <SelectGroup>
      <SelectLabel>Europe</SelectLabel>
      <SelectItem value="gmt">Greenwich Mean Time</SelectItem>
    </SelectGroup>
  </SelectContent>
</Select>`,
      },
    ],
    api: [
      {
        name: "Select",
        description: "Root state provider for open state and selected value.",
        props: [
          { name: "value", type: "string", default: "undefined", description: "Controlled selected value." },
          { name: "defaultValue", type: "string", default: "undefined", description: "Initial uncontrolled selected value." },
          { name: "onValueChange", type: "(value: string) => void", default: "undefined", description: "Fired when an item is selected." },
          { name: "open", type: "boolean", default: "undefined", description: "Controlled dropdown open state." },
          { name: "defaultOpen", type: "boolean", default: "false", description: "Initial uncontrolled open state." },
          { name: "onOpenChange", type: "(open: boolean) => void", default: "undefined", description: "Fired when dropdown visibility changes." },
          { name: "disabled", type: "boolean", default: "false", description: "Disables the trigger." },
        ],
      },
      {
        name: "SelectItem",
        description: "Selectable menu option.",
        props: [
          { name: "value", type: "string", default: "required", description: "Value assigned when selected." },
          { name: "disabled", type: "boolean", default: "false", description: "Prevents selection." },
        ],
      },
    ],
    accessibility: [
      "Escape or clicking outside closes the dropdown.",
      "Selected item is announced via aria-selected.",
    ],
  },

  slider: {
    usage: {
      imports: `import { Slider } from "@/components/ui/slider"`,
      code: `<Slider defaultValue={[33]} max={100} step={1} />`,
    },
    examples: [
      {
        id: "range",
        title: "Dual-Thumb Range",
        description: "Pass a two-element array to value or defaultValue for a range slider.",
        component: SliderRangeExample,
        code: `const [value, setValue] = React.useState([25, 75])
return <Slider value={value} onValueChange={setValue} min={0} max={100} step={5} />`,
      },
    ],
    api: [
      {
        name: "Slider",
        description: "Pointer and keyboard-accessible single or multi-thumb range slider.",
        props: [
          { name: "value", type: "number[]", default: "undefined", description: "Controlled array of thumb values." },
          { name: "defaultValue", type: "number[]", default: "[0]", description: "Initial uncontrolled thumb values." },
          { name: "min", type: "number", default: "0", description: "Minimum slider value." },
          { name: "max", type: "number", default: "100", description: "Maximum slider value." },
          { name: "step", type: "number", default: "1", description: "Increment step." },
          { name: "onValueChange", type: "(value: number[]) => void", default: "undefined", description: "Fired continuously while dragging or pressing arrow keys." },
          { name: "disabled", type: "boolean", default: "false", description: "Disables pointer and keyboard input." },
        ],
      },
    ],
    accessibility: [
      "Each thumb has role=\"slider\" with aria-valuemin, aria-valuemax, and aria-valuenow.",
      "ArrowLeft/ArrowDown and ArrowRight/ArrowUp adjust the focused thumb by step.",
    ],
  },

  switch: {
    usage: {
      imports: `import { Switch } from "@/components/ui/switch"`,
      code: `<Switch />`,
    },
    examples: [
      {
        id: "controlled",
        title: "Controlled with Label",
        description: "Bind checked and onCheckedChange to React state.",
        component: SwitchControlledExample,
        code: `const [enabled, setEnabled] = React.useState(true)
return (
  <div className="flex items-center space-x-2">
    <Switch id="marketing" checked={enabled} onCheckedChange={setEnabled} />
    <Label htmlFor="marketing">Marketing emails</Label>
  </div>
)`,
      },
    ],
    api: [
      {
        name: "Switch",
        description: "Accessible button[role='switch'] with animated thumb.",
        props: [
          { name: "checked", type: "boolean", default: "undefined", description: "Controlled toggle state." },
          { name: "defaultChecked", type: "boolean", default: "false", description: "Initial uncontrolled toggle state." },
          { name: "onCheckedChange", type: "(checked: boolean) => void", default: "undefined", description: "Called when toggled." },
          { name: "disabled", type: "boolean", default: "false", description: "Disables interaction." },
        ],
        dataAttributes: [
          { name: "data-state", description: '"checked" or "unchecked".' },
        ],
      },
    ],
  },

  textarea: {
    usage: {
      imports: `import { Textarea } from "@/components/ui/textarea"`,
      code: `<Textarea placeholder="Type your message here." />`,
    },
    examples: [
      {
        id: "with-label-button",
        title: "With Label & Button",
        description: "Pair Textarea with Label, helper text, and a submit action.",
        component: () => (
          <div className="grid w-full max-w-sm gap-2">
            <Label htmlFor="bio">Your message</Label>
            <Textarea id="bio" placeholder="Type your message here." />
            <Button size="sm" className="w-fit">Send message</Button>
          </div>
        ),
        code: `<div className="grid w-full max-w-sm gap-2">
  <Label htmlFor="message">Your message</Label>
  <Textarea id="message" placeholder="Type your message here." />
  <Button size="sm" className="w-fit">Send message</Button>
</div>`,
      },
      {
        id: "disabled",
        title: "Disabled",
        component: () => (
          <div className="w-full max-w-sm">
            <Textarea disabled placeholder="Disabled textarea" />
          </div>
        ),
        code: `<Textarea disabled placeholder="Disabled textarea" />`,
      },
    ],
    api: [
      {
        name: "Textarea",
        description: "Forwards a ref to a native <textarea> with design-system focus, disabled, and aria-invalid styles.",
        props: [
          { name: "rows", type: "number", default: "undefined", description: "Visible number of text lines." },
          { name: "disabled", type: "boolean", default: "false", description: "Disables editing." },
          { name: "aria-invalid", type: "boolean", default: "undefined", description: "Applies destructive ring and border styles." },
        ],
      },
    ],
  },

  toggle: {
    usage: {
      imports: `import { Toggle } from "@/components/ui/toggle"`,
      code: `<Toggle aria-label="Toggle bold">
  <Bold className="h-4 w-4" />
</Toggle>`,
    },
    examples: [
      {
        id: "variants",
        title: "Variants & Sizes",
        description: "Supports default and outline variants in sm, default, and lg sizes.",
        component: () => (
          <div className="flex items-center gap-3">
            <Toggle aria-label="Bold" size="sm">
              <Bold className="h-4 w-4" />
            </Toggle>
            <Toggle aria-label="Italic" variant="outline" defaultPressed>
              <Italic className="h-4 w-4" />
              Italic
            </Toggle>
            <Toggle aria-label="Underline" variant="outline" size="lg" disabled>
              <Underline className="h-4 w-4" />
            </Toggle>
          </div>
        ),
        code: `<Toggle aria-label="Bold" size="sm"><Bold className="h-4 w-4" /></Toggle>
<Toggle aria-label="Italic" variant="outline" defaultPressed>
  <Italic className="h-4 w-4" /> Italic
</Toggle>`,
      },
    ],
    variants: [
      {
        name: "variant",
        default: '"default"',
        description: "Controls the border and background treatment of the toggle button.",
        options: [
          { value: "default", description: "Transparent background until hovered or pressed." },
          { value: "outline", description: "Visible border with subtle shadow." },
        ],
        preview: {
          component: () => (
            <div className="flex items-center gap-3">
              <Toggle variant="default" defaultPressed aria-label="Default">Default</Toggle>
              <Toggle variant="outline" defaultPressed aria-label="Outline">Outline</Toggle>
            </div>
          ),
          code: `<Toggle variant="default" defaultPressed>Default</Toggle>
<Toggle variant="outline" defaultPressed>Outline</Toggle>`,
        },
      },
      {
        name: "size",
        default: '"default"',
        description: "Controls height and horizontal padding.",
        options: [
          { value: "sm", description: "Compact toggle (h-8 min-w-8)." },
          { value: "default", description: "Standard toggle (h-9 min-w-9)." },
          { value: "lg", description: "Large toggle (h-10 min-w-10)." },
        ],
        preview: {
          component: () => (
            <div className="flex items-center gap-3">
              <Toggle variant="outline" size="sm" aria-label="Small">SM</Toggle>
              <Toggle variant="outline" size="default" aria-label="Default">MD</Toggle>
              <Toggle variant="outline" size="lg" aria-label="Large">LG</Toggle>
            </div>
          ),
          code: `<Toggle variant="outline" size="sm">SM</Toggle>
<Toggle variant="outline" size="default">MD</Toggle>
<Toggle variant="outline" size="lg">LG</Toggle>`,
        },
      },
    ],
    api: [
      {
        name: "Toggle",
        description: "Two-state pressed button with aria-pressed and data-state.",
        props: [
          { name: "pressed", type: "boolean", default: "undefined", description: "Controlled pressed state." },
          { name: "defaultPressed", type: "boolean", default: "false", description: "Initial uncontrolled pressed state." },
          { name: "onPressedChange", type: "(pressed: boolean) => void", default: "undefined", description: "Callback fired when pressed state changes." },
          { name: "variant", type: '"default" | "outline"', default: '"default"', description: "Visual style variant." },
          { name: "size", type: '"sm" | "default" | "lg"', default: '"default"', description: "Button size." },
        ],
      },
    ],
  },

  "toggle-group": {
    usage: {
      imports: `import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"`,
      code: `<ToggleGroup type="single">
  <ToggleGroupItem value="left" aria-label="Align left">
    <AlignLeft className="h-4 w-4" />
  </ToggleGroupItem>
  <ToggleGroupItem value="center" aria-label="Align center">
    <AlignCenter className="h-4 w-4" />
  </ToggleGroupItem>
</ToggleGroup>`,
    },
    examples: [
      {
        id: "multiple",
        title: "Multiple Selection",
        description: "Set type=\"multiple\" to allow toggling several items simultaneously.",
        component: () => (
          <ToggleGroup type="multiple" variant="outline" defaultValue={["bold"]}>
            <ToggleGroupItem value="bold" aria-label="Toggle bold">
              <Bold className="h-4 w-4" />
            </ToggleGroupItem>
            <ToggleGroupItem value="italic" aria-label="Toggle italic">
              <Italic className="h-4 w-4" />
            </ToggleGroupItem>
            <ToggleGroupItem value="underline" aria-label="Toggle underline">
              <Underline className="h-4 w-4" />
            </ToggleGroupItem>
            <ToggleGroupItem value="right" aria-label="Align right" disabled>
              <AlignRight className="h-4 w-4" />
            </ToggleGroupItem>
          </ToggleGroup>
        ),
        code: `<ToggleGroup type="multiple" variant="outline" defaultValue={["bold"]}>
  <ToggleGroupItem value="bold" aria-label="Toggle bold"><Bold className="h-4 w-4" /></ToggleGroupItem>
  <ToggleGroupItem value="italic" aria-label="Toggle italic"><Italic className="h-4 w-4" /></ToggleGroupItem>
  <ToggleGroupItem value="underline" aria-label="Toggle underline"><Underline className="h-4 w-4" /></ToggleGroupItem>
</ToggleGroup>`,
      },
    ],
    variants: [
      {
        name: "type",
        default: '"single"',
        description: "Determines whether one or multiple items can be active at a time.",
        options: [
          { value: "single", description: "Only one item can be pressed at a time." },
          { value: "multiple", description: "Multiple items can be pressed simultaneously." },
        ],
      },
      {
        name: "variant",
        default: '"default"',
        description: "Shared visual variant applied to all child ToggleGroupItem elements.",
        options: [
          { value: "default", description: "Borderless transparent items." },
          { value: "outline", description: "Outlined items with shared border." },
        ],
      },
      {
        name: "size",
        default: '"default"',
        description: "Shared size applied to all child ToggleGroupItem elements.",
        options: [
          { value: "sm", description: "Compact item sizing (h-8)." },
          { value: "default", description: "Standard item sizing (h-9)." },
          { value: "lg", description: "Large item sizing (h-10)." },
        ],
      },
    ],
    api: [
      {
        name: "ToggleGroup",
        description: "Group container sharing variant/size context and managing single or multiple selection.",
        props: [
          { name: "type", type: '"single" | "multiple"', default: '"single"', description: "Whether one or multiple items can be pressed." },
          { name: "value", type: "string | string[]", default: "undefined", description: "Controlled active value(s)." },
          { name: "defaultValue", type: "string | string[]", default: "undefined", description: "Initial uncontrolled active value(s)." },
          { name: "onValueChange", type: "(value: any) => void", default: "undefined", description: "Called when active item(s) change." },
          { name: "variant", type: '"default" | "outline"', default: '"default"', description: "Shared visual variant." },
          { name: "size", type: '"sm" | "default" | "lg"', default: '"default"', description: "Shared item size." },
          { name: "disabled", type: "boolean", default: "false", description: "Disables all items in the group." },
        ],
      },
    ],
  },
}
