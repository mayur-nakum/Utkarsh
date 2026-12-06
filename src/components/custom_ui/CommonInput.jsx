import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Controller } from "react-hook-form";

export default function CommonInput({ ComponentItem=Input, name, label, control, ...props }) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Field>
          {label && <FieldLabel htmlFor={name}>{label}</FieldLabel>}
          <ComponentItem
            {...field}
            {...props}
            id={name}
            aria-invalid={fieldState.invalid}
          />
          {fieldState.invalid && (<FieldError errors={[fieldState.error]} />)}
        </Field>
      )}
    />
  )
}
