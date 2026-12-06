import { Field, FieldError } from "@/components/ui/field";
import { InputGroup, InputGroupButton, InputGroupInput } from "@/components/ui/input-group";
import { Controller } from "react-hook-form";
import { useState } from "react";
import { BsEye, BsEyeSlash } from "react-icons/bs";

export default function PasswordInput({ control }) {
    const [show, setShow] = useState(false)

    return (
        <Controller
            name="password"
            control={control}
            render={({field, fieldState}) => (
                <Field>
                    <InputGroup>
                        <InputGroupInput
                            {...field }
                            type={show ? "text" : "password"}
                            placeholder="Password"
                            aria-invalid={fieldState.invalid}
                        />
                        <InputGroupButton onClick={() => setShow(show => !show)} align="inline-end">
                            {show ? <BsEye size={25} /> : <BsEyeSlash size={25} />}
                        </InputGroupButton>
                    </InputGroup>
                    {fieldState.invalid && (<FieldError errors={[fieldState.error]} />)}
                </Field>
            )}
        />
    )
}
