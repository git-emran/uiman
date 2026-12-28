import * as React from "react"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/registry/components/ui/input-otp"

export function InputOTPDemo() {
  const [value, setValue] = React.useState("")

  return (
    <div className="flex flex-col items-center justify-center gap-3 p-4">
      <InputOTP maxLength={6} value={value} onChange={setValue}>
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
        {value.length === 0
          ? "Enter your 6-digit verification code."
          : `Entered: ${value}`}
      </p>
    </div>
  )
}
