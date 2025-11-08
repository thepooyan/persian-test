"use client"
import { sliderData } from "@/api/mock"
import SliderCard from "../parts/SliderCard"
import { Swiper,SwiperSlide } from "swiper/react"
import "swiper/css"

const Slider = () => {
  return (
    <div>
      <Swiper
        spaceBetween={50}
        slidesPerView={4}
      >
        {sliderData.map(item => 
          <SwiperSlide>
            <SliderCard sliderItem={item} />
          </SwiperSlide>
        )}
      </Swiper>
    </div>
  )
}

export default Slider
