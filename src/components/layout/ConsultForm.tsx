"use client"
import { Mail, Phone, User } from "lucide-react"
import { Input } from "../ui/input"
import { servicesCheckboxData } from "@/api/mock"
import CheckBubble from "../ui/check-bubble"
import { Textarea } from "../ui/textarea"
import { Button } from "../ui/button"
import { ReactNode, useState } from "react"
import { cn } from "@/lib/utils"

const ConsultForm = () => {

  const [formData, setFormData] = useState({})
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true)
    await new Promise(res => setTimeout(res, 3000))
    setLoading(false)
  }

  return (
    <div>
      <h3 className="text-center text-xl font-bold mb-5">فرم دریافت مشاوره</h3>
      <p className="text-center text-accent-foreground mb-10 ">برای ارتقای بیزینس خود به دنبال فرصتی ناب هستید؟ فرم زیر را تکمیل کنید تا مشاوران ما به صورت کاملان رایگان شمارا راهنمایی کنند.</p>

      <form className="bg-card text-card-foreground border-border border-1 p-10 m-10 rounded ">

        <FormSection className="grid grid-cols-3 gap-3">
          <label className="space-y-2">
            <p>
              نام و نام خانوادگی خود را وارد کنید
            </p>
            <Input placeholder="نام و نام خانوادگی" icon={<User className="text-primary w-full"/>}/>
          </label>
          <label className="space-y-2">
            <p>
              آدرس ایمیل خود را وارد کنید
            </p>
            <Input placeholder="مثلا email@mail.com" icon={<Mail className="text-primary w-full"/>}/>
          </label>
          <label className="space-y-2">
            <p>
              شماره تماس خود را وارد کنید
            </p>
            <Input placeholder="مثلا091212345678" icon={<Phone className="text-primary w-full"/>}/>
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
          <Textarea placeholder="توضیحات (اختیاری)" className="bg-linear-to-r from-muted to-background border-border border-1 min-h-40"/>
        </FormSection>

        <Button variant="secondary" className="px-30 rounded-xl mx-auto block">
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

export default ConsultForm
