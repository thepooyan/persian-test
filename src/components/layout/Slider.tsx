"use client"
import { sliderData } from "@/api/mock"
import SliderCard from "../parts/SliderCard"
import { Swiper,SwiperSlide } from "swiper/react"
import "swiper/css"
import { useEffect, useState } from "react"
import { Autoplay, Navigation } from 'swiper/modules'
import { Button } from "../ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"


const Slider = () => {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  if (!mounted) return null
  return (
    <div className="relative pt-30 mb-30">
      <div className="absolute w-full h-60 top-0 text-primary-foreground text-center font-bold pt-10 text-xl bg-linear-to-t from-primary to-[#43217C] ">
        موانع رایج در دریافت خدمات تولید محتوا برای کسب‌وکارها
      </div>
      <div className="px-10 max-w-6xl mx-auto relative">
        <Swiper
          modules={[Autoplay, Navigation]}
          spaceBetween={10}
          slidesPerView={4}
          autoplay={{
            delay: 2000,
            pauseOnMouseEnter: true
          }}
          navigation={{
            nextEl: '.swiper-prev',
            prevEl: '.swiper-next'
          }}
        >
          {sliderData.map(item => 
            <SwiperSlide>
              <SliderCard sliderItem={item} />
            </SwiperSlide>
          )}
        </Swiper>
          <Button className="swiper-next absolute right-5 top-0 bottom-0 my-auto z-100" variant="outline"><ChevronRight/></Button>
          <Button className="swiper-prev absolute left-5 top-0 bottom-0 my-auto z-100" variant="outline"><ChevronLeft/></Button>
      </div>
    </div>
  )
}

export default Slider
