import ConsultForm from "@/components/layout/ConsultForm"
import Faq from "@/components/layout/Faq"
import Hero from "@/components/layout/Hero"
import Slider from "@/components/layout/Slider"

const page = () => {
  return (
    <>
      <Hero/>
      <Slider/>
      <div className="sm:p-5 p-0">
        <ConsultForm/>
        <Faq/>
      </div>
    </>
  )
}

export default page
