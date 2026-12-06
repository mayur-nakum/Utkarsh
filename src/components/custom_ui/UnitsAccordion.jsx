import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { lectureTime, totalLecturesAndTime } from "@/lib/converter";
import { PiPlayCircleLight } from "react-icons/pi";

export default function UnitsAccordion({ units, updatePlayVideo }) {
  return (
      <Accordion multiple className="rounded border overflow-hidden">
        {units.map(unit => (
          <AccordionItem key={unit.unitId} className="border-b last:border-b-0">
            <AccordionTrigger className="items-center gap-2 hover:no-underline bg-zinc-50 px-3">
              <div className="flex items-center w-full">
                <span className="text-base">{unit.name}</span>
                <span className="hidden sm:block font-normal text-sm text-zinc-700  ms-auto">
                  {totalLecturesAndTime(unit.lectures)}
                </span>
              </div>
            </AccordionTrigger>

            <AccordionContent className="p-0">
              {unit.lectures.map(lecture => (
                <div key={lecture.lectureId} className="flex items-center gap-2 p-3.5 sm:p-5 text-zinc-700">
                  <div className="flex items-center gap-2">
                    <PiPlayCircleLight size={22} />
                    {lecture.title}
                  </div>
                  <div className="hidden sm:block ms-auto">
                    {lecture.isPreviewFree &&
                      <button onClick={() => updatePlayVideo(lecture.url)} className="text-indigo-600 hover:text-black me-1">
                        Preview
                      </button>
                    }
                    <span>{lectureTime(lecture.duration)}</span>
                  </div>
                </div>
              ))}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
  )
}
