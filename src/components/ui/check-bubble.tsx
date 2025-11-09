import { cn } from "@/lib/utils"
import { Checkbox } from "./checkbox"

interface p {
  value: string
  children: string
  className?: string
}
const CheckBubble = ({value, children, className, ...rest}:p) => {
  return (
    <label className={cn(
      `bg-linear-to-r from-muted to-background border border-border w-max p-2 rounded-xl
      text-xs font-bold basis-1/5
      inline-flex gap-3 items-center cursor-pointer`,
      className
    )}>
      <Checkbox value={value} {...rest}/>
      {children}
    </label>
  )
}

export default CheckBubble
