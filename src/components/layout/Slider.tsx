"use client"
import { sliderData } from "@/api/mock"
import SliderCard from "../parts/SliderCard"
import { Swiper,SwiperSlide } from "swiper/react"
import "swiper/css"
import { useEffect, useState } from "react"
import { Autoplay } from 'swiper/modules'


const Slider = () => {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  if (!mounted) return null
  return (
    <div className="relative pt-30 mb-30">
      <div className="absolute w-full h-60 top-0 text-primary-foreground text-center font-bold pt-10 text-xl bg-linear-to-t from-primary to-[#43217C] ">
        موانع رایج در دریافت خدمات تولید محتوا برای کسب‌وکارها
      </div>
      <div className="px-10 max-w-6xl mx-auto">
        <Swiper
          modules={[Autoplay]}
          spaceBetween={10}
          slidesPerView={4}
     
          autoplay={{
            delay: 1000,
            disableOnInteraction: true,
            pauseOnMouseEnter: true
          }}
        >
          {sliderData.map(item => 
            <SwiperSlide>
              <SliderCard sliderItem={item} />
            </SwiperSlide>
          )}
        </Swiper>
      </div>
    </div>
  )
}

export default Slider
