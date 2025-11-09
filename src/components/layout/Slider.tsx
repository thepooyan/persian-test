import "swiper/css"
import SliderClient from "../parts/SliderClient"

const Slider = () => {
  return (
    <div className="relative pt-30 mb-30">
      <div className="absolute w-full h-60 top-0 text-primary-foreground text-center font-bold pt-10 text-xl bg-linear-to-t from-primary to-[#43217C] ">
        موانع رایج در دریافت خدمات تولید محتوا برای کسب‌وکارها
      </div>
      <div className="px-10 max-w-6xl mx-auto relative">
        <SliderClient/>
      </div>
    </div>
  )
}

export default Slider
