import { accordionData } from "@/api/mock"
import { Accordion } from "../ui/accordion"
import { AccordionContent, AccordionItem, AccordionTrigger } from "../ui/accordion"

const Faq = () => {
  return (
    <div className="flex gap-5 container mx-auto mb-50 items-center">
      <div className="basis-1/2">
        <h3 className="text-xl font-bold">
          FAQ
          <br/>
          سوالات متداولی که از ما می‌پرسید
        </h3>
        <p className="text-muted-foreground">
          سوالات متداولی که ممکن است نیاز شما نیز باشند در اینجا پاسخ داده شده اند:
        </p>
      </div>
      <Accordion
        type="single"
        collapsible
        className="basis-1/2"
      >
        {accordionData.map((a,i) => 
          <AccordionItem value={i.toString()} key={i}>
            <AccordionTrigger>{a.q}</AccordionTrigger>
            <AccordionContent>{a.a}</AccordionContent>
          </AccordionItem>)}
      </Accordion>
    </div>
  )
}

export default Faq
