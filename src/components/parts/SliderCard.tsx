import { sliderItem } from "@/api/interface"
import Image from "next/image"

interface p {
  sliderItem: sliderItem
}
const SliderCard = ({sliderItem}:p) => {
  return (
    <div className="w-[282px] h-[226px] border-border border rounded-md bg-card text-card-foreground
      text-center flex flex-col justify-center items-center gap-2 p-5 text-xs m-auto
      ">
      <Image src={`/icons/${sliderItem.icon}`} alt={sliderItem.title} width={47} height={47}
        className="mb-4"
      />
      <h3 className="font-bold ">
        {sliderItem.title}
      </h3>
      <p className=" text-muted-foreground">
        {sliderItem.desc}
      </p>
    </div>
  )
}

export default SliderCard
