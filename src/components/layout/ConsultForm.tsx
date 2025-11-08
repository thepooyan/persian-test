"use client"
import { Mail, Phone, User } from "lucide-react"
import { Input } from "../ui/input"
import { servicesCheckboxData } from "@/api/mock"
import CheckBubble from "../ui/check-bubble"
import { Textarea } from "../ui/textarea"
import { Button } from "../ui/button"
import { ReactNode, useState } from "react"
import { cn } from "@/lib/utils"
import { useForm } from "react-hook-form"
import z from "zod"
import { zodResolver } from "@hookform/resolvers/zod"

const formSchema = z.object({
  name: z.string().nonempty({message: "لطفا نام خود را وارد کنید"}),
  email: z.email({message: "ایمیل صحیح نمیباشد"}),
  phone: z.string().length(11, {message: "شماره تلفن صحیح نمیباشد"})
  .regex(/^09(\d)+$/, {message: "شماره تلفن صحیح نمیباشد"}),
  services: z.string(),
  moreInfo: z.string()
})

type inputs = z.infer<typeof formSchema>

const ConsultForm = () => {

  const {register, handleSubmit, formState: {errors}}
  = useForm<inputs>({resolver: zodResolver(formSchema)})

  const [loading, setLoading] = useState(false);

  const onSubmit  = async (data: inputs) => {
    setLoading(true)
    await new Promise(res => setTimeout(res, 1000))
    alert(JSON.stringify(data))
    setLoading(false)
  }

  return (
    <div>
      <h3 className="text-center text-xl font-bold mb-5">فرم دریافت مشاوره</h3>
      <p className="text-center text-accent-foreground mb-10 ">برای ارتقای بیزینس خود به دنبال فرصتی ناب هستید؟ فرم زیر را تکمیل کنید تا مشاوران ما به صورت کاملان رایگان شمارا راهنمایی کنند.</p>

      <form className="bg-card text-card-foreground border-border border-1 p-10 m-10 rounded "
        onSubmit={handleSubmit(onSubmit)}
      >

        <FormSection className="grid grid-cols-3 gap-3">
          <label className="space-y-2">
            <p>
              نام و نام خانوادگی خود را وارد کنید
            </p>
            <Input placeholder="نام و نام خانوادگی" icon={<User className="text-primary w-full"/>} {...register("name")}/>
            {errors.name && <Error>{errors.name.message}</Error>}
          </label>
          <label className="space-y-2">
            <p>
              آدرس ایمیل خود را وارد کنید
            </p>
            <Input placeholder="مثلا email@mail.com" icon={<Mail className="text-primary w-full"/>} {...register("email")}/>
            {errors.email && <Error>{errors.email.message}</Error>}
          </label>
          <label className="space-y-2">
            <p>
              شماره تماس خود را وارد کنید
            </p>
            <Input placeholder="مثلا091212345678" icon={<Phone className="text-primary w-full"/>} {...register("phone")}/>
            {errors.phone && <Error>{errors.phone.message}</Error>}
          </label>
        </FormSection>

        <FormSection>
          <p>نوع سرویس(های) مورد نظر خود را انتخاب کنید. </p>
          <div className="flex gap-2">
            {servicesCheckboxData.map(s =>
              <CheckBubble key={s.value} value={s.value}
                className="basis-1/5"
              >
                {s.name}
              </CheckBubble>)}
          </div>
        </FormSection>

        <FormSection>
          <p>در مورد درخواست خود برای ما بنویسید.</p>
          <Textarea placeholder="توضیحات (اختیاری)" className="bg-linear-to-r from-muted to-background border-border border-1 min-h-40"
            {...register("moreInfo")}/>
            {errors.moreInfo && <Error>{errors.moreInfo.message}</Error>}
        </FormSection>

        <Button variant="secondary" className="px-30 rounded-xl mx-auto flex" loading={true}>
          ثبت درخواست
        </Button>
      </form>
    </div>
  )
}

const FormSection = ({children, className}:{children: ReactNode, className?: string}) => {
  return <div className={cn("mb-10 space-y-5", className)}>
    {children}
  </div>
}

const Error = ({children}:{children: ReactNode}) => {
  return <span className="text-sm text-destructive font-bold">
    {children}
  </span>
}

export default ConsultForm
