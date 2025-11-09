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
      `bg-linear-to-r from-muted to-background border border-border p-2 rounded-xl
      text-xs font-bold lg:basis-[calc((1/5*100%)-(2*var(--spacing)))] md:basis-[calc((1/3*100%)-(2*var(--spacing)))] sm:basis-1/1
      inline-flex gap-3 items-center cursor-pointer`,
      className
    )}>
      <Checkbox value={value} {...rest}/>
      {children}
    </label>
  )
}

export default CheckBubble
