import { sliderItem } from "@/api/interface"

interface p {
  sliderItem: sliderItem
}
const SliderCard = ({sliderItem}:p) => {
  return (
    <div className="w-[282px] h-[226px] border-border border-1 rounded bg-card text-card-foreground
      text-center flex flex-col justify-center
      ">
      {sliderItem.icon}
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
