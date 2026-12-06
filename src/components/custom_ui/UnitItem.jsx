import { useFieldArray } from "react-hook-form"
import { AccordionContent, AccordionItem, AccordionTrigger } from "../ui/accordion"
import { Button } from "../ui/button"
import { useState } from "react"
import { lectureTime } from "@/lib/converter"
import LectureDialog from "./LectureDialog"
import { PiPlus, PiTrash } from "react-icons/pi"

export default function UnitItem({ control, errors, unit, unitIndex, removeUnit }) {
    const [open, setOpen] = useState(false)
    
    const { fields, append, remove } = useFieldArray({ control, name: `units.${unitIndex}.lectures` })
    const lectureError = errors.units?.[unitIndex]?.lectures?.message || errors.units?.[unitIndex]?.lectures?.root?.message

    return (
        <AccordionItem value={unit.unitId} className="border-b last:border-b-0">
            <div className="relative flex items-center bg-zinc-50 px-3 py-0">
                <AccordionTrigger className="items-center hover:no-underline">
                    <h1 className="text-base font-medium truncate">
                        Unit {unitIndex + 1} : {unit.name}
                    </h1>
                </AccordionTrigger>

                <div className="ms-auto flex items-center gap-1">
                    <Button onClick={e => { e.stopPropagation(); setOpen(true) }} size="sm" variant="outline" className="max-sm:p-2">
                        <PiPlus className="size-3.5" /> <span className="hidden sm:block">Add Lecture</span>
                    </Button>
                    <Button onClick={e => { e.stopPropagation(); removeUnit(unitIndex) }} size="icon-sm" variant="destructive" className="bg-transparent">
                        <PiTrash className="size-4" />
                    </Button>
                </div>
            </div>
            <AccordionContent className="p-0">
                {fields.length === 0 ? (
                    <p className="p-3 text-sm text-muted-foreground">
                        No lectures added yet.
                    </p>
                ) : (fields.map((lecture, index) => (
                    <div key={index} className="flex items-center border-b last:border-b-0 w-full px-3 py-2">
                        <div className="space-y-1">
                            <h1 className="text-sm font-semibold truncate">{index + 1}. {lecture.title}</h1>
                            <p className="text-sm text-gray-500 truncate">
                                {lectureTime(lecture.duration)} {" • "}
                                {lecture.isPreviewFree ? 'Free preview' : 'Paid'}
                            </p>
                        </div>
                        <Button onClick={() => remove(index)} size="icon-sm" variant="destructive" className="bg-transparent ms-auto">
                            <PiTrash className="size-4" />
                        </Button>
                    </div>
                )))}

                {lectureError && <p className="text-sm text-destructive px-3">{lectureError}</p>}
            </AccordionContent>

            <LectureDialog open={open} updateOpen={setOpen} saveLecture={append} />
        </AccordionItem >
    )

}