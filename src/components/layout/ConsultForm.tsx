import { Mail, Phone, User } from "lucide-react"
import { Input } from "../ui/input"

const ConsultForm = () => {
  return (
    <div>
      <h3 className="text-center text-xl font-bold mb-5">فرم دریافت مشاوره</h3>
      <p className="text-center text-accent-foreground mb-10 ">برای ارتقای بیزینس خود به دنبال فرصتی ناب هستید؟ فرم زیر را تکمیل کنید تا مشاوران ما به صورت کاملان رایگان شمارا راهنمایی کنند.</p>

      <form className="bg-card text-card-foreground border-border border-1 p-10 m-10 rounded ">

        <div className="grid grid-cols-3 gap-3">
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
        </div>

      </form>
    </div>
  )
}

export default ConsultForm
