"use client"
import { useEffect, useState } from "react"
import { sliderData } from "@/api/mock"
import SliderCard from "../parts/SliderCard"
import { Swiper,SwiperSlide } from "swiper/react"
import { Autoplay, Navigation } from 'swiper/modules'
import { Button } from "../ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

const SliderClient = () => {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  if (!mounted) return null
  return (
    <>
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
          breakpoints={{
            320: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1300: { slidesPerView: 4 },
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
    </>
  )
}

export default SliderClient