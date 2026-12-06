import CommonInput from "@/components/custom_ui/CommonInput";
import UnitDialog, { unitSchema } from "@/components/custom_ui/UnitDialog";
import UnitItem from "@/components/custom_ui/UnitItem";
import { Accordion } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import api from "@/lib/api";
import { useAuth } from "@/lib/AuthContext";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { CgSpinner } from "react-icons/cg";
import { PiPlus } from "react-icons/pi";
import { useNavigate } from "react-router";
import z from "zod";

const courseSchema = z.object({
    title: z.string().min(3, "Title must be at least 3 characters"),
    description: z.string().min(20, "Description must be at least 20 characters"),
    price: z.coerce.number({ invalid_type_error: "Price is required" })
        .min(0, "Price cannot be negative"),
    thumbnail: z.instanceof(File, { message: "Thumbnail is required" })
        .refine(file => file.type.startsWith("image/"), "Only image files are allowed")
        .refine(file => file.size <= 2 * 1024 * 1024, "Image must be less than 2MB"),
    units: z.array(unitSchema).min(1, "Add at least one unit"),
    category: z.string().min(1, "Category is required")
})

export default function AddCourse() {
    const [open, setOpen] = useState(false);
    const [openAccordion, setOpenAccordion] = useState([]);
    const { category } = useAuth();
    const navigate = useNavigate();

    const { control, handleSubmit, reset, formState: { isSubmitting, errors } } = useForm({
        resolver: zodResolver(courseSchema),
        defaultValues: { title: "", description: "", price: "", thumbnail: undefined, units: [], category: "" }
    });

    const { fields, append, remove } = useFieldArray({ control, name: "units" });
    const unitsError = errors.units?.message || errors.units?.root?.message;

    const onSubmit = async (values) => {
        try {
            const formData = new FormData();
            Object.entries(values).forEach(([key, value]) => {
                value = key === "units" ? JSON.stringify(value) : value;
                formData.append(key, value);
            })

            const { data } = await api.post("/educator/course", formData);
            toast.success(data.message);
            navigate("/dashboard");
        } catch (err) {
            toast.error(err.response.data.message)
        }
    }

    return (
        <div className="w-full max-w-3xl space-y-6 p-5 sm:p-10 mx-auto">
            <div className="space-y-1">
                <h1 className="text-2xl font-bold">Add Course</h1>
                <p className="text-sm text-muted-foreground">
                    Fill in the details to publish a new course.
                </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} encType="multipart/form-data">
                <FieldGroup>
                    <CommonInput
                        name="title"
                        label="Course Title"
                        control={control}
                        placeholder="e.g. Full Stack Web Development"
                    />

                    <CommonInput
                        ComponentItem={Textarea}
                        name="description"
                        label="Course Description"
                        control={control}
                        rows={3}
                        placeholder="Write a detailed description of the course..."
                    />

                    <div className="grid sm:grid-cols-2 gap-5">
                        <CommonInput
                            name="price"
                            label="Course Price (₹)"
                            control={control}
                            type="number"
                            min="0"
                            placeholder="e.g. 4999"
                        />

                        <Controller
                            name="category"
                            control={control}
                            render={({ field, fieldState }) => (
                                <Field>
                                    <FieldLabel htmlFor="category">Category</FieldLabel>
                                    <Select value={field.value} onValueChange={field.onChange}>
                                        <SelectTrigger aria-invalid={fieldState.invalid}>
                                            <SelectValue placeholder="Select Category">
                                                {category.find(item => item.slug === field.value)?.name}
                                            </SelectValue>
                                        </SelectTrigger>
                                        <SelectContent>
                                            {category.map(item => (
                                                <SelectItem key={item.slug} value={item.slug}>{item.name}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                </Field>
                            )}
                        />
                    </div>

                    <Controller
                        name="thumbnail"
                        control={control}
                        render={({ field, fieldState }) => (
                            <Field>
                                <FieldLabel htmlFor="thumbnail">Course Thumbnail</FieldLabel>
                                <Input
                                    id="thumbnail"
                                    type="file"
                                    accept="image/*"
                                    name={field.name}
                                    ref={field.ref}
                                    onBlur={field.onBlur}
                                    onChange={e => field.onChange(e.target.files?.[0])}
                                    aria-invalid={fieldState.invalid}
                                />
                                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                            </Field>
                        )}
                    />

                    <div className="space-y-4">
                        <div className="flex items-center">
                            <div>
                                <h1 className="text-lg font-semibold">Course Content</h1>
                                <p className="text-sm text-muted-foreground">Organize your course into units and lectures.</p>
                            </div>
                            <Button type="button" onClick={() => setOpen(true)} size="sm" variant="outline" className="ms-auto">
                                <PiPlus className="size-3.5" /> Add Unit
                            </Button>
                        </div>

                        {unitsError && <p className="text-sm text-destructive">{unitsError}</p>}

                        <Accordion multiple value={openAccordion} onValueChange={setOpenAccordion} className="rounded border overflow-hidden">
                            {fields.map((unit, unitIndex) => (
                                <UnitItem
                                    key={unit.id}
                                    control={control}
                                    errors={errors}
                                    unit={unit}
                                    unitIndex={unitIndex}
                                    removeUnit={remove}
                                />
                            ))}
                        </Accordion>
                    </div>

                    <div className="flex gap-3 ms-auto">
                        <Button type="reset" variant="secondary" onClick={reset}>Clear</Button>
                        <Button type="submit" className="btn w-fit ms-auto" disabled={isSubmitting}>
                            Add Course {isSubmitting && <CgSpinner className="animate-spin size-5" />}
                        </Button>
                    </div>
                </FieldGroup>
            </form>

            <UnitDialog open={open} updateOpen={setOpen} saveUnit={append} setOpenAccordion={setOpenAccordion} />
        </div>
    )
}
