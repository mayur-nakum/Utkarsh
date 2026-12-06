import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { BsCheckLg, BsDot, BsPlayCircle } from "react-icons/bs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { lectureTime } from "@/lib/converter";
import { useNavigate } from "react-router";
import { useEffect, useState } from "react";

export default function PlayerAccordion({ courseUnits, courseId, lectureId }) {
    const currentUnit = courseUnits.find(unit =>
        unit.lectures.some(l => String(l.lectureId) === String(lectureId))
    );
    const currentUnitId = currentUnit?.unitId;
    const navigate = useNavigate();

    const [openUnits, setOpenUnits] = useState([]);
    useEffect(() => {
        if (currentUnitId) setOpenUnits([String(currentUnitId)]);
    }, [currentUnitId])

    return (
        <ScrollArea className="w-full h-full">
            <Accordion multiple value={openUnits} onValueChange={setOpenUnits} className="border-b">
                {courseUnits.map(unit => (
                    <AccordionItem key={unit.unitId} value={String(unit.unitId)} className="border-b last:border-b-0">
                        <AccordionTrigger className="text-base hover:no-underline px-3 py-5">
                            {unit.name}
                        </AccordionTrigger>

                        <AccordionContent className="p-0">
                            {unit.lectures.map(lecture => (
                                <div key={lecture.lectureId}
                                    onClick={() => navigate(`/player/${courseId}/${lecture.lectureId}`)}
                                    className={`flex gap-1.5 border-b last:border-b-0 border-zinc-300 bg-zinc-100 transition-colors p-3 cursor-default
                                    ${lecture.lectureId === lectureId ? "bg-zinc-200 text-indigo-600" : "hover:bg-zinc-200 hover:text-indigo-600"}`}>

                                    <div className="flex flex-col items-center gap-1">
                                        <BsPlayCircle size={20} />
                                        {lecture.completed
                                            ? <BsCheckLg size={15} className="text-indigo-600 mt-auto" />
                                            : lecture.lectureId === lectureId && <BsDot size={20} className="animate-ping mt-auto" />
                                        }
                                    </div>

                                    <div className="flex flex-col gap-1 w-full">
                                        <h1 className="text-zinc-700 font-medium line-clamp-1">
                                            {lecture.title}
                                        </h1>
                                        <div className="flex items-center text-xs text-zinc-500 font-medium mt-auto">
                                            <span>Video</span>
                                            <span className="ms-auto">{lectureTime(lecture.duration)}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </ScrollArea>
    )
}
