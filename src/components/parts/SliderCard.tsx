import { sliderItem } from "@/api/interface"
import Image from "next/image"

interface p {
  sliderItem: sliderItem
}
const SliderCard = ({sliderItem}:p) => {
  return (
    <div className="w-[282px] h-[226px] border-border border-1 rounded-md bg-card text-card-foreground
      text-center flex flex-col justify-center items-center gap-2 p-5
      ">
      <Image src={`/icons/${sliderItem.icon}`} alt={sliderItem.title} width={40} height={40}
        className="mb-4"
      />
      <h3 className="font-bold text-sm">
        {sliderItem.title}
      </h3>
      <p className="text-sm text-muted-foreground">
        {sliderItem.desc}
      </p>
    </div>
  )
}

export default SliderCard
