import z from "zod";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../ui/dialog";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Field, FieldGroup, FieldLabel } from "../ui/field";
import CommonInput from "./CommonInput";
import { Button } from "../ui/button";
import { Checkbox } from "../ui/checkbox";
import { CgSpinner } from "react-icons/cg";

export const lectureSchema = z.object({
  lectureId: z.string(),
  title: z.string().min(2, "Lecture title is required"),
  duration: z.coerce.number({ invalid_type_error: "Duration is required"}).min(0, "duration cannot be negative"),
  url: z.url("Enter a valid URL"),
  isPreviewFree: z.boolean(),
});

export default function LectureDialog({ open, updateOpen, saveLecture }) {

  const { control, handleSubmit, reset, formState: { isSubmitting } } = useForm({
    resolver: zodResolver(lectureSchema),
    defaultValues: { lectureId: "", title: "", duration: 0, url: "", isPreviewFree: false }
  })

  const onSubmit = (values) => {
    saveLecture({...values, lectureId: crypto.randomUUID() + 'lecture'});
    reset();
    updateOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={open => {reset(); updateOpen(open)}}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Lecture</DialogTitle>
          <DialogDescription>Enter the lecture details.</DialogDescription>
        </DialogHeader>

        <form id="lectureForm" onSubmit={e => {e.stopPropagation(); handleSubmit(onSubmit)(e)}}>
          <FieldGroup>
            <CommonInput
              name="title"
              label="Lecture Title"
              control={control}
              placeholder="e.g. Introduction to React"
            />
            <CommonInput
              name="duration"
              label="Duration (seconds)"
              control={control}
              type="number"
              min={0}
              placeholder="e.g. 340"
            />
            <CommonInput
              name="url"
              label="Lecture URL"
              control={control}
              placeholder="https://..."
            />

            <Controller
              name="isPreviewFree"
              control={control}
              render={({ field }) => (
                <Field orientation="horizontal">
                  <Checkbox
                    id="isPreviewFree"
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                  <FieldLabel htmlFor="isPreviewFree" className="font-normal">
                    Is preview free
                  </FieldLabel>
                </Field>
              )}
            />
          </FieldGroup>
        </form>

        <DialogFooter>
          <DialogClose render={<Button variant="secondary">close</Button>} />
          <Button type="submit" form="lectureForm" disabled={isSubmitting}>
            Add Lecture {isSubmitting && <CgSpinner className="animate-spin size-5" />}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
