"use client"
import { Mail, Phone, User } from "lucide-react"
import { Input } from "../ui/input"
import { servicesCheckboxData } from "@/api/mock"
import { Textarea } from "../ui/textarea"
import { Button } from "../ui/button"
import { Fragment, ReactNode, useRef, useState } from "react"
import { cn } from "@/lib/utils"
import { useForm } from "react-hook-form"
import z from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import CheckBubble from "../ui/check-bubble"

const formSchema = z.object({
  name: z.string().nonempty({message: "لطفا نام خود را وارد کنید"}),
  email: z.email({message: "ایمیل صحیح نمیباشد"}),
  phone: z.string().length(11, {message: "شماره تلفن صحیح نمیباشد"})
  .regex(/^09(\d)+$/, {message: "شماره تلفن صحیح نمیباشد"}),
  services: z.array(z.string()).min(1, {message: "لطفا حداقل یک مورد را انتخاب کنید"}),
  moreInfo: z.string()
})

type inputs = z.infer<typeof formSchema>

const ConsultForm = () => {

  const {register, handleSubmit, formState: {errors}}
  = useForm<inputs>({resolver: zodResolver(formSchema)})

  const [loading, setLoading] = useState(false);
  const formRef = useRef<HTMLFormElement>(null)

  const onSubmit  = async (data: inputs) => {
    setLoading(true)
    await new Promise(res => setTimeout(res, 1000))
    alert(JSON.stringify(data))
    formRef.current?.reset()
    setLoading(false)
  }

  return (
    <div>
      <h3 className="text-center text-xl font-bold mb-5" >فرم دریافت مشاوره</h3>
      <p className="text-center text-muted-foreground mb-10 font-semibold">برای ارتقای بیزینس خود به دنبال فرصتی ناب هستید؟ فرم زیر را تکمیل کنید تا مشاوران ما به صورت کاملان رایگان شمارا راهنمایی کنند.</p>

      <form className="bg-card text-card-foreground border-border border p-10 m-10 rounded-lg max-w-7xl mx-auto mb-40"
        onSubmit={handleSubmit(onSubmit)}
        ref={formRef}
      >

        <FormSection className="grid grid-cols-3 gap-3">
          <label className="space-y-2">
            <p>
              نام و نام خانوادگی خود را وارد کنید
            </p>
            <Input placeholder="نام و نام خانوادگی" icon={<User className="text-destructive w-full"/>} {...register("name")}/>
            {errors.name && <Error>{errors.name.message}</Error>}
          </label>
          <label className="space-y-2">
            <p>
              آدرس ایمیل خود را وارد کنید
            </p>
            <Input placeholder="مثلا email@mail.com" icon={<Mail className="text-destructive w-full"/>} {...register("email")}/>
            {errors.email && <Error>{errors.email.message}</Error>}
          </label>
          <label className="space-y-2">
            <p>
              شماره تماس خود را وارد کنید
            </p>
            <Input placeholder="مثلا091212345678" icon={<Phone className="text-destructive w-full"/>} {...register("phone")}/>
            {errors.phone && <Error>{errors.phone.message}</Error>}
          </label>
        </FormSection>

        <FormSection>
          <p>نوع سرویس(های) مورد نظر خود را انتخاب کنید. </p>
          <div className="flex gap-2">
            {servicesCheckboxData.map(s => <Fragment key={s.value}>
              <CheckBubble value={s.value} {...register("services")}>
                {s.name}
              </CheckBubble>
            </Fragment>)}
          </div>
          {errors.services && <Error>{errors.services.message}</Error>}
        </FormSection>

        <FormSection>
          <p>در مورد درخواست خود برای ما بنویسید.</p>
          <Textarea placeholder="توضیحات (اختیاری)" className="bg-linear-to-r from-muted to-background border-border border min-h-40 placeholder:text-muted-foreground/60"
            {...register("moreInfo")}/>
            {errors.moreInfo && <Error>{errors.moreInfo.message}</Error>}
        </FormSection>

        <Button variant="secondary" className="!px-30 rounded-xl mx-auto flex" loading={loading}>
          ثبت درخواست
        </Button>
      </form>
    </div>
  )
}

const FormSection = ({children, className}:{children: ReactNode, className?: string}) => {
  return <div className={cn("mb-10 space-y-5 text-sm", className)}>
    {children}
  </div>
}

const Error = ({children}:{children: ReactNode}) => {
  return <span className="text-sm text-destructive ">
    {children}
  </span>
}

export default ConsultForm
