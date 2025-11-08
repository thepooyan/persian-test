"use client"
import { sliderData } from "@/api/mock"
import SliderCard from "../parts/SliderCard"
import { Swiper,SwiperSlide } from "swiper/react"
import "swiper/css"

const Slider = () => {
  return (
    <div className="relative pt-40">
      <div className="absolute bg-primary w-full h-60 top-0 text-primary-foreground text-center font-bold pt-10">
        موانع رایج در دریافت خدمات تولید محتوا برای کسب‌وکارها
      </div>
      <div className="p-10">
        <Swiper
          spaceBetween={50}
          slidesPerView={4}
          autoplay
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
