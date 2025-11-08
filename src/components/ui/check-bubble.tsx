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
      "bg-linear-to-r from-muted to-background border-1 border-border w-max p-2 rounded-lg inline-flex gap-3 items-center cursor-pointer",
      className
    )}>
      <Checkbox value={value} {...rest}/>
      {children}
    </label>
  )
}

export default CheckBubble
