import Image from "next/image"
import { Button } from "../ui/button"
import Link from "next/link"

const Hero = () => {
  return (
    <div className="flex flex-col-reverse text-center lg:text-right p-5 lg:flex-row container mx-auto items-center max-w-5xl my-15">
      <div className="space-y-5">
        <h1 className="text-xl font-bold">
کمپین‌های بازاریابی و تبلیغاتی
        </h1>
        <p className="text-justify max-w-xl">
آیا به دنبال راهی مطمئن برای دیده شدن برندتان هستید؟ مشاوره رایگان ما به شما کمک می‌کند تا مسیر موفقیت را پیدا کنید. همین حالا قدم اول را بردارید!
        </p>
        <p className="text-muted-foreground text-sm font-bold">
          جهت دریافت مشاوره رایگان با شماره‌ی زیر تماس بگیرید
        </p>
        <Button asChild>
          <Link href="/GetConsult">
            دریافت مشاوره
          </Link>
        </Button>
      </div>
      <Image src="/images/Hero.png" alt="abstract laptop" width={690} height={428}/>
    </div>
  )
}

export default Hero
