import { accordionData } from "@/api/mock"
import { Accordion } from "../ui/accordion"
import { AccordionContent, AccordionItem, AccordionTrigger } from "../ui/accordion"

const Faq = () => {
  return (
    <div className="flex flex-col md:flex-row text-center md:text-right gap-5 max-w-7xl mx-auto mb-50 items-center bg-card text-card-foreground border border-border rounded-xl p-5">
      <div className="basis-1/2">
        <h3 className="text-3xl font-bold space-y-4 mb-4">
          <p>
            FAQ
          </p>
          <p className="text-muted-foreground text-xl">
            سوالات متداولی که از ما می‌پرسید
          </p>
        </h3>
        <p className="text-muted-foreground">
          سوالات متداولی که ممکن است نیاز شما نیز باشند در اینجا پاسخ داده شده اند:
        </p>
      </div>
      <Accordion
        type="single"
        collapsible
        className="basis-1/2 w-full"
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
